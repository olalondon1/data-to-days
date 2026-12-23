# Data to Days

**Can you finish seven lessons with 2 GB of data?** Try changing the delivery format before cutting your study goal.

[Open the study planner](https://olalondon1.github.io/data-to-days/) · [Download the project](https://github.com/olalondon1/data-to-days/archive/refs/heads/main.zip)

## Get started

1. Open the planner or unzip the download and open `index.html` in a browser for offline use. No install, login, or external libraries.
2. Enter the bundle you have **left** and reserve a percentage for calls, messages and other tasks. Set a target of one to seven lessons.
3. Adjust lesson length and average media bitrates. Use the player's media statistics where available. A connection speed test measures capacity, not the bitrate of a lesson.
4. Write one skill you want to demonstrate. After each lesson, explain an idea without notes and tick the session. Save a text copy before clearing browser data or switching devices.

## A worked example for the classroom

With 2 GB and a 10% reserve, 1,800 MB remains for study. Each lesson lasts 30 minutes.

| Format | Estimated data per lesson | Full lessons within budget |
| --- | ---: | ---: |
| Video at 2 Mbps | 450 MB | 4 |
| Audio at 128 kbps | 28.8 MB | 62 |

Watch three visual demonstrations and listen to four discussions. That uses **1,465.2 MB**, leaving 334.8 MB of the study budget plus the original 200 MB reserve. Four videos alone would consume the entire study budget.

**Try it with a class.** Ask learners to predict what happens when they halve the video bitrate. Then compare their estimate with the planner. For a second round, keep the bitrate fixed and double the lesson length. Use the built-in quiz and seven-session networking challenge for independent practice.

## How the planner works

- Decimal units. MB = Mbps × seconds ÷ 8. Divide kbps by 1,000 to get Mbps.
- The planner maximizes the number of complete lessons up to your target, then favors video for ties. It assumes every lesson is the same length and available in either format. Choose visually essential lessons first.
- These are estimates. Adaptive quality, ads, background apps, buffering and carrier accounting can change usage. Only count audio savings if the service actually delivers an audio-only stream.
- Settings and ticks use browser storage when available. Goals are kept in the same browser until changed or cleared. Avoid entering sensitive information on shared devices. The planner has no analytics or backend.

## Verify or contribute

Run `node test.mjs` with Node.js 18 or newer. The test compares the planner against exhaustive integer-bit calculations for 972 cases, including zero data, a full reserve and audio that costs more than video.

For a browser check, open the downloaded file offline, enter a goal, mark one session, export a plan and answer the quiz. Try a negative data balance and verify export is disabled until corrected.

[Suggest a lesson or report a problem](https://github.com/olalondon1/data-to-days/issues). Include the example inputs and expected outcome. Never include personal account details.

Created by [Olanrewaju Adeniran](https://www.linkedin.com/in/olanrewaju-adeniran-6a1747150/).
