import './style.css';
import { fillEvaluation, type GradeMode } from '@/utils/fillEvaluation';

document.querySelectorAll<HTMLButtonElement>('button[data-mode]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const mode = btn.getAttribute('data-mode') as GradeMode;
    const statusEl = document.getElementById('status');
    if (!statusEl) return;

    const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
    if (!tab?.id) return;

    try {
      const results = await browser.scripting.executeScript({
        target: { tabId: tab.id },
        func: fillEvaluation,
        args: [mode],
      });

      const count = results[0]?.result ?? 0;
      statusEl.textContent =
        count > 0
          ? `Updated ${count} questions.`
          : 'No radio buttons found on this page.';
    } catch {
      statusEl.textContent = 'Cannot run on this page.';
    }
  });
});
