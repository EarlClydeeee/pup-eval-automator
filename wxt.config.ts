import { defineConfig } from 'wxt';

// See https://wxt.dev/api/reference/wxt/interfaces/inlineconfig.html
export default defineConfig({
  manifest: {
    name: 'Evaluation Auto-Grader',
    description: 'Auto-fills 5-to-1 radio button evaluation forms.',
    permissions: ['activeTab', 'scripting'],
  },
  // web-ext adds --disable-blink-features=AutomationControlled; Chrome shows a
  // yellow "unsupported command-line flag" infobar for that. --test-type
  // suppresses that startup banner (same approach used by other web-ext apps).
  webExt: {
    chromiumArgs: ['--test-type'],
  },
});
