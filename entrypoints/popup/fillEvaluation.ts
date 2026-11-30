export type GradeMode = '5' | '4' | '3' | '2' | '1' | 'random54';

/**
 * Injected into the active page. Groups radios by name, scopes to form#form1
 * when present, and clicks the target rating (value match, else LTR index).
 */
export function fillEvaluation(mode: GradeMode): number {
  const root: ParentNode =
    document.querySelector('form#form1') ?? document;

  const groups: Record<string, HTMLInputElement[]> = {};
  root.querySelectorAll<HTMLInputElement>('input[type="radio"]').forEach((radio) => {
    if (!radio.name) return;
    (groups[radio.name] ??= []).push(radio);
  });

  // Left-to-right: 5 -> 0, 4 -> 1, 3 -> 2, 2 -> 3, 1 -> 4
  const indexMap: Record<string, number> = {
    '5': 0,
    '4': 1,
    '3': 2,
    '2': 3,
    '1': 4,
  };

  let count = 0;

  Object.values(groups).forEach((radios) => {
    let targetValue: string;
    if (mode === 'random54') {
      targetValue = Math.random() < 0.5 ? '5' : '4';
    } else {
      targetValue = mode;
    }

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
