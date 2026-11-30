import { defineConfig } from 'wxt';

// See https://wxt.dev/api/reference/wxt/interfaces/inlineconfig.html
export default defineConfig({
  manifest: {
    name: 'Evaluation Auto-Grader',
    description: 'Auto-fills 5-to-1 radio button evaluation forms.',
    permissions: ['activeTab', 'scripting'],
  },
});
