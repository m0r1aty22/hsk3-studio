export interface ChineseVoiceInfo {
  uri: string;
  name: string;
  lang: string;
  isPreferred: boolean;
}

const PREFERRED_VOICE_PATTERNS = [
  /xiaoxiao/i,
  /yunxi/i,
  /xiaoyi/i,
  /google.*普通话/i,
  /google.*zh-cn/i,
  /ting-?ting/i,
  /huihui/i,
  /yaoyao/i,
  /zh[-_]cn/i,
];

let activeWatchdogTimer: number | null = null;
let sharedAudioContext: AudioContext | null = null;
let voicesListenerRegistered = false;
let cachedVoices: SpeechSynthesisVoice[] = [];

export function isSpeechSynthesisSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
}

function ensureVoicesPrewarmed(): SpeechSynthesisVoice[] {
  if (!isSpeechSynthesisSupported()) return [];
  try {
    const current = window.speechSynthesis.getVoices();
    if (current.length > 0) cachedVoices = current;
    if (!voicesListenerRegistered && typeof window.speechSynthesis.addEventListener === 'function') {
      voicesListenerRegistered = true;
      window.speechSynthesis.addEventListener('voiceschanged', () => {
        try {
          const updated = window.speechSynthesis.getVoices();
          if (updated.length > 0) cachedVoices = updated;
        } catch {
          // ignore
        }
      });
    }
    return current.length > 0 ? current : cachedVoices;
  } catch {
    return cachedVoices;
  }
}

export function getChineseVoices(): ChineseVoiceInfo[] {
  const all = ensureVoicesPrewarmed();
  const zh = all.filter((v) => v.lang.toLowerCase().startsWith('zh'));
  return zh
    .map((v) => ({
      uri: v.voiceURI,
      name: v.name,
      lang: v.lang,
      isPreferred: PREFERRED_VOICE_PATTERNS.some((p) => p.test(v.name) || p.test(v.lang)),
    }))
    .sort((a, b) => {
      const score = (info: ChineseVoiceInfo) => {
        for (let i = 0; i < PREFERRED_VOICE_PATTERNS.length; i++) {
          if (PREFERRED_VOICE_PATTERNS[i].test(info.name)) return i;
        }
        return info.lang.toLowerCase().includes('cn') ? 50 : 100;
      };
      return score(a) - score(b);
    });
}

export function stopSpeaking(): void {
  if (activeWatchdogTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(activeWatchdogTimer);
    activeWatchdogTimer = null;
  }
  if (!isSpeechSynthesisSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // ignore browser cancel quirk
  }
}

export function speakChinese(
  text: string,
  options: {
    rate?: number;
    voiceUri?: string;
    onStart?: () => void;
    onEnd?: () => void;
    onError?: () => void;
  } = {}
): boolean {
  const trimmed = text?.trim() ?? '';
  if (!isSpeechSynthesisSupported() || !trimmed) {
    options.onEnd?.();
    return false;
  }

  stopSpeaking();

  const rawRate = options.rate;
  const safeRate =
    typeof rawRate === 'number' && Number.isFinite(rawRate)
      ? Math.min(2.0, Math.max(0.5, rawRate))
      : 0.95;

  const utter = new SpeechSynthesisUtterance(trimmed);
  utter.lang = 'zh-CN';
  utter.rate = safeRate;

  const voices = ensureVoicesPrewarmed();
  const zhVoices = getChineseVoices();
  const selectedUri = options.voiceUri || zhVoices[0]?.uri;
  if (selectedUri) {
    const match = voices.find((v) => v.voiceURI === selectedUri);
    if (match) utter.voice = match;
  }

  let settled = false;
  const finish = (cb?: () => void) => {
    if (settled) return;
    settled = true;
    if (activeWatchdogTimer !== null && typeof window !== 'undefined') {
      window.clearTimeout(activeWatchdogTimer);
      activeWatchdogTimer = null;
    }
    cb?.();
  };

  utter.onstart = () => options.onStart?.();
  utter.onend = () => finish(options.onEnd);
  utter.onerror = () => finish(options.onError ?? options.onEnd);

  // Safety watchdog in case OS/headless browser speechSynthesis has no zh-CN engine and never fires onend/onerror
  const estimatedMs = Math.min(18000, Math.max(1800, Math.round((trimmed.length * 420) / safeRate) + 1200));
  activeWatchdogTimer = window.setTimeout(() => {
    finish(options.onEnd);
  }, estimatedMs);

  try {
    window.speechSynthesis.speak(utter);
    return true;
  } catch {
    finish(options.onError ?? options.onEnd);
    return false;
  }
}

export function speakSequence(
  lines: string[],
  options: {
    rate?: number;
    voiceUri?: string;
    pauseMs?: number;
    onLineChange?: (index: number) => void;
    onDone?: () => void;
  } = {}
): () => void {
  let cancelled = false;
  let timer: number | undefined;

  const playIdx = (idx: number) => {
    if (cancelled || idx >= lines.length) {
      options.onLineChange?.(-1);
      options.onDone?.();
      return;
    }
    options.onLineChange?.(idx);
    speakChinese(lines[idx], {
      rate: options.rate,
      voiceUri: options.voiceUri,
      onEnd: () => {
        if (cancelled) return;
        timer = window.setTimeout(() => playIdx(idx + 1), options.pauseMs ?? 450);
      },
      onError: () => {
        if (cancelled) return;
        options.onLineChange?.(-1);
        options.onDone?.();
      },
    });
  };

  playIdx(0);

  return () => {
    cancelled = true;
    if (timer) window.clearTimeout(timer);
    stopSpeaking();
    options.onLineChange?.(-1);
  };
}

// Speech Recognition for HSKK Shadowing
type SpeechRecognitionCtor = new () => {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((ev: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((ev: { error: string }) => void) | null;
  onend: (() => void) | null;
};

export function isSpeechRecognitionSupported(): boolean {
  if (typeof window === 'undefined') return false;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return Boolean(w.SpeechRecognition || w.webkitSpeechRecognition);
}

export function listenChineseOnce(callbacks: {
  onResult: (transcript: string) => void;
  onError: (message: string) => void;
  onEnd: () => void;
}): (() => void) | null {
  if (!isSpeechRecognitionSupported()) {
    callbacks.onError('Trình duyệt hiện tại chưa hỗ trợ nhận diện giọng nói.');
    callbacks.onEnd();
    return null;
  }
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  const Ctor = w.SpeechRecognition || w.webkitSpeechRecognition!;
  const rec = new Ctor();
  rec.lang = 'zh-CN';
  rec.interimResults = false;
  rec.maxAlternatives = 1;

  rec.onresult = (ev) => {
    const text = ev.results?.[0]?.[0]?.transcript ?? '';
    callbacks.onResult(text);
  };
  rec.onerror = (ev) => {
    const map: Record<string, string> = {
      'not-allowed': 'Vui lòng cấp quyền Micro cho trình duyệt để luyện nói.',
      'no-speech': 'Không nghe thấy giọng nói, hãy thử đọc to và rõ hơn.',
      network: 'Cần kết nối mạng để trình duyệt nhận diện tiếng Trung.',
    };
    callbacks.onError(map[ev.error] ?? `Lỗi nhận diện giọng nói (${ev.error}).`);
  };
  rec.onend = () => callbacks.onEnd();

  try {
    rec.start();
    return () => rec.stop();
  } catch {
    callbacks.onError('Không thể khởi động Micro.');
    callbacks.onEnd();
    return null;
  }
}

export function scorePronunciationMatch(targetZh: string, spokenZh: string): number {
  const clean = (s: string) => s.replace(/[^\u4e00-\u9fff]/g, '');
  const a = clean(targetZh);
  const b = clean(spokenZh);
  if (!a) return 0;
  if (!b) return 0;
  let matched = 0;
  const pool = b.split('');
  for (const ch of a) {
    const idx = pool.indexOf(ch);
    if (idx !== -1) {
      matched++;
      pool.splice(idx, 1);
    }
  }
  return Math.round((matched / a.length) * 100);
}

function getSharedAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (sharedAudioContext && sharedAudioContext.state !== 'closed') {
    if (sharedAudioContext.state === 'suspended') {
      void sharedAudioContext.resume().catch(() => { });
    }
    return sharedAudioContext;
  }
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  sharedAudioContext = new AudioCtx();
  return sharedAudioContext;
}

// Gentle Web Audio feedback chimes reusing a single shared AudioContext
export function playFeedbackChime(kind: 'success' | 'wrong' | 'levelup', enabled: boolean): void {
  if (!enabled || typeof window === 'undefined') return;
  try {
    const ctx = getSharedAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const notes =
      kind === 'success'
        ? [523.25, 659.25]
        : kind === 'levelup'
          ? [523.25, 659.25, 783.99, 1046.5]
          : [280, 220];

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = kind === 'wrong' ? 'triangle' : 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.001, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.08, now + idx * 0.08 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.16);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.18);
    });
  } catch {
    // ignore autoplay restriction
  }
}
