# Changelog

## 0.14.0 · md-he is now Marko, and no blank switch in Claude Code's new look

**Marko.** The Markdown reader the toolkit opens is now called Marko and lives at marko.benefits-il.dev. The button on every message in the viewer reads Marko, and the button on Markdown files, in the editor's title bar and the Explorer's right-click menu, shows Marko's logo instead of the Benefits B. Settings keep their names (`benefit.chats.mdHeButton`, `benefit.htmlOpen.mdHe`), so nothing you turned off comes back. Links from older versions still work: the old address forwards to Marko.

**Claude Code's new look.** With `claudeCode.newLook` on, Claude Code loads its own stylesheet and the toolkit's never reaches the chat, so the B | ב switch showed as a blank square that did nothing. The new look sets the direction of each paragraph by itself, so the switch now stays out of it. In the regular look everything works as before.

## 0.13.0 · Text size in the viewer, and a globe for Open in browser

**Text size in the viewer.** Next to B | ב in the viewer's header, B- and B+ make the messages smaller or larger: 90%, 100%, 115%, 130% or 150%. The percent between them shows the size; a click on it goes back to 100%. Only the messages change size, with their code, names and times; the header and its buttons stay as they are. The message at the top of the view stays in place, and at the bottom the page stays at the bottom. One size for every viewer, kept between sessions. It is also **Text size** under Viewer on the Conversations page (`benefit.chats.textSize`), the same value the buttons change.

**A globe for Open in browser.** The button that opens an HTML file in your browser, in the editor's title bar and the Explorer's right-click menu, was the Benefits B, which did not say what it does. It is now a globe with an arrow leaving it. The button that opens a Markdown file in md-he keeps the B.

## 0.12.1 · The Mac popup takes clicks again on macOS 26

**Fixed**
- On macOS 26 the popup showed, but a click or a drag did nothing: no window came to the front, the popup did not move, and the x did not close it. The clicks did reach the popup. macOS 26 hands the script an event type that reads as 1 but is not the number 1 the script compared it with, so no click was ever recognized. The script now turns these values into plain numbers before it compares them. Seen on an Apple Silicon Mac with macOS 26.6; older macOS versions and Intel Macs worked and still do.

## 0.12.0 · Open the real chat, and a viewer that keeps up

**Open in the agent's own chat.** Hovering a row shows a small button with the agent's mark and an arrow, in place of the time and the ring. It opens the conversation in that agent's own chat, in an editor tab: Claude Code's for a Claude conversation, Cursor's for a Cursor conversation (inside Cursor). A conversation that is already open there gets focus instead of a second tab. A plain click on the row still opens the toolkit's viewer. The same action is in the row's right-click menu, under Open, and in the viewer's header, beside More.

**Which rows have it.** Only this window's own conversations: Claude Code finds a session only in the open folder's project, and a Cursor chat opened from another folder would work in this one. Claude conversations need Claude Code installed in the editor; archived ones have left their project and have no button. Antigravity has no way to open a conversation by its id, so its rows have none. The switch is **Open in agent button** on the Conversations page (`benefit.chats.openInAgentButton`).

**The viewer keeps up.** An open conversation takes in new messages as the agent writes them, without closing and reopening the tab. Only the exchanges that changed are redrawn: the page keeps its scroll, the cards you opened or closed stay so, and a search stays on. At the bottom, it follows the new answer; scrolled up, it stays where it is and the Go to latest button shows. A tab in the background updates when you come back to it. The title, the message count and the context bar follow too.

**The viewer opens beside your code.** A conversation now opens in a split next to the editor instead of over it, and the next ones open as tabs in that same group. With nothing open in the editor, it opens in the editor's place. **Opens in** on the Conversations page (`benefit.chats.viewerOpens`) switches back to the group in use.

## 0.11.0 · A popup you notice, and one per window

**A popup you notice.** The popup springs in from the edge of the screen, runs a little past its spot and settles back, then flashes its frame once in the project's color. With animations turned off in Windows or Reduce motion on in macOS, it fades in and the frame flashes without moving.

**One popup per window.** More alerts from the same window no longer stack up new popups. The popup that is already up takes them: a counter on the agent's mark goes up, the frame flashes again, the second line shows the latest alert and the timer starts over. Popups from different windows still stack, and close up the gap when one goes. The same folder in VS Code and in Cursor is two windows, so two popups.

**Drag it anywhere.** A click still brings the window to the front; a drag only moves the popup. Where you drop it is where later popups show, stacking down from there (or up, in the bottom half of the screen), and they come in from the nearer edge. The Popup page in Settings gets a **Back to corner** button once a popup has been dragged. A spot on a screen that is no longer there falls back to the corner.

**Stay until clicked, as a pill.** With Stay until clicked on, the popup is full size for the usual seconds, then shrinks to a small pill in its place: the project's color, the agent's mark, the name, the counter, and a check (finished) or a bell (needs input). Hovering the pill turns the check into an x that closes it; a click anywhere else brings the window to the front. A new alert from that window opens it back to full size. The seconds field now stays on the Popup page with Stay on, as **Full size for (seconds)**, and the page shows the pill under the card.

## 0.10.0 · Room for titles, and a sidebar that narrows

**More room for titles.** Each row starts with the project's dot, then the agent's mark and the title. At the far end sit the time and a small ring for how full the context is: green, then yellow from 50% and red from 80%, with the percent on hover. Times are short (now, 5m, 3h, 2d, 3mo, 1y), with the exact date on hover, and line up from row to row. What every row shares is left out: no Claude marks when all the conversations are Claude's, and no project dots when they all belong to one project, as in This project.

**A narrow sidebar.** When the words no longer fit, they turn into icons: New chat becomes a plus, Chats and Settings become a chat icon and a gear, and This project and All projects become one folder and several folders. Search becomes a magnifier on the same line; a click opens the field, and Escape or its X closes it. The Benefits card drops its line, then its slogan, and its word shrinks with the sidebar; only when the word would be too small to read does the card keep just the B.

**On Open VSX.** Cursor and Antigravity install the toolkit from their own Extensions view; it comes from Open VSX (`benakiva.benefits-toolkit`). The README and the site have a "Works in" table: every feature works in all three editors, and the table says which agents each one serves.

**Hebrew text in a code block.** A code block that holds Hebrew text, such as a prompt to copy, reads right to left and wraps its lines: in the viewer when it is set to ב, and in Claude Code's chat when RTL is on. Code that only carries a Hebrew string or comment stays code.

## 0.9.0 · Cursor and Antigravity

**Their own agents, alongside Claude Code.** The agent built into Cursor and the one built into Antigravity now get the toolkit's alerts and appear in the chat list. Each is on by default and has its own switch on the new **Cursor and Antigravity** page in Settings (`benefit.agents.cursor`, `benefit.agents.antigravity`). A switch does nothing on a computer without that editor.

**Alerts when they finish.** A sound and the desktop popup, through a hook in each editor's own hooks file (`~/.cursor/hooks.json`, `~/.gemini/config/hooks.json`). Your own hooks in those files stay as they are. A Cursor turn you stopped gets no alert. There is no "needs input" alert for either: neither agent reports it.

**One alert per Cursor turn.** Cursor can also run Claude Code's hooks for its own agent (its "third-party configs" option), which showed up as "Claude finished". That copy now stays quiet, and Cursor's own hook reports the turn as Cursor.

**Their conversations, read-only.** Cursor's and Antigravity's conversations join the list, with their project, and open in the viewer. Antigravity's titles are its own. You can open them and save them as Markdown; rename, archive and delete stay with Claude Code's. Only Antigravity conversations from version 1.107 on have a readable transcript.

**Every agent shows its mark.** Each row in the list, the viewer's avatar and name, the viewer's header and the popup carry the agent's own mark: Claude's, Cursor's cube or Antigravity's arch. Searching "cursor" or "antigravity" finds that agent's conversations.

**RTL in Cursor and Antigravity.** RTL looks for Claude Code in the editor it runs in (Cursor keeps its own copy in `~/.cursor/extensions`), then in VS Code's folder.

**Benefits alert only.** Cursor and Antigravity also alert by themselves when their agent finishes, in the same corner as the popup. Two switches on the Cursor and Antigravity page turn theirs off (`benefit.agents.antigravityOwnAlertsOff`, `benefit.agents.cursorOwnAlertsOff`), and switching back puts them as they were. Antigravity's notification and sound go off from any editor. Cursor's chime goes off from the toolkit inside Cursor; Cursor's system notification is a Cursor setting, and the page opens Cursor Settings for it.

**New chat.** A New chat button at the top of the sidebar opens a new conversation with the editor's own agent: Claude Code in VS Code, Cursor Agent in Cursor, Antigravity Agent in Antigravity. In Cursor and Antigravity it can open Claude Code instead (`benefit.chats.newChatOpens`). It has its own switch (`benefit.chats.newChatButton`).

**The list fits more.** Each conversation is one line, like Claude Code's own list: the agent's mark, the title in a softer gray, the project's dot, the context bar and the time. The project's name and the context percent show on hover.

**The viewer reads like a closed thread.**
- The oldest exchange is at the top and the newest at the bottom, and a conversation opens at the bottom. The arrow button brings you back down after scrolling up.
- Every message is a card the width of the column, with a stripe at its start: the project's color for the agent, gray for you. The text is the system font, 13px, in a soft gray, as before 0.8.
- Each header carries the speaker's icon: the agent's mark on a wash of its own color (Claude orange, Cursor white, Antigravity blue), and yours on a wash of the window's color.
- Messages start closed, showing their first lines as they fade; a click opens one. Only the latest answer starts open. The work before a closed answer shows when the answer opens.
- The direction switch is B (left to right) or ב (right to left) for the whole conversation, as before 0.8; Auto is gone.

**The popup moves away from the editors' own notifications.** It shows at the top right by default; Windows shows its notifications at the bottom right. The Popup page has the choice (`benefit.popup.position`). The test popup shows the mark of the editor's own agent.

**A foldable Benefits card.** The card at the foot of the sidebar folds to one line with its own button, or with "Fold the Benefits card" on the Appearance page (`benefit.appearance.brandFolded`). The theme button left the sidebar's header; the theme is chosen on the Appearance page.

**Fixed:** Antigravity's hook failed on Windows ("Illegal characters in path"): Antigravity passed the quotes around the dispatcher's path on to PowerShell. The command now has no quotes.

## 0.8.1 · RTL finds the right Claude Code after an update

**Fixed**
- RTL could miss the Claude Code chat for a while after Claude Code updated. During an update the old and new versions sit side by side, and the toolkit compared their version numbers as text, so 2.1.99 came out newer than 2.1.100 and the patch went to the old one. Versions are compared as numbers now.

## 0.8.0 · One sidebar, a new look

**One sidebar, two tabs.** The sidebar is a single page now, with **Chats** and **Settings** tabs at the top and a theme button beside them. The native chats tree and the separate settings view are gone.

**Chats.** Search by title or project, a clear *This project* / *All projects* switch, and groups by date or by project. Each row shows how full the conversation's context window is, as a small bar and a percent (measured against 1M tokens). Right-click a conversation, or press Shift+F10, for Open, Rename, Archive, Save as Markdown and Delete. The arrow keys, Home, End and Enter work in the list. The dot on each row is that project's window color.

**Settings, one page per feature.** Appearance, Window colors, Sounds, Desktop popup, Conversations, RTL in Claude Code, Open in browser and Troubleshooting. Each feature's on/off switch sits at the top of its page, with its options under it. Lists are dropdowns in the toolkit's own style.

**The conversation viewer reads like a chat.**
- Newest exchange on top. In each exchange, your message sits in a gray bubble on the right and Claude's answer in a bubble in the project's color on the left, each with its avatar: a person for you, Claude's mark for Claude.
- Everything that is not the answer folds into one line between the two, like "12 updates, 31 tool calls · Read, Edit, Bash": Claude's running notes, tool calls, results and thinking. Click it to open them.
- Text attached to your message (a pasted block, a system reminder, an open file) folds into a line inside your bubble; your own words stay.
- Find in the conversation (Ctrl+F or Cmd+F) with a match counter and arrows. A match opens whatever holds it.
- Text direction is Auto by default: every paragraph follows its own language, so Hebrew and English sit right in one message. ב forces right to left and B forces left to right.
- Display can hide Claude's work or its thinking, in every open viewer. More has Rename, Save full conversation, Save visible messages, Archive, Show in list and Delete.

**A theme for everything: Auto, Light or Dark.** The new `benefit.appearance.theme` covers the sidebar, the viewer and the desktop popup. Auto follows the editor, and high contrast in the editor always wins. Dark is "Graphite", a dark gray close to the editor's own, with green only in the accents; Light is cream.

**Sounds are chosen in a list that stays open.** Click a sound to hear it and choose it, then the next one. The list closes when you click outside it. No more Quick Pick at the top of the window.

**New projects get their own color and sound.** The first time a window sees a Claude Code conversation in its folder, the project gets a window color and a "finished" sound no other project uses. "Needs input" stays one shared sound. A color you set or cleared yourself is kept. Switches: `benefit.windowColor.autoAssign` and `benefit.sounds.autoAssign`.

**The popup, restyled.** A small card in the toolkit's theme, framed in the project's color: a tile in that color with a check when Claude finishes or a bell when it needs input, then the name and the status. New: `benefit.popup.stayUntilClicked` keeps it up until you click it or its x.

**The RTL button is the Benefits B.** In the Claude Code chat header, a small switch with B on the left and ב on the right replaces the ⇄ button. The ב is a Hebrew bet drawn in the same double line as the logo. The lit letter is the current direction, and a click anywhere on the switch flips it. The same two letters set the direction in the conversation viewer, and the ב is the RTL page's icon in Settings.

**RTL fonts from a list.** The chat text and code fonts are picked from the fonts on this computer, plus Rubik and Varela Round, which come with the toolkit and are copied next to Claude Code's stylesheet. The Claude Code folder override left the sidebar; it stays in `settings.json`.

**Markdown in md-he, from the file.** A Benefits button on `.md` files, in the editor's title bar and the Explorer's right-click menu, opens the file in md-he. The HTML button carries the same Benefits mark. Switch: `benefit.htmlOpen.mdHe`.

**The Benefits card speaks English.** At the foot of the sidebar: the logo, "Benefits" with the course's slogan, *AI that finally fits · Ben Akiva*, and "This tool is part of Benefits · the course that teaches you to work right with AI".

**38 window colors.** The eight Benefits colors, and ten hues in deep, mid and soft (the old ten are the mid row), plus any hex or a color picker.

**Fixed**
- The text on a window color is whichever of white or dark reads better. Pastels like sky or coral used to get white text at about 2:1, and the popup and the title bar could disagree.
- Window colors off removes the color from the window and keeps it; turning it on brings it back. Clear forgets it, even while off.
- Test sounds plays this project's own sounds, not only the defaults.
- The status bar rename always renames this project's latest conversation, never another project's.
- The RTL status bar item is no longer yellow when on, and turning RTL back on returns to the mode used last instead of Always.
- "Yesterday" in the list was wrong on the day after the clocks changed.
- Palette commands such as Rename or Delete, run with no conversation, ask which one instead of doing nothing.

## 0.7.1 — The popup on Intel Macs, and a name of your own on it

**Fixed: no popup at all on Intel Macs.** The macOS popup script declared a mouse handler with a `bool` return type, which is right on Apple Silicon, but on Intel `BOOL` is a `char`. JavaScript for Automation refused the class before anything showed (`method types do not match the superclass method types`), and because the hooks send the script's output to `/dev/null`, it failed silently. The popup now reads clicks straight off its event queue instead, with no custom class. Two other values that differ between the two kinds of Mac were also changed: a Hebrew name was centered instead of right-aligned on Apple Silicon, and the "any event" mask didn't survive the trip through a JavaScript number on Intel. A failing popup now leaves a `[popup]` line in `~/.benefits-toolkit/state/dispatch.log`, and **Test popup** shows the error instead of nothing.

**Name the popup.** A project's popup used to show its folder name, so `app` or `web-2` was what you got. The Popup card in the Alerts panel now has a *Name on this project's popup* field for the project open in the window. Leave it empty to go back to the folder name. Like a project's own sounds, the name is kept in the extension's storage, not in `.vscode/settings.json`. **Test popup** shows the same name the real popup will.

## 0.7.0 — A popup that takes you back, and a sound per project

**A desktop popup when Claude finishes or needs you (Windows and macOS).** A small card in the project's window color and name slides into the corner of the screen. Click it and that project's VS Code window comes to the front; the x just closes it. It never shows while you're already in that window, so it only interrupts when you're elsewhere. Several projects finishing at once stack up to four cards. Hovering pauses the countdown, and Claude Code's one-minute idle reminder gets no popup, since the "finished" one already said it. Switches: `benefit.popup.enabled`, `benefit.popup.onDone`, `benefit.popup.onWaiting`, plus `benefit.popup.seconds` (default 8). The Alerts panel has a **Test popup** button.

**A different sound for each project.** The Sounds panel is now **Alerts**. Its sound lists switch between *All projects* (the default) and *This project*, so five open windows can sound five different ways. A project's own sounds are kept in the extension's storage, not in `.vscode/settings.json`, which you might commit.

*How it works now.* Claude Code's hooks used to play a fixed sound file. They now run a small dispatcher from `~/.benefits-toolkit/bin`, which reads the hook's working folder, finds the project among the records each open window keeps in `~/.benefits-toolkit/projects` (name, color, own sounds, focused or not), then shows the popup and plays the sound. Settings are mirrored to `~/.benefits-toolkit/config.json`, so changing a sound no longer rewrites `~/.claude/settings.json` at all. Folders with Hebrew names work.

*Upgrading with several windows open.* A window still running an older toolkit keeps putting its old hooks back. Instead of fighting it (which would rewrite `settings.json` every second), the new version leaves those hooks in place but silences them, and asks you once to reload that window. Claude Code reads hooks when a session starts: restart running Claude sessions to get the popup.

## 0.6.1 — Benefits at the top

**The Benefits strip moved to the very top of the sidebar.** It used to sit at the bottom of the Toolkit panel, below everything else; it now has a small view of its own, first in the sidebar, above the chats list. The tagline's long dash became a bold middle dot (·), here, in the viewer, in the README, on the landing page and on md-he.

## 0.6.0 — Copy code, read in md-he, switch anything off

**A Copy button on every code block in the conversation viewer.** Claude Code's own chat has one; our viewer didn't, so copying a snippet meant dragging a selection across a scrolling block. Hover any code block (fenced or indented) and a Copy button appears in its corner; it copies the raw code, exactly as Claude wrote it. Switch: `benefit.chats.codeCopyButtons`.

**"Open in md-he" on every message.** A new button next to Copy opens the message's markdown at [benefits-il.dev/md-he](https://benefits-il.dev/md-he/), the Hebrew-first Markdown reader, for comfortable reading. The message travels compressed in the URL's `#` fragment, so it never reaches a server, and it goes through a tiny local redirect page so long messages don't hit the OS shell's URL length limit. Only the message's text goes over; thinking and tool output stay behind. A message too large even for that is copied to the clipboard and md-he opens ready for Paste. Respects `benefit.htmlOpen.browserPath`. Switch: `benefit.chats.mdHeButton`.

**The Toolkit panel: every feature has an off switch you can see.** A new panel at the bottom of the sidebar lists every feature (and the two viewer buttons) as a switch. A feature that is off now disappears from the UI instead of half-working: the Chats list and the Colors panel hide, and the "Open in External Browser" button leaves `.html` files. Turn it back on from the same panel.

**Part of Benefits.** The conversation viewer and the Toolkit panel carry the Benefits brand bar (the same one as md-he), linking to the course at [benefits-il.dev](https://benefits-il.dev/). The README, the Marketplace description and the landing page say so too.

*Fixed: messages containing `$&` or `$'` rendered wrong in the viewer.* The page was assembled with `String.replace` and a plain replacement string, where `$&` and friends are substitution patterns, so a message mentioning them came out mangled. Every placeholder now uses a function replacer.

## 0.5.1 — Open HTML files in your real browser

**One click from an HTML file to Chrome.** A fifth feature. VS Code's built-in preview opens HTML in the integrated Simple Browser — a cramped iframe when what you usually want is your actual browser with its devtools. Every `.html`/`.htm` file now gets an "Open in External Browser" button in the editor title bar and an entry in the Explorer right-click menu. By default the file opens in the system default browser; set `benefit.htmlOpen.browserPath` to a browser executable (e.g. `chrome.exe`) to force a specific one — the file is handed over as a `file://` URL, so paths with spaces and relative assets (CSS/JS/images next to the file) just work. A wrong `browserPath` produces a clear error naming the setting instead of failing silently. Gated by `benefit.htmlOpen.enabled` like every other feature. Also available as a command: `Benefit: Open in External Browser`.

*(0.5.0 shipped the same feature; 0.5.1 adds this changelog entry.)*

## 0.4.0 — Window colors, clickable chat links, 15 new sounds

**Window Colors — tell five open windows apart.** A fourth feature. The new **Colors** panel in the sidebar shows a grid of ten real color swatches (plus a custom hex field and Clear); one click colors this window's title bar, activity bar and status bar — including while the window is unfocused, which is the whole point of having several open. The foreground is derived automatically from the background's luminance, so every color is readable in light and dark themes. The color is written per-workspace through VS Code's own configuration API (`workbench.colorCustomizations`, Workspace target), so `.vscode/settings.json` keeps its comments and only the nine managed keys are ever touched — Clear removes exactly those and nothing else. Also available as commands: `Benefit: Window Color: Pick` / `Clear`.

**File links in the conversation viewer now open the file.** Clicking a file link did nothing — a webview swallows anchor navigation, and nothing listened. Links are now routed to the extension host, which resolves the path (against the conversation's recorded working directory, then the open workspace folders), opens the file beside the chat, and jumps to the line for `#L42` / `#L42-L51` fragments. A path that can't be resolved is copied to the clipboard with a "Path copied" toast — never a silent dead click. Every link shows its full destination in a hover tooltip, and web links open in the external browser.

*Root cause of the "opens a browser on a filename" bug.* markdown-it's fuzzy linkify treats bare text that looks like a domain as a link — and `.ts` and `.md` are real country TLDs, so plain prose mentioning `extension.ts` became `http://extension.ts` and clicking tried to leave for the web. Fuzzy linkify is now off: only explicit `http(s)://` / `www.` / `mailto:` text auto-links, and file paths are links only when Claude writes an actual markdown link.

**Sound library 17 → 32.** Fifteen new effects (Pixabay + Mixkit — intro chime, marimba, retro-game, sci-fi confirm, whooshes, blips and more), all selectable for either event from the Sounds panel.

## 0.3.1 — Timestamps no longer split against Hebrew titles

**A Hebrew conversation title swallowed its own timestamp.** The tree row renders the label and the description inside one bidi paragraph, so the digits in `12d ago` — European numerals, which take their direction from what surrounds them — resolved into the Hebrew run. The number stuck to the end of the title and the unit drifted to the other side of the row, reading as `…וקטגוריזציה12` on one side and `d ago` on the other. Both runs are now wrapped in `FSI`/`PDI` isolates (U+2068/U+2069) so each resolves on its own regardless of the other's direction, and a `·` separator makes the boundary between title and time explicit.

## 0.3.0 — The waiting sound actually fires + real conversation titles

**No sound when Claude asks / waits.**

*Root cause.* The extension installed a `Notification` hook and assumed that covered "Claude needs you". It does not. In Claude Code 2.1.x the `Notification` hook fires only for idle nudges (the 60-second reminder), remote-agent events, and MCP-elicitation completion — never for an interactive prompt. Interactive permission prompts, plan-mode approval (ExitPlanMode) and AskUserQuestion all dispatch a different hook, `PermissionRequest`; MCP form/URL elicitation dispatches `Elicitation`. So the Stop sound worked and the waiting sound never once played.

*Fix.* The notification sound is now installed on all three events — `Notification`, `PermissionRequest`, `Elicitation` — sharing one command. A sound-only hook is safe in the permission path: it prints nothing, so it returns no decision and the prompt appears exactly as before. The staleness check requires the managed command under all four events, so existing installs (Stop + Notification only) are detected as stale and repaired by the existing hook healer on first activation — no manual reinstall.

Also: if the configured sound file is missing from the bundled pool, the install now falls back to the default sound for that slot instead of failing the whole hook install with ENOENT.

**Real conversation titles.**

*Root cause.* Titles came from a `summary` record, and modern transcripts don't have one — so almost every conversation fell back to its first user message, which is usually boilerplate Claude Code injected: "Caveat: The messages below were generated by the user…" or "Base directory for this skill: …". Claude Code has stored the real title for a while now in `ai-title` records (re-emitted as the conversation grows, so the *last* one is current) and user renames in `custom-title` records — both near the end of the file, outside the 64 KB head chunk the scanner read.

*Fix.* The scanner now also reads a 256 KB tail chunk and takes the last `custom-title`, else the last `ai-title`, else the old `summary`, else the cleaned first-message fallback (which now skips those two boilerplate leads). The tail read also rescues a `cwd` when a large attachment pushed the first `cwd`-bearing record past the head window. Measured over 144 local transcripts: 114 junk titles → 0.

**Rename is now cross-compatible with Claude Code.** Renaming wrote a `{"type":"summary"}` record by rewriting the whole `.jsonl` — invisible to Claude Code's own session list, and a rewrite can clobber lines the CLI appends to a live session. Rename now *appends* a single `custom-title` line (the same thing Claude Code does), so it is safe against a live writer and the new name shows up in Claude Code's session picker too.

**Scope filter ("This project") did nothing.** Four separate bugs:

- Matching a conversation's `cwd` against the workspace used exact equality, so any session started from a subfolder of the open folder (or a workspace inside the session's folder) never matched. Now matches by containment either way, with a separator guard so `…/benefits` doesn't swallow `…/benefits-repos`.
- With no folder open, both scope states returned the full list — the button visibly did nothing. "This project" is now empty there, and the view's welcome text offers **Show All Projects** / **Open Folder**.
- The toggle always wrote to the Global settings target. If the key also had a workspace value, that value kept winning and the toggle stayed inert forever. All four Chats toggles now write to whichever target actually changes the effective value.
- The title-bar button looked identical in both states. It is now two mutually-exclusive buttons whose icon and tooltip show the current scope (`$(filter-filled)` = this project, `$(filter)` = all projects).

**Markdown in the conversation viewer.** Messages were shown as raw text — headings, lists, tables and code fences all appeared as literal markup. They are rendered now (markdown-it with `html:false`, so raw HTML in a message is escaped rather than executed). Tool output and thinking blocks stay verbatim. Copy and "Save as Markdown" still emit the original markdown source, not the flattened text, and code blocks stay left-to-right when the viewer is flipped to RTL.

**Newest message first.** The viewer opened at the oldest message with the newest one collapsed at the bottom of a long scroll. It now lists newest-first with the newest message expanded. Exported markdown stays chronological.

**Date buckets follow local time.** Today/Yesterday grouping in the sidebar compared UTC days, so in UTC+2/+3 everything after ~21:00 landed under "Yesterday".

## 0.2.0 — Sound library + RTL on by default

**Sound library.** The Sounds panel is no longer limited to a Default/Alternative pair. There's now a shared pool of sounds (the 4 originals plus 13 new effects), and each event picks any sound from the full list:

- Two categories — **When Claude finishes** (Stop) and **When Claude asks / needs you** (Notification) — each shows the whole pool with a per-row preview ▶.
- If a sound is already chosen for the *other* category, it's flagged in this one with a small **`!`** badge whose tooltip reads "Already selected for …". Reusing the same sound is still allowed — the badge is just a heads-up.
- New config keys `benefit.sounds.stopSound` / `benefit.sounds.notificationSound` hold a filename from the pool. (They replace the old `stopVariant` / `notificationVariant`; existing installs fall back to the default sounds and can re-pick from the panel.)
- mp3 and wav are both supported — the new effects ship as mp3 (≈10× smaller than wav) and play on both Windows (MediaPlayer) and macOS (`afplay`).

**RTL on by default.** `benefit.rtl.mode` now defaults to `active` instead of `off`, so a fresh install shows the RTL toggle and applies RTL without a trip to Settings. (Existing installs keep whatever value they already saved.)

## 0.1.9 — Sounds panel: previews are actually audible

The real reason the panel's Play / Test produced nothing: previews were spawned with `detached: true`, and a detached child process on Windows is created without the interactive audio session — so PowerShell/MediaPlayer ran (exit 0) but reached no speakers, while the Claude-Code-spawned hook stayed audible. Spawn the preview as a normal background child of the extension host instead (with `windowsHide`), and it plays. (Verified end-to-end: every click was already reaching the extension; only the audio session was missing.)

## 0.1.6 — Sounds panel CSP + view order

- Dropped the panel's strict `script-src 'nonce-…'` CSP (it would block VS Code's injected `acquireVsCodeApi` bootstrap) to match the working chat-viewer webview.
- Order: "Claude Chats" on top, "Sounds" below it.

- **Sounds panel buttons did nothing.** The panel set a strict CSP (`script-src 'nonce-…'`) which blocked VS Code's injected `acquireVsCodeApi` bootstrap, so the whole webview script threw on the first line and no control worked. Dropped the CSP meta to match the working chat-viewer webview — Play / Test / Reinstall / toggles now respond.
- **Order:** "Claude Chats" is back on top, "Sounds" below it.

## 0.1.5 — Sounds control panel + cleaner conversation titles

**Sounds control panel.** A new **Sounds** view in the sidebar (next to Claude Chats) — toggle sounds on/off, switch each event (finish / asks-you) between its Default and Alternative variant, preview each with a Play button, and Test/Reinstall. It's always available (even when sounds are off, so the switch is reachable). Turning sounds off from here now removes the hooks (an explicit "disable" uninstalls; a window reload still leaves them in place).

**Conversation viewer fixes.**
- Fixed the header showing the literal `{{TITLE}}` instead of the conversation name — the placeholder appears twice in the template and only the first was being substituted (`String.replace` replaces one match; now `replaceAll`).
- Removed the confusing `Read Only` badge from the header.

**Cleaner conversation titles.** Almost no conversation has a Claude-generated `summary`, so titles fall back to the first user message — which was often just an `@file` reference, a `/slash-command` wrapper, or an `<ide_opened_file>` tag. Titles are now derived by stripping that injected noise and using the first real human text (or a `/command` label as last resort), across both the sidebar list and the viewer header.

## 0.1.4 — Sound hooks: run via a launcher script (bash ate the $variables)

The 0.1.3 MediaPlayer command worked when tested via cmd, but was still silent in real use. Cause: **Claude Code runs hooks through bash (Git Bash on Windows)**, and the inline `-Command "... $m ... $n ..."` had its `$m`/`$n` expanded away by bash before PowerShell ever saw it — PowerShell then got a mangled script and failed to parse (exit 1, silent). Verified by running the exact hook command through bash.

(The previous SoundPlayer command had no `$`, so bash left it intact — it was silent for the *other* reason, winmm device routing. Two independent bugs stacked.)

**Fix.** The PowerShell — with all its `$variables` — now lives in a `play.ps1` launcher written next to the WAVs. The hook command contains **no `$`**: `powershell -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File "…\play.ps1" "…\stop.wav"`. PowerShell reads the script directly via `-File`, so bash never touches the variables. `install()` writes the launcher; `ensureInstalled()` re-creates it if missing; uninstall removes it. The in-extension preview still plays inline (it spawns PowerShell directly, with no shell in between).

## 0.1.3 — Sound hooks: play via MediaPlayer (SoundPlayer was silent)

Fixes "the command runs but I hear nothing" on a machine whose speakers and other VS Code sounds work fine.

**Root cause.** The hook played WAVs with `System.Media.SoundPlayer.PlaySync()`, which goes through the legacy winmm/waveOut mapper. On some machines that mapper targets a different "preferred" device than the modern WASAPI default that VS Code and every other app use — so `PlaySync()` returns success (exit 0) while reaching no audible output. Confirmed on a real machine: SoundPlayer = silent, WPF `MediaPlayer` (Media Foundation, follows the true default render device) = audible, same file, same process.

**Fix.** Both the hook command and the in-extension preview now play through `System.Windows.Media.MediaPlayer`. The hidden PowerShell process polls `NaturalDuration` so it lives exactly as long as the clip then exits (Play() is async). `ensureInstalled` already treats the old SoundPlayer command as stale, so the healer rewrites existing installs to the new command automatically.

## 0.1.2 — Sound hooks: continuous self-heal (stop getting clobbered)

Fixes the recurring "the finish sound stopped working again" on machines where it kept coming back.

**Root cause.** The Stop/Notification hooks live in `~/.claude/settings.json` — a file Claude Code *also* owns. Every time you approve a new permission, Claude Code rewrites the whole file from its in-memory snapshot, which silently drops the hooks this extension added out-of-band. On a machine whose permission allowlist grows constantly (hundreds of entries), the hooks get clobbered over and over; on a machine with a stable allowlist the file is never rewritten, so the same hooks survive forever — which is why "it never breaks on my other computer."

The 0.1.0/0.1.1 self-heal only ran **on activation**, so once the hooks were clobbered mid-session they stayed gone until the window reloaded.

**Fix.** New `HookHealer` watches `~/.claude/settings.json` and re-applies the managed hooks (idempotently, debounced ~0.8s) within a second of *any* external change. `ensureInstalled` only writes when something is actually missing or stale, so re-applying after our own write is a read-only no-op and never loops. Explicit **Uninstall** pauses the healer so it doesn't fight you; **Install** resumes it.

## 0.1.1 — Sound hooks: drop the broken bus, fire PowerShell directly

- Removed the experimental hidden-webview audio bus (a node launcher wrote events to a `.event` file, the extension watched it, and an `<audio>` element in a hidden webview was supposed to play them — the playback layer was silent).
- The Stop/Notification hook now fires `powershell -NoProfile -WindowStyle Hidden -Command "(New-Object Media.SoundPlayer '<wav>').PlaySync()"` directly from Claude Code's hook runner. Same approach as the standalone `claude-sound-hooks` reference installer, verified to reach the speakers on Windows.
- `ensureInstalled` reconciles the old `node play.js` command shape as stale and rewrites it to the new powershell form on activation; `cleanupLegacyArtifacts` removes the orphaned `play.js`, `.event`, and per-slot `.log` files.
- Removed the `benefit.audioView` sidebar view, `audio-view-provider.ts`, and `sound-event-bus.ts` — all unused now.

## 0.1.0 — Bug-fix pass: all three features made reliable

Fixes the three reported problems and the recurring "it worked, then it didn't" pattern. The root cause across RTL and Sounds was the same: the toolkit patches *external state* (Claude Code's webview files / the global `settings.json`) that gets reset, with no self-healing.

**RTL — now actually renders**
- The patch is **no longer stripped on every window reload/shutdown**. It was being removed on deactivate and re-applied on the next startup, so Claude Code's webview always loaded the *unpatched* CSS first — RTL never showed without a manual reload. The patch now persists across restarts and is only removed when you actually turn the feature off (`Feature.deactivate` now receives a `"disable"` vs `"shutdown"` reason).
- The **JS shim is injected in every mode**, including `always` (it was previously stripped in `always`, leaving no fallback if the CSS scope transform was imperfect). The fragile `always`-mode regex rewrite of the stylesheet is gone; one scoped stylesheet plus the shim's `MutationObserver` drives it.
- After a patch is *freshly* written, a one-time **"Reload Window"** prompt appears so the open chat picks up the change.

**Sounds — self-healing + audible**
- Hooks are now **auto-reconciled on activation**: if they're missing or stale (e.g. an older `.ps1`-based install, or wiped by a Claude Code update / settings reset) they're transparently re-installed. No more manually re-running the install command.
- Standardized on the inline, reliable `Media.SoundPlayer … PlaySync()` command and **removed orphan `play-*.ps1` / log artifacts** left by the previous detached-player approach (which started but wasn't reliably audible).

**Chats — scoped to the current window**
- The sidebar now lists **only the conversations for the folder open in this window** (matched by each conversation's recorded `cwd`, falling back to the encoded project-folder name). New `benefit.chats.scope` setting (`currentWorkspace` default / `all`) and a **Toggle Scope** title-bar button + "Show All Projects" welcome link. Re-scopes automatically when you switch folders.

## 0.0.5 — Toggling RTL no longer reshuffles chat-header buttons

- Added an LTR override for the chat header (`[class*="header_"][class*="aqhumA"]`) so its flex children (timeline buttons, dot indicators) keep their order when RTL is enabled. Without this override, the header inherited `direction: rtl` from its parent `root_` and visually reversed the icon row.
- Added LTR overrides for sessionsButtonText, timeline dots (success/failure/progress/warning), inputContainer/inputWrapper, selectionAttachment, attachmentInfo/Text, secondaryLine, authUrl, and thinking-block containers (thinking_, thinkingContent_, thinkingContainer_, thinkingHeader_, spinnerRow_, timelineMessage:has(thinking_)) — matching the full LTR exclusion list needed for stable chat UX.

## 0.0.4 — RTL button now lives inside the chat layout

- The toggle button is injected into Claude Code's chat header (`[class*="header_"]`) when one is present. When Claude Code doesn't render a header (active session on startup), the button falls back to a slim wrapper that sits **above** the input box — never floating over existing controls.

## 0.0.3 — RTL toggle is now a floating button

- Replaced the DOM-injected header button (which depended on Claude Code class names that changed between versions) with a fixed-position floating button anchored to `document.body`. Survives Claude Code refactors and always renders in the top corner of the chat panel.

## 0.0.2 — Conversation viewer enhancements

The conversation viewer (the panel that opens when you click a conversation in the sidebar) now ships with the full feature set I had been maintaining as a private patch:

- **Accordion messages** — every message collapses into a single-line preview bar; the bottom-most message is the only one expanded on open.
- **Per-message Copy buttons** — top-right of the collapsed bar and bottom of the expanded card. Flashes a check icon on success.
- **Header Collapse All / Expand All toggle** — single icon button that flips state based on whether anything is expanded.
- **Floating Scroll-to-Bottom button** — circular Anthropic-peach `#CC785C` button at the bottom-right; appears only when not near the bottom.
- **Context-window indicator** — `N / window (X.X%)` with tiered color (green / yellow / orange / red), a 200K marker on 1M windows, and a clearly visible gray empty track in every theme. Reads the real `usage` snapshot from the last assistant message; falls back to `chars/4` with a ⚠ flag when no `usage` exists.
- **Tabler-icon face-lift** — header buttons (settings gear, RTL toggle, collapse chevrons, download) are icon-only with proper hover tooltips. Header gets `backdrop-filter: blur(10px)`. Message cards have generous radii and a soft shadow. Role labels become pill chips.
- **Claude · Model chip** — assistant messages show the model parsed from `message.model` (e.g. `Claude · Opus 4.7`) in Anthropic peach. Accent border matches.
- **Thinking-block rendering** — `message.content` is walked into typed blocks (`text` / `thinking` / `tool`). Thinking blocks render in a dashed-border card with a brain-icon chip; the `Hide thinking blocks` setting hides both the block and any message that's thinking-only.
- **Settings dropdown (gear)** — four checkboxes: Hide empty / Hide tool-only / Hide short narration (<200 chars assistant text-only) / Hide thinking. Persisted in `localStorage`.
- **Viewer RTL toggle** — separate per-viewer toggle (not the Claude-Code-wide RTL). Uses logical CSS properties so the scroll button, accent border, and collapsed-bar copy icon all mirror correctly.
- **Filter-aware Markdown export** — `Save as Markdown` builds the markdown client-side from currently-visible elements. What you see is what you save.
- **Book icons** — `🕮` (Unicode BOOK, non-emoji) in the tab title and a Tabler `book` SVG in the in-viewer header.

## 0.0.1 — Initial release

First combined release of three features under one extension.

**RTL**
- Three modes: `active` (toggle button in chat header), `always`, `auto` (per-message direction detection).
- Patches Claude Code's `webview/index.css` and `webview/index.js` with sentinel-bracketed blocks so removal is clean.
- Status bar indicator shows the current mode.
- Optional custom text and code fonts.

**Sounds**
- Two variant sets bundled per slot (Stop / Notification); pick a variant via setting or via `Benefit: Choose Sound Variants` Quick Pick (with audio preview).
- Installs Claude Code hooks into `~/.claude/settings.json`, tagged so uninstall is surgical.
- Cross-platform playback: Windows (PowerShell SoundPlayer), macOS (afplay), Linux (paplay/aplay).

**Chats**
- Activity bar sidebar listing all conversations under `~/.claude/projects/`.
- Rename, archive (`_archive` folder), restore, delete, search, export to Markdown, view in a custom webview.
- Group by date / project / flat; sort newest or oldest; toggle archived visibility.
- Live refresh via file watcher.
- Status bar quick action to rename the most recent conversation.

**Inspired by** community extensions credited in the README; no code from those extensions is bundled here.
