import type { VocabEntry } from '../../types/curriculum';
import { UNIT_01_VOCAB } from './unit01';
import { UNIT_02_VOCAB } from './unit02';
import { UNIT_03_VOCAB } from './unit03';
import { UNIT_04_VOCAB } from './unit04';
import { UNIT_05_VOCAB } from './unit05';
import { UNIT_06_VOCAB } from './unit06';
import { UNIT_07_VOCAB } from './unit07';
import { UNIT_08_VOCAB } from './unit08';
import { UNIT_09_VOCAB } from './unit09';
import { UNIT_10_VOCAB } from './unit10';
import { UNIT_11_VOCAB } from './unit11';
import { UNIT_12_VOCAB } from './unit12';
import { UNIT_13_VOCAB } from './unit13';
import { UNIT_14_VOCAB } from './unit14';
import { UNIT_15_VOCAB } from './unit15';
import { UNIT_16_VOCAB } from './unit16';
import { UNIT_17_VOCAB } from './unit17';
import { UNIT_18_VOCAB } from './unit18';
import { UNIT_19_VOCAB } from './unit19';
import { UNIT_20_VOCAB } from './unit20';

export const ALL_VOCAB: VocabEntry[] = [
  ...UNIT_01_VOCAB,
  ...UNIT_02_VOCAB,
  ...UNIT_03_VOCAB,
  ...UNIT_04_VOCAB,
  ...UNIT_05_VOCAB,
  ...UNIT_06_VOCAB,
  ...UNIT_07_VOCAB,
  ...UNIT_08_VOCAB,
  ...UNIT_09_VOCAB,
  ...UNIT_10_VOCAB,
  ...UNIT_11_VOCAB,
  ...UNIT_12_VOCAB,
  ...UNIT_13_VOCAB,
  ...UNIT_14_VOCAB,
  ...UNIT_15_VOCAB,
  ...UNIT_16_VOCAB,
  ...UNIT_17_VOCAB,
  ...UNIT_18_VOCAB,
  ...UNIT_19_VOCAB,
  ...UNIT_20_VOCAB,
];

export const VOCAB_BY_ID: Record<string, VocabEntry> = Object.fromEntries(
  ALL_VOCAB.map((v) => [v.id, v])
);

export const VOCAB_BY_SIMPLIFIED: Record<string, VocabEntry> = (() => {
  const map: Record<string, VocabEntry> = {};
  for (const v of ALL_VOCAB) {
    if (!map[v.simplified]) map[v.simplified] = v;
  }
  return map;
})();

export function getVocabByUnit(unitId: number): VocabEntry[] {
  return ALL_VOCAB.filter((v) => v.unitId === unitId);
}

