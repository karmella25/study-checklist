# Study Checklist

A small study planner built with HTML, CSS, and vanilla JavaScript. Add a task, check it off when you're done, and see your progress as you go.

## What it does

- Add, complete, and remove study tasks.
- See how many tasks are complete.
- Keep tasks after a refresh using browser storage. Each browser and device has its own list.

## Run it

Keep all three site files in the same folder and open `index.html` in your browser. No packages or build steps are required. For consistent storage, use the hosted version of the site.

| File | Purpose |
| --- | --- |
| `index.html` | Defines the form, progress text, and task list. |
| `style.css` | Styles the layout, inputs, and completed tasks. |
| `script.js` | Updates the list and saves it to the browser. |

## Make it yours

- Edit the heading and example task in the HTML.
- Change `--accent` in the CSS to try a different color.
- Change the progress message in `updateProgress()` to practice editing JavaScript.

## Publish with GitHub Pages

On your public repository, open **Settings → Pages**. Set **Source** to **Deploy from a branch**, choose **main** and **/(root)**, then click **Save**. Open the site link shown on the Pages settings screen when deployment finishes.
