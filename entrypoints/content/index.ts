import './panel.css';
import { fillEvaluation, type GradeMode } from '@/utils/fillEvaluation';

export default defineContentScript({
  matches: ['*://survey.pup.edu.ph/*'],
  main() {
    if (document.getElementById('pup-eval-automator-panel')) return;

    const panel = document.createElement('div');
    panel.id = 'pup-eval-automator-panel';
    panel.innerHTML = `
      <div class="pea-title">Auto-Grade</div>
      <button type="button" class="pea-full" data-mode="5">All 5</button>
      <button type="button" class="pea-full pea-secondary" data-mode="random54">Random 5/4</button>
      <div class="pea-grid">
        <button type="button" data-mode="5">5</button>
        <button type="button" data-mode="4">4</button>
        <button type="button" data-mode="3">3</button>
        <button type="button" data-mode="2">2</button>
        <button type="button" data-mode="1">1</button>
      </div>
      <div class="pea-status" id="pea-status"></div>
    `;

    panel.querySelectorAll<HTMLButtonElement>('button[data-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-mode') as GradeMode;
        const statusEl = panel.querySelector<HTMLElement>('#pea-status');
        const count = fillEvaluation(mode);
        if (statusEl) {
          statusEl.textContent =
            count > 0
              ? `Updated ${count}`
              : 'No radios found';
        }
      });
    });

    document.documentElement.appendChild(panel);
  },
});
