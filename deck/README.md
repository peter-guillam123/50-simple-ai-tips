# The beginner's guide to AI in the newsroom

A deck for a one-hour session: 45 minutes of content, 15 of questions. For
Guardian journalists with little or no experience of AI.

Built from the [Guardian deck template](https://github.com/peter-guillam123/guardian-deck-template),
second edition, with the vibecoding workshop's components. The house rules
are in `CLAUDE.md`. There's an About page, `about.html`, with a diary.

## Presenting it

Serve the folder (`python3 -m http.server 8765`) and open it in a browser.
Arrow keys or space to advance, R to reset, G to show the grid, Cmd-P →
Save as PDF for one slide per page. Nothing advances itself. Every prompt
card copies on click.

## Running order

| Part | Time | Slides |
| --- | --- | --- |
| Cover and governance | 2 minutes | 1–2 |
| Part one: the tools you can use | 5 minutes | 3–5 |
| Part two: where we are now | 10 minutes | 6–12 |
| Part three: using an LLM | 5 minutes (to settle) | 13–16, more to come |
| Part four: searching with AI | 10 minutes | 17–22 |
| Part five: working with data and documents | 20 minutes | 23–26, more to come |
| Questions | 15 minutes | 27 |

Part two comes from the [AI working group deck](https://peter-guillam123.github.io/ai-working-group/),
slides 3, 5, 6, 7, 9, 10 and 8 in that order. The words are unchanged; the
sources for its figures are in that repo's `SOURCES.md`. Its two
interactive pieces come with it: `predictor.js` (the next-word slide) and
`stream.js` (the reasoning slide).

## Still to do

- Part three, Gemini Notebook.
- Check on a staff account: that Gemini in Chrome is switched on for us,
  and that the Ask button shows under YouTube videos in the UK.
- Hosting: GitHub Pages, behind the light password gate the vibecoding
  deck uses, or internal only.

## Sources

Checked through search on 23 November 2026, not by reading each page in full.

- Court order to keep ChatGPT chats, deleted ones included (May 2025; the
  duty to keep new chats ended on 9 October 2025):
  [Malwarebytes](https://www.malwarebytes.com/blog/news/2025/06/openai-forced-to-preserve-chatgpt-chats),
  [Simon Willison](https://simonwillison.net/2025/Jun/5/openai-court-order).
- Shared ChatGPT chats in Google results (July to August 2025):
  [TechCrunch](https://techcrunch.com/2025/07/31/your-public-chatgpt-queries-are-getting-indexed-by-google-and-other-search-engines),
  [Fast Company](https://www.fastcompany.com/91376687/google-indexing-chatgpt-conversations).
- Gemini 4 Hydrogen the default in AI Mode, and for the hardest questions in
  AI Overviews, from 12 November 2026 (Robby Stein on X, via secondary reports):
  [DesignRush](https://news.designrush.com/seo-news-update-recap-november-core-update-ai-report-bug-hydrogen),
  [E2M Solutions](https://www.e2msolutions.com/blog/about-core-update-gemini-hydrogen-chatgpt-business-hub/).
- Gemini Notebook's phone app records up to an hour of audio as a source
  (announced 15 September 2026, rolled out by late October):
  [9to5Google](https://9to5google.com/2026/10/27/gemini-notebook-recorder/),
  [Digital Trends](https://www.digitaltrends.com/computing/gemini-notebook-live-audio-recording-mobile/).
- Gemini in Sheets: Google's claim of state-of-the-art results on
  SpreadsheetBench (70.48%), March 2026:
  [Google](https://blog.google/products-and-platforms/products/workspace/gemini-google-sheets-state-of-the-art/).
  Independent tests are mixed; no source found for a specially trained model.
- Human review and retention on consumer Gemini:
  [Gemini Apps privacy hub](https://support.google.com/gemini/answer/13594961).
- What the Workspace agreement promises:
  [Generative AI in Google Workspace privacy hub](https://support.google.com/a/answer/15706919).

## Videos

Screen recordings live in `videos/`, one per slide, named after what they
show. Each is cropped to the page itself (no browser tabs or bookmarks),
squeezed to H.264 at 30 frames a second with no sound, and given a poster
frame (`.jpg`) for anyone who asks for reduced motion. `deck-video.js`
starts a video from the top when its slide comes up and stops it when you
move on. The repo is public, so recordings show public material only.

## Changelog

**8 December 2026, night.** Part five is now "Working with data and
documents", not just Notebook. A new slide, "For numbers, use Sheets",
with a recording of Gemini in Sheets adding a plain-English summary
column to the MPs' register of interests. The sheet's classification
label is blurred.

**8 December 2026, late evening.** "Five ways to use it": finding every
mention of something across a pile of documents, finding telling
examples, comparing documents, sharing a notebook with a team, and
preparing for an interview. Each has a prompt that copies on click.

**8 December 2026, evening.** Part five starts: "When to use Gemini
Notebook", with a recording of a notebook being made from the Premier
League commission's decision on Manchester City, a summary appearing,
and a question answered with citations. I cut the half-minute wait while
the file loads, and blurred my Downloads folder in the file picker.

**8 December 2026, tidying.** Cut the "start from what you have"
overview of the four search tools. The search video slide is now "The new
Google", with a standfirst on why to use search as well as the Gemini
app: some sites block the app, and search has the whole of Google's index
behind it, if smaller models.

**8 December 2026, and again.** The "ask if it can help" slide, take two.
It was a good idea and an ugly slide. Now the prompts type themselves into
the same prompt card the rest of the deck uses, one after another, each
pausing long enough to read. The "pattern" line went, because the prompts
make the point. In its place, a row on giving it context: who you are,
what it's for, what you have, what you want back.

**8 December 2026, one more.** "Not sure it can help? Ask." One big chat
box that steps through eight prompts, each a real newsroom job described
in plain words and ending by asking whether Gemini can help or whether to
use something else. The point is that you don't need to know what it can
do before you try: describe the job, and it will tell you. Each prompt
copies on click. The typing is a small script, `deck-cycle.js`.

**8 December 2026, last thing.** Cut "Four more things to know". Slide 5
now carries the point that matters, that anything you'd keep in Workspace
is safe to use with Gemini, and the approval rule is in its standfirst.
The training line and the care-with-people rule went with it; the
governance slide's tenets cover decisions about people.

**8 December 2026, end of the day.** "The Swiss army knife": what the
Gemini app can do, where to find each thing in it, and a prompt to try,
every prompt copying on click. Explaining, research, your Workspace
files, files you upload, interactives in Canvas, and images and video,
with the heat pump image marked as not for publication.

**8 December 2026, later still.** The models slide no longer uses my
screenshot. Like the pre-flight slide in the vibecoding taster, the Gemini
menu is drawn in code: a pointer opens the model menu, looks at the
thinking levels and picks Auto, and the button ends up reading Auto. It's
sharper on a projector, has none of Google's promotional pictures, and
can be changed when Google renames things again.

**8 December 2026, late.** A new part three, Using an LLM, before
searching: the Gemini app, starting with models and thinking. The slide
uses my screenshot of the model menu, says what Google says each option is
for, and recommends leaving it on Auto, which picks the model and the
thinking level for each question. Searching is now part four and Notebook
part five.

**8 December 2026, night.** AI Overviews and AI Mode now share one slide
and one recording: a search for an overview of the Australia Post cyber
attack, then a follow-up question that opens AI Mode. It replaces the two
separate slides, the AI Overviews screenshot placeholder and the annotated
AI Mode prompt among them; the reliability slide follows it. I trimmed
the first few seconds, which showed my search history and new-tab
shortcuts, and cropped the empty right-hand side so the results read
bigger.

**8 December 2026, evening.** The Gemini in Chrome slide gets its own
recording, laid out like the YouTube one: the Australian Bureau of
Statistics' key economic indicators page, Ask Gemini opened from the top
of Chrome, and an explanation of seasonally adjusted data. This time I
kept the browser bar, because the Ask Gemini button is the thing to
show, and blurred the tab titles and bookmarks instead. The three steps
now say "Click Ask Gemini, top right", which is what the recording
shows; the gov.uk example went to make room.

**8 December 2026, later.** The harness now comes before the loop, here
and in the working group deck: the loop's example books a train through
a browser, so the tools have to come first. On the harness slide, the
paragraph about MCP and tools that "send and spend" is gone. In its place
are three harnesses and what each lets the model reach: Claude Code,
Gemini in Sheets and Muse.

**8 December 2026.** Slide 2 is now governance instead of the running
order: the AI principles, the editorial code and the four tenets side by
side, each cut to three or four short points so they fit. The timings now
live only in the table above.

**7 December 2026.** A new part two, Where we are now, before searching:
seven slides from the AI working group deck on how AI got from a chatbot
to an agent, in four layers, ending on the hard tests falling. Searching
is now part three and Gemini Notebook part four. To keep the hour, the
running order now gives part two 10 minutes, searching 10 and Notebook
20.

**23 November 2026, late.** The first recording is in: the Ask panel on
a UK Parliament video of PMQs, asked whether Brexit came up. It replaces
the placeholder on slide 13 and takes the larger share of the slide, so
the panel's text reads from the back of the room. I cropped off the
browser's tabs and bookmarks bar first.

**23 November 2026, late.** Every search slide now says what the tool
reads: the web through Google's results, the page you have open, or the
words spoken in a video. It's the idea the written guide's ladder was
built on, and it was missing here. Slide 8 lines all four up, and its new
standfirst says why it matters: what a tool reads decides what it can
answer, and what you check the answer against.

**23 November 2026, night.** Slide 5 now says what can actually go wrong
on a free account: training, people reading your chats, chats kept after
you delete them, shared chats turning up in Google, and data protection.
Each is a real thing that happened or a company's own policy, not a
scare. The Guardian account sits beside them as the alternative.

**23 November 2026, evening.** Slide 4 now has four kinds of tool, not
three. The Gemini tools outside Workspace get their own card, because
they're covered by the same agreement even though they sit outside it, and
Google Search and YouTube get the fourth, because they're covered by
nothing.

**23 November 2026, later.** Reworked the cover. "Beginner's" is lower
case now, the title is smaller so it sits on two calm lines, and the line
under it is about the person rather than the contents: AI is moving so fast
that it can feel impossible to know where to start, and this is the first
step. The kicker no longer repeats the title.

**23 November 2026.** First cut. Sixteen slides: cover, running order,
part one on the tools and the rules, part two on four ways to search, an
opener for part three and the questions slide. The words in part one come
from the written guide to AI at work in the folder above, cut down for a
room.
