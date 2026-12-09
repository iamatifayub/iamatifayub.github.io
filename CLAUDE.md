# Standing Rules For This Site

- All app logic (scoring engines, rules, word lists, formulas) goes live only as a scrambled build. Readable source is kept privately and never pushed here
- Do not change the website unless I say go ahead. Show me options first. Tara changes go live without asking. Red Flag Detector pushes are allowed
- Fonts: Ubuntu and Ubuntu Mono everywhere. Noto Sans Devanagari only as a Hindi fallback. Folio Forge outputs use the fonts the user picks
- Copy: first person, no full stop at the end of one-liners, no "·" separators
- Capitalise every word in headings, buttons, labels, tags and type names, like "Future Faker", "Victim Player", "Find The Moments", "Paisa Aur Dhan"
- Never paste secrets into chat. The Folio Forge client secret goes only into Cloudflare
- Explain things in plain, simple language. Challenge my plans, don't change your answer just because I push back, and give a clear verdict
- Every change must be done on both the laptop website and the mobile view, and checked on both. UI must look exactly the same on both; only layout may adapt on mobile

# Design Rules Atif Has Approved (Homepage Is The Reference)
- One line (about 18px) between items inside a section; two lines above and below every divider line, measured on the visible letters
- A box title sits in the middle: equal space from the box top to the title and from the title to its line, and the same space from the line to the content
- Content never touches a box edge; equal inner space left and right, and top and bottom
- Text inside a box is centred top to bottom when boxes in a row have different heights
- One-line banners (like Let's Build For India) are as wide as the boxes around them, with their content centred
- Card titles bold, about 20 to 22px; numbers inside cards no bigger than the top stat tiles (about 28px laptop, 22px phone)
- Pills packed into the fewest rows; no redundant tags or labels (no word repeated in label and title)
- Long lines must fit on one line on a phone where possible (shorten words or size slightly down), never break awkwardly
- Correct English only, Capitalise Every Word in labels; when Atif repeats an instruction it means once
- Check every change on laptop, iPhone 13 and a small phone, dark and light, after the page has settled, before saying done

# Theme And Pill Rules (All Apps, Built Into assets/theme.js)
- One shared file, assets/theme.js, controls light/dark, pills, text colour and capitals for the homepage and every app. Change rules there, not in each app
- Pills: only option groups (filters, tabs, choices) get the sliding pill. Action buttons (like Ask A Question) never do
- Pill size everywhere, both modes: 28px tall, the word plus at most 10px on each side, centred exactly on the text, never past the group edge. Two-line options get a taller pill
- Pill look, both modes: Pearl drop white glass (crisp white rim, thin inner edge, top-left shine, bottom glow) with near-black text
- Light mode is the default when anyone opens the site; dark lasts only while that tab stays open
- Homepage project tags: category tags (Astrology, Money, Love...) look exactly like Coming Soon. "Live" tag (was Live Now) is light green dewdrop glass with black text and a green dot, same in both modes
- Homepage top menu uses the same slim pill (28px) drawn inside its link, so menu spacing never moves
- Dark mode text: white for main text, 85% white for small helper text, headings bold. Brand colours stay (Red Flag red, Tara gold, Compoundly green)
- Light mode is built by the light engine in assets/theme.js: every colour gets the value the old invert flip showed, with no page filter, so exact colours (like red #FC0303) never distort. Write pages once, dark. Add class th-keep to anything that must keep its true colour in light mode. Dark-mode-only rules: html:not(.th-inv):not([data-theme=light])
- Red is #FC0303 everywhere
- After any theme change: bump theme.js?v= in every page (public repo and private site-src) and check light and dark, phone and desktop

# Speed Rules
- Never scan the whole page on every small change (typing text, animations). Full scans only when new elements appear
- Never let code react to class changes it makes itself (that creates a loop that runs every frame)
- Cache anything that does not change between animation frames (gradients, sizes)
- Before and after any clean-up: compare element positions and screenshots of every live page, light and dark, phone and desktop. Nothing may move

# Default For Every Change (Atif's Standing Rule)
- Every change is done and checked in all 4 versions without being asked: light mode and dark mode, each on phone and on laptop
- Every change keeps the whole design consistent: font colours, line spacing, vertical gaps, horizontal indentation, alignment, box sizes, pill sizes
- Text colours by role on every live page: headings white (dark) / black (light); paragraphs and intro lines 85% white (dark) / #332950 (light). Brand colours (red #FC0303, Tara gold, Compoundly green) stay as they are
- Before saying done: compare before/after screenshots and element positions on every affected page in all 4 versions
