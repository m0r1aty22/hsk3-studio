import type { ExamGradingResult, MockExam } from '../types/exam';

export function normalizeChineseAnswer(input: string): string {
  return input
    .trim()
    .replace(/[\s。！？，、.,!?？：“”"'（）()]/g, '');
}

export function gradeMockExam(
  exam: MockExam,
  answers: Record<string, string>
): ExamGradingResult {
  let listeningCorrect = 0;
  let listeningTotal = 0;
  let readingCorrect = 0;
  let readingTotal = 0;
  let writingCorrect = 0;
  let writingTotal = 0;

  const questionResults: ExamGradingResult['questionResults'] = {};
  const wrongVocabSet = new Set<string>();

  for (const q of exam.questions) {
    const rawUser = answers[q.id] ?? '';
    let isCorrect = false;
    let expectedAnswer = '';

    if (q.kind === 'listening_tf') {
      listeningTotal += 1;
      expectedAnswer = q.correct ? 'true' : 'false';
      isCorrect = rawUser === expectedAnswer;
      if (isCorrect) listeningCorrect += 1;
    } else if (q.kind === 'listening_mcq') {
      listeningTotal += 1;
      expectedAnswer = String(q.correctIndex);
      isCorrect = rawUser === expectedAnswer;
      if (isCorrect) listeningCorrect += 1;
    } else if (q.kind === 'reading_mcq') {
      readingTotal += 1;
      expectedAnswer = String(q.correctIndex);
      isCorrect = rawUser === expectedAnswer;
      if (isCorrect) readingCorrect += 1;
    } else if (q.kind === 'writing_reorder') {
      writingTotal += 1;
      expectedAnswer = q.correctSentence;
      const normUser = normalizeChineseAnswer(rawUser);
      const validSet = [q.correctSentence, ...(q.acceptedVariants ?? [])].map(normalizeChineseAnswer);
      isCorrect = normUser.length > 0 && validSet.includes(normUser);
      if (isCorrect) writingCorrect += 1;
    } else if (q.kind === 'writing_cloze') {
      writingTotal += 1;
      expectedAnswer = q.correctHanzi;
      isCorrect = normalizeChineseAnswer(rawUser) === normalizeChineseAnswer(q.correctHanzi);
      if (isCorrect) writingCorrect += 1;
    }

    questionResults[q.id] = {
      isCorrect,
      userAnswer: rawUser,
      expectedAnswer,
    };

    if (!isCorrect) {
      q.relatedVocabIds.forEach((vid) => wrongVocabSet.add(vid));
    }
  }

  const listeningScore = listeningTotal ? Math.round((listeningCorrect / listeningTotal) * 100) : 0;
  const readingScore = readingTotal ? Math.round((readingCorrect / readingTotal) * 100) : 0;
  const writingScore = writingTotal ? Math.round((writingCorrect / writingTotal) * 100) : 0;
  const totalScore = listeningScore + readingScore + writingScore;

  return {
    listeningCorrect,
    listeningTotal,
    listeningScore,
    readingCorrect,
    readingTotal,
    readingScore,
    writingCorrect,
    writingTotal,
    writingScore,
    totalScore,
    passed: totalScore >= exam.passingScore,
    questionResults,
    wrongVocabIds: Array.from(wrongVocabSet),
  };
}

