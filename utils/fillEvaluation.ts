export type GradeMode = '5' | '4' | '3' | '2' | '1' | 'random54';

/**
 * Groups radios by name, scopes to form#form1 when present, and clicks the
 * target rating (value match, else LTR index: 5→0 … 1→4).
 */
export function fillEvaluation(mode: GradeMode): number {
  const root: ParentNode =
    document.querySelector('form#form1') ?? document;

  const groups: Record<string, HTMLInputElement[]> = {};
  root.querySelectorAll<HTMLInputElement>('input[type="radio"]').forEach((radio) => {
    if (!radio.name) return;
    (groups[radio.name] ??= []).push(radio);
  });

  const indexMap: Record<string, number> = {
    '5': 0,
    '4': 1,
    '3': 2,
    '2': 3,
    '1': 4,
  };

  let count = 0;

  Object.values(groups).forEach((radios) => {
    const targetValue =
      mode === 'random54' ? (Math.random() < 0.5 ? '5' : '4') : mode;

    const byValue = radios.find((r) => r.value === targetValue);
    const fallbackIndex = indexMap[targetValue];
    const target =
      byValue ??
      (fallbackIndex !== undefined ? radios[fallbackIndex] : undefined);

    if (target) {
      target.click();
      count++;
    }
  });

  return count;
}
