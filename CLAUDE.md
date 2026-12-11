# Rules For This Site (Atif)

## How We Work
1. Never change the live site without my go-ahead; show me first. Exceptions: Tara and Red Flag Detector changes can go live
2. App logic (scoring engines, rules, word lists, formulas) goes live only as a scrambled build. Readable source stays in the private repo
3. Never paste secrets into chat. The Folio Forge client secret lives only in Cloudflare
4. Explain in plain, simple language. Challenge my plans, don't change your answer just because I push back, and give a clear verdict
5. Every change is done and checked in all 4 versions: light and dark, each on phone (iPhone 13 and a small phone) and laptop. Before saying done, compare before and after screenshots and element positions. Nothing may move or change colour unless I asked for it

## How I Want You To Think
26. My examples are only examples, never a spec. Work as a design consultant, content consultant and website designer at once: research properly (any kind of product, not just similar apps), make your own calls, and do not agree with me just to please me
27. Redesign means rethinking what each screen should contain and why, not just colours or headlines. Each app is designed on its own, never as a copy of another app's layout

## How It Looks
6. Fonts: Ubuntu and Ubuntu Mono. Noto Sans Devanagari only as a Hindi fallback. Folio Forge outputs use the fonts the user picks
7. Words: first person, no full stop at the end of one-liners, no "·" separators, correct English. Capitalise Every Word in headings, buttons, labels, tags and type names
8. Spacing (the homepage is the reference): about 18px between items in a section; two lines above and below every divider; a box title sits midway between the box top and its line, with the same gap below the line; content never touches a box edge; one-line banners are as wide as the boxes around them; card titles bold, 20 to 22px; numbers in cards no bigger than 28px (laptop) and 22px (phone); long lines fit on one phone line where possible; pills packed into the fewest rows; no word repeated in a label and its title
9. Colours: red is #FC0303 in both modes. Text by role: headings white (dark) / black (light); paragraphs 85% white (dark) / #332950 (light)
10. Light mode is the default on a first visit; a dark choice lasts only while that tab stays open
11. Pills: only option groups (filters, tabs, choices) get the sliding pill, never action buttons. 28px tall, the word plus at most 10px each side, centred on the text, never past the group edge; Pearl-drop white glass with near-black text, both modes
12. Homepage: category tags look exactly like Coming Soon; the Live tag is green dewdrop glass with black text and a green dot; the top menu uses the same slim pill

## Quran And Hadith Text (Ask Noor)
28. English translations of the Quran and Hadith are written in all small letters, except Allah (always capital A) and Muhammad (always capital M). Mandatory
29. Surahs are chapters of the Quran, never "books". Only hadith collections (Bukhari, Muslim and so on) are books
30. Every app name is the same size as the Red Flag Detector app name, and bold
31. Phone and laptop are planned separately for each app: what suits a phone (like a bottom bar) may not suit a laptop. Each app keeps its own design

## My Design Taste (Atif, learned Dec 2026)
32. I like bold, visual, Gen Z designs with one strong signature element (a dial, a bento, a policy card), never pages that turn into lists or "Excel sheets" halfway down. Every section below the hero must stay as visual as the hero
33. Designs I already chose stay exactly as chosen (Tara dial, Food dial, Bima's half-circle score gauge). Any new design Claude picks itself (Folio Forge, Compoundly and later) must not use circles
34. Every label, button, tab and name is Title Case; every sentence starts with a capital letter; headings and app names are bold
35. Food apps never show non-veg food. Real imagery (veg food photos, 3D illustrations) beats drawn shapes
36. Use real brand logos for third-party products (bots, apps) instead of letters

## How The Code Is Organised
13. Colours: every page lists its colours once for dark (:root) and once for light (html[data-theme=light]), as named colours at the top of its styles. Pocket Apps pages share the list in assets/app.css. Nothing works out a light colour by itself: to change a colour, change it in the list
14. Colours set by code (charts, bars, swatches) use a named colour with the dark value as fallback, like var(--line1,#3ee6b0); the light value goes in the page's light list
15. Each shared file has one job. assets/app.css: base look and colour list for Pocket Apps pages. assets/app.js: small helpers. assets/theme.js: the light/dark switch, the pills, text roles, capitals and the faint box tint. A look for one page is changed in that page only
16. Red Flag Detector and the apps list were designed light-first (data-native-light); their light look of the shared parts (option groups, tint, text, ticks) is written in their own styles. The homepage writes its own text colours (data-own-text), so the text-role code skips it
17. Speed: full page scans only when new elements appear; code never reacts to class changes it makes itself; cache anything that does not change between animation frames
18. After changing a shared file, bump its ?v= number in every page (this repo and the private site-src)

## Hygiene Checks
When I say "hygiene checks", run all of these on the app (or page) I name, in light and dark mode, on small phones (320, 360), iPhone (390), big phones (430) and laptop (1366, 1440). Check every screen: start, results, every tab and sub-tab, every detail page, with AI on and off. Fix everything found, then report
19. Vertical spacing: the gap between any two neighbouring elements is even and consistent; nothing touches; the same kind of gap is the same size everywhere
20. Box spacing: in every box (and box inside a box), the space above the first content equals the space below the last content, and left equals right. Content never touches a box edge
21. Alignment and indentation: elements stacked in the same column share the same left edge; logos, icons and text sit centred on the same line; no unnecessary centre alignment (centre only short headings, numbers and buttons, never paragraphs or lists)
22. Fitting: titles fit in 1 to 2 lines, labels, pills and buttons in 1 line; no text breaks into 3 or 4 rows when it could fit; nothing overflows, gets cut off or scrolls sideways; nothing breaks on any phone size or laptop
23. Fonts: Ubuntu and Ubuntu Mono only, used as intended; app names are bold; same role, same size and weight everywhere
24. Colours: same role, same colour in both modes; red is #FC0303; text readable on its background in light and dark
25. Consistency: same kind of card, chip, bubble or tile looks the same everywhere (for example both sides of a chat are in bubbles)
