# Rules For This Site (Atif)

## How We Work
1. Never change the live site without my go-ahead; show me first. Exceptions: Tara and Red Flag Detector changes can go live
2. App logic (scoring engines, rules, word lists, formulas) goes live only as a scrambled build. Readable source stays in the private repo
3. Never paste secrets into chat. The Folio Forge client secret lives only in Cloudflare
4. Explain in plain, simple language. Challenge my plans, don't change your answer just because I push back, and give a clear verdict
5. Every change is done and checked in all 4 versions: light and dark, each on phone (iPhone 13 and a small phone) and laptop. Before saying done, compare before and after screenshots and element positions. Nothing may move or change colour unless I asked for it

## How It Looks
6. Fonts: Ubuntu and Ubuntu Mono. Noto Sans Devanagari only as a Hindi fallback. Folio Forge outputs use the fonts the user picks
7. Words: first person, no full stop at the end of one-liners, no "·" separators, correct English. Capitalise Every Word in headings, buttons, labels, tags and type names
8. Spacing (the homepage is the reference): about 18px between items in a section; two lines above and below every divider; a box title sits midway between the box top and its line, with the same gap below the line; content never touches a box edge; one-line banners are as wide as the boxes around them; card titles bold, 20 to 22px; numbers in cards no bigger than 28px (laptop) and 22px (phone); long lines fit on one phone line where possible; pills packed into the fewest rows; no word repeated in a label and its title
9. Colours: each page lists all its colours once, as named colours at the top of its styles: one list for dark, one for light. Red is #FC0303 in both modes. Text by role: headings white (dark) / black (light); paragraphs 85% white (dark) / #332950 (light)
10. Light mode is the default on a first visit; a dark choice lasts only while that tab stays open
11. Pills: only option groups (filters, tabs, choices) get the sliding pill, never action buttons. 28px tall, the word plus at most 10px each side, centred on the text, never past the group edge; Pearl-drop white glass with near-black text, both modes
12. Homepage: category tags look exactly like Coming Soon; the Live tag is green dewdrop glass with black text and a green dot; the top menu uses the same slim pill

## How The Code Is Organised
13. Each shared file has one job. assets/app.css: base look and the colour list for Pocket Apps pages. assets/app.js: small helpers. assets/theme.js: the light/dark switch and the pills. A look shared by many pages is changed in its shared file; a look for one page is changed in that page only
14. Clean-up in progress: theme.js still has an old formula that makes light mode for pages not yet converted. A converted page has data-own-light on its html tag and writes its own light colours. When every page is converted, the formula is deleted
15. Speed: full page scans only when new elements appear; code never reacts to class changes it makes itself; cache anything that does not change between animation frames
16. After changing a shared file, bump its ?v= number in every page (this repo and the private site-src)
