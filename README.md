# Evaluation Auto-Grader

Browser extension that fills 5-to-1 radio button evaluation forms on `survey.pup.edu.ph`. A small Auto-Grade panel appears in the upper-right of the evaluation page (also available from the toolbar popup):

- **All 5** - rate every question 5
- **Random 5/4** - randomly rate each question 5 or 4
- **5 / 4 / 3 / 2 / 1** - rate every question with that score

It only fills the ratings. Review the answers and submit the form yourself.

## Install

### Microsoft Edge

Install from the [Edge Add-ons listing](https://microsoftedge.microsoft.com/addons/search/Evaluation%20Auto-Grader) and select **Get**.

### Chrome / Brave (Windows)

> Chrome and Brave don't allow any downloaded file to install an extension by itself (only the Chrome Web Store can). The installer does everything it's allowed to; you finish with 3 clicks, once.

**Step 1 - run the installer**

Download [`Install-Chrome.bat`](https://github.com/EarlClydeeee/pup-eval-automator/releases/latest/download/Install-Chrome.bat) and double-click it. It will:

- download the latest version to `%LOCALAPPDATA%\EvaluationAutoGrader`
- copy that folder path to your clipboard
- open your browser's extensions page

If Windows shows "Windows protected your PC", choose **More info**, then **Run anyway**.

**Step 2 - finish in the browser (first time only)**

1. Turn on **Developer mode** (switch in the top-right of the extensions page).
2. Choose **Load unpacked**.
3. Paste the path (Ctrl+V) into the folder box at the top of the window, then choose **Select Folder**.

The Auto-Grade panel now appears on your evaluation page. You never need to do step 2 again.

**Updating:** double-click `Install-Chrome.bat` again, then select the reload icon on the Evaluation Auto-Grader card.

**Mac / Linux:** download [`evaluation-auto-grader-chrome.zip`](https://github.com/EarlClydeeee/pup-eval-automator/releases/latest/download/evaluation-auto-grader-chrome.zip), unzip it, and use **Load unpacked** on the unzipped folder.

### Firefox

Download [`evaluation-auto-grader-firefox.zip`](https://github.com/EarlClydeeee/pup-eval-automator/releases/latest/download/evaluation-auto-grader-firefox.zip), open `about:debugging#/runtime/this-firefox`, choose **Load Temporary Add-on**, and select the zip. Firefox removes temporary add-ons when it restarts.

### Known limits

- Chrome and Brave show a "Disable developer mode extensions" reminder on startup for extensions installed this way. Dismiss it; only a Chrome Web Store listing avoids it.
- Chrome and Brave installs don't update automatically. Run the installer again to update.
- Don't move or delete the install folder (`%LOCALAPPDATA%\EvaluationAutoGrader`), or the extension stops working.

## Development

```bash
pnpm install
pnpm dev        # Chrome with hot reload
pnpm build      # production build in .output/chrome-mv3
pnpm zip        # store/release zip
```

## Releasing

1. Bump `version` in `package.json` and commit.
2. Tag and push:

   ```bash
   git tag v1.0.1
   git push origin main --tags
   ```

The `Release` GitHub Actions workflow builds the Chrome and Firefox zips and publishes them with `Install-Chrome.bat` to a GitHub Release. The installer always downloads the latest release.
