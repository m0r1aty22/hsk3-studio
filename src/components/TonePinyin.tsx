import { getToneColorVar, parseToneSyllables } from '../lib/pinyin';
import { getToneColorVar, parseToneWords } from '../lib/pinyin';
import { useLearning } from '../store/LearningProvider';

interface TonePinyinProps {
  pinyin: string;
  numericPinyin?: string;
  className?: string;
  forceShow?: boolean;
}

export function TonePinyin({
  pinyin,
  numericPinyin,
  className = '',
  forceShow = false,
}: TonePinyinProps) {
  const { progress } = useLearning();
  const { showPinyin, toneColors } = progress.settings;

  if (!showPinyin && !forceShow) return null;

  if (!toneColors) {
    return (
      <span className={`font-medium text-[var(--text-secondary)] ${className}`}>
        {pinyin}
      </span>
    );
  }

  const syllables = parseToneSyllables(pinyin, numericPinyin);
  const words = parseToneWords(pinyin, numericPinyin);

  return (
    <span className={`font-medium inline-flex flex-wrap gap-x-1 ${className}`}>
      {syllables.map((s, idx) => (
        <span key={`${s.text}-${idx}`} style={{ color: getToneColorVar(s.tone) }}>
          {s.text}
      {words.map((syls, wIdx) => (
        <span key={wIdx} className="inline-flex">
          {syls.map((s, sIdx) => (
            <span key={`${s.text}-${sIdx}`} style={{ color: getToneColorVar(s.tone) }}>
              {s.text}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}

