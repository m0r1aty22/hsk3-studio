import { useState } from 'react';
import { Volume2, Snail } from 'lucide-react';
import { speakChinese } from '../lib/speech';
import { useLearning } from '../store/LearningProvider';

interface AudioButtonProps {
  text: string;
  slow?: boolean;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'subtle' | 'primary' | 'pill';
  className?: string;
  onPlayed?: () => void;
}

export function AudioButton({
  text,
  slow = false,
  label,
  size = 'md',
  variant = 'subtle',
  className = '',
  onPlayed,
}: AudioButtonProps) {
  const { progress } = useLearning();
  const [speaking, setSpeaking] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const rate = slow ? 0.68 : progress.settings.speechRate;
    speakChinese(text, {
      rate,
      voiceUri: progress.settings.preferredVoiceUri,
      onStart: () => setSpeaking(true),
      onEnd: () => {
        setSpeaking(false);
        onPlayed?.();
      },
      onError: () => setSpeaking(false),
    });
  };

  const sizeClass =
    size === 'sm'
      ? 'h-8 px-2.5 text-xs gap-1.5'
      : size === 'lg'
        ? 'h-11 px-4 text-sm gap-2'
        : 'h-9 px-3 text-xs gap-1.5';

  const variantClass =
    variant === 'primary'
      ? 'bg-[var(--accent-primary)] text-white hover:bg-[var(--accent-primary-hover)] shadow-sm'
      : variant === 'pill'
        ? 'bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:bg-[var(--accent-primary-soft)] hover:text-[var(--accent-primary)] border border-[var(--border-subtle)]'
        : 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-white';

  const Icon = slow ? Snail : Volume2;

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={slow ? `Nghe chậm ${text}` : `Nghe phát âm ${text}`}
      title={slow ? 'Nghe chậm (0.68x)' : 'Nghe phát âm tiếng Trung'}
      className={`inline-flex items-center justify-center rounded-xl font-semibold transition-all cursor-pointer shrink-0 ${sizeClass} ${variantClass} ${
        speaking ? 'animate-pulse-ring ring-2 ring-[var(--accent-primary)]/40' : ''
      } ${className}`}
    >
      <Icon className={size === 'lg' ? 'w-4 h-4' : 'w-3.5 h-3.5'} />
      {label && <span>{label}</span>}
    </button>
  );
}

