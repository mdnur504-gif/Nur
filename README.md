# AI Art Gallery Automation Studio

A lightweight production dashboard for planning and tracking AI-assisted animation videos.

## Current version
Phase 1 is a browser-based production workspace:
- Create episode briefs with title, audience, language, format, story, characters, and visual direction.
- Track production tasks from script through publishing.
- Save the current workspace in the browser's local storage.
- Export an episode brief as JSON.

## Run locally
Open `index.html` in a modern browser. No build step is required.

## GitHub Pages
1. Open the repository Settings.
2. Select Pages.
3. Set the source to **Deploy from a branch**.
4. Choose branch **main** and folder **/(root)**, then save.
5. Open the Pages URL shown by GitHub.

## Important limitations
This starter does not yet generate AI images/videos, synthesize voice, or upload to YouTube. Those capabilities require connected provider APIs, credentials, and a secure backend. Never put API keys or YouTube refresh tokens in browser JavaScript or commit them to this repository.

## Planned phases
1. Production dashboard and episode brief builder.
2. Secure backend and AI script/asset provider integrations.
3. Render/voice workflow and asset management.
4. YouTube OAuth, upload, scheduling, and analytics.
