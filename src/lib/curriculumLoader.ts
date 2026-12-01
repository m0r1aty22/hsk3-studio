import { useEffect, useState } from 'react';
import type {
  HanziIndexItem,
  SearchIndexEntry,
  VocabEntry,
  VocabHskLevel,
} from '../types/curriculum';
import { ALL_VOCAB as HSK3_STATIC_VOCAB } from '../data/vocab';
import { getLevelFromVocabId, VOCAB_HSK_LEVELS } from '../data/levels';

const levelCache = new Map<VocabHskLevel, VocabEntry[]>();
const levelInFlight = new Map<VocabHskLevel, Promise<VocabEntry[]>>();

// Pre-seed HSK 3 from bundled curated data so HSK 3 loads synchronously with 0ms latency
const HSK3_NORMALIZED: VocabEntry[] = HSK3_STATIC_VOCAB.map((v) => ({
  ...v,
  level: '3',
}));
levelCache.set('3', HSK3_NORMALIZED);

let searchIndexCache: SearchIndexEntry[] | null = null;
let searchIndexInFlight: Promise<SearchIndexEntry[]> | null = null;

let hanziIndexCache: HanziIndexItem[] | null = null;
let hanziIndexInFlight: Promise<HanziIndexItem[]> | null = null;

export function getCachedLevelVocab(level: VocabHskLevel): VocabEntry[] | null {
  return levelCache.get(level) ?? null;
}

export function getAvailableCachedVocab(vocabIds: string[]): VocabEntry[] {
  if (vocabIds.length === 0) return [];
  const byId = new Map<string, VocabEntry>();
  if (searchIndexCache) {
    const idSet = new Set(vocabIds);
    for (const entry of searchIndexCache) {
      if (idSet.has(entry.id)) {
        byId.set(entry.id, entry as VocabEntry);
      }
    }
  }
  for (const list of levelCache.values()) {
    for (const v of list) {
      if (vocabIds.includes(v.id)) {
        byId.set(v.id, v);
      }
    }
  }
  return vocabIds.map((id) => byId.get(id)).filter((v): v is VocabEntry => Boolean(v));
}

export function getCachedVocabByIds(vocabIds: string[]): Record<string, VocabEntry> | null {
  if (vocabIds.length === 0) return {};
  const neededLevels = new Set<VocabHskLevel>();
  for (const id of vocabIds) {
    neededLevels.add(getLevelFromVocabId(id));
  }
  for (const lv of neededLevels) {
    if (!levelCache.has(lv)) return null;
  }
  const idSet = new Set(vocabIds);
  const map: Record<string, VocabEntry> = {};
  for (const lv of neededLevels) {
    const list = levelCache.get(lv) ?? [];
    for (const v of list) {
      if (idSet.has(v.id)) map[v.id] = v;
    }
  }
  return map;
}

export async function loadLevelVocab(level: VocabHskLevel): Promise<VocabEntry[]> {
  const cached = levelCache.get(level);
  if (cached) return cached;

  const existing = levelInFlight.get(level);
  if (existing) return existing;

  const p = fetch(`/data/vocab/hsk-${level}.json`)
    .then(async (res) => {
      if (!res.ok) throw new Error(`Không thể tải dữ liệu HSK ${level} (${res.status})`);
      const data = (await res.json()) as VocabEntry[];
      const normalized = data.map((v) => ({ ...v, level }));
      levelCache.set(level, normalized);
      return normalized;
    })
    .finally(() => {
      levelInFlight.delete(level);
    });

  levelInFlight.set(level, p);
  return p;
}

export async function loadSearchIndex(): Promise<SearchIndexEntry[]> {
  if (searchIndexCache) return searchIndexCache;
  if (searchIndexInFlight) return searchIndexInFlight;

  searchIndexInFlight = fetch('/data/search-index.json')
    .then(async (res) => {
      if (!res.ok) throw new Error(`Không thể tải chỉ mục từ điển (${res.status})`);
      const data = (await res.json()) as SearchIndexEntry[];
      searchIndexCache = data;
      return data;
    })
    .finally(() => {
      searchIndexInFlight = null;
    });

  return searchIndexInFlight;
}

export async function loadHanziIndex(): Promise<HanziIndexItem[]> {
  if (hanziIndexCache) return hanziIndexCache;
  if (hanziIndexInFlight) return hanziIndexInFlight;

  hanziIndexInFlight = fetch('/data/hanzi-index.json')
    .then(async (res) => {
      if (!res.ok) throw new Error(`Không thể tải chỉ mục chữ Hán (${res.status})`);
      const data = (await res.json()) as HanziIndexItem[];
      hanziIndexCache = data;
      return data;
    })
    .finally(() => {
      hanziIndexInFlight = null;
    });

  return hanziIndexInFlight;
}

export async function loadVocabByIds(vocabIds: string[]): Promise<Record<string, VocabEntry>> {
  const sync = getCachedVocabByIds(vocabIds);
  if (sync) return sync;

  const neededLevels = new Set<VocabHskLevel>();
  for (const id of vocabIds) {
    neededLevels.add(getLevelFromVocabId(id));
  }
  const batches = await Promise.all(
    Array.from(neededLevels).map((lv) => loadLevelVocab(lv).catch(() => [] as VocabEntry[]))
  );
  const idSet = new Set(vocabIds);
  const map: Record<string, VocabEntry> = {};
  for (const list of batches) {
    for (const v of list) {
      if (idSet.has(v.id)) map[v.id] = v;
    }
  }
  return map;
}

export function prefetchAdjacentLevel(level: VocabHskLevel): void {
  if ((import.meta as { env?: { MODE?: string } }).env?.MODE === 'test') return;
  const idx = VOCAB_HSK_LEVELS.indexOf(level);
  if (idx >= 0 && idx + 1 < VOCAB_HSK_LEVELS.length) {
    const next = VOCAB_HSK_LEVELS[idx + 1];
    if (!levelCache.has(next) && next !== '7-9') {
      void loadLevelVocab(next).catch(() => {});
    }
  }
}

export function useLevelVocab(level: VocabHskLevel | null): {
  vocab: VocabEntry[];
  loading: boolean;
  error: string | null;
} {
  const [vocab, setVocab] = useState<VocabEntry[]>(() =>
    level ? (levelCache.get(level) ?? []) : []
  );
  const [loading, setLoading] = useState<boolean>(() =>
    level ? !levelCache.has(level) : false
  );
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!level) {
      setVocab([]);
      setLoading(false);
      setError(null);
      return;
    }
    const cached = levelCache.get(level);
    if (cached) {
      setVocab(cached);
      setLoading(false);
      setError(null);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setError(null);
    loadLevelVocab(level)
      .then((data) => {
        if (!cancelled) {
          setVocab(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Lỗi tải dữ liệu bậc học');
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [level]);

  return { vocab, loading, error };
}

export function useSearchIndex(): {
  entries: SearchIndexEntry[];
  loading: boolean;
  error: string | null;
} {
  const [entries, setEntries] = useState<SearchIndexEntry[]>(() => searchIndexCache ?? []);
  const [loading, setLoading] = useState<boolean>(() => !searchIndexCache);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (searchIndexCache) {
      setEntries(searchIndexCache);
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    loadSearchIndex()
      .then((data) => {
        if (!cancelled) {
          setEntries(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Lỗi tải chỉ mục từ điển');
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return { entries, loading, error };
}

export function useHanziIndex(): {
  items: HanziIndexItem[];
  loading: boolean;
  error: string | null;
} {
  const [items, setItems] = useState<HanziIndexItem[]>(() => hanziIndexCache ?? []);
  const [loading, setLoading] = useState<boolean>(() => !hanziIndexCache);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (hanziIndexCache) {
      setItems(hanziIndexCache);
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    loadHanziIndex()
      .then((data) => {
        if (!cancelled) {
          setItems(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Lỗi tải danh mục chữ Hán');
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return { items, loading, error };
}

// Helper for unit tests to inject mock level data without real HTTP fetch
export function __seedCurriculumCacheForTest(data: {
  levels?: Partial<Record<VocabHskLevel, VocabEntry[]>>;
  searchIndex?: SearchIndexEntry[];
  hanziIndex?: HanziIndexItem[];
}): void {
  if (data.levels) {
    for (const [k, v] of Object.entries(data.levels)) {
      if (v) levelCache.set(k as VocabHskLevel, v);
    }
  }
  if (data.searchIndex) searchIndexCache = data.searchIndex;
  if (data.hanziIndex) hanziIndexCache = data.hanziIndex;
}
