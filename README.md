COLLEGEFINDER — MAHARASHTRA FE CUTOFF MATCHER

HOW TO OPEN
1. Extract the ZIP file.
2. Open the CollegeFinder_Maharashtra_Top50 folder.
3. Double-click index.html to open it in Chrome or Edge.
4. Keep cutoff-data.js in the same folder as index.html and script.js. Do not rename it.
5. Internet access is not required for the cutoff dataset; the official portal links need internet.

WHAT THIS VERSION DOES
- Includes a searchable dataset extracted from the supplied 2026ENGG_CAP1_MH_CutOff_V1.pdf.
- Parsed 1,580 PDF pages, 380 institute codes with cutoff rows, 2,303 course/branch entries, and 36,005 cutoff values.
- Filters by MHT-CET percentile, category, branch, and optional city.
- Compares Open seats plus the selected category's published seat-category cutoff where applicable.
- Shows up to 10, 20, 50, 100, or all matching course records.
- Shows the matched seat category, cutoff percentile, CAP-I PDF page, and a rough Safer/Target/Reach historical comparison label.
- Keeps the curated Top 10/20/50 browsing section separate from the cutoff-based Find Colleges results.

IMPORTANT SCORE RULE
The uploaded PDF is for First Year Engineering (FE) CAP Round I for admission year 2026-27. Its cutoff tables show a merit number followed by a percentile in parentheses. Enter the MHT-CET percentile from the scorecard in FE mode, NOT the Class 12/HSC percentage. For example, an input of 80 is interpreted as 80 MHT-CET percentile; an input of 8 is interpreted as 8 MHT-CET percentile, so their result lists will differ.

CATEGORY MATCHING
- Open: GOPEN seat cutoffs.
- OBC: GOPEN + GOBC.
- SC: GOPEN + GSC.
- ST: GOPEN + GST.
- VJ/DT-A: GOPEN + GVJ.
- NT-B: GOPEN + GNT1.
- NT-C: GOPEN + GNT2.
- NT-D: GOPEN + GNT3.
- SEBC: GOPEN + GSEBC.
- EWS: GOPEN + EWS.

The website ignores ladies (L), disability (PWD), defence (DEF), TFWS and orphan seats because the form does not collect the extra eligibility details for those seat types. Home University / Other-than-Home-University / State-level cutoffs are compared across published groups because the form does not ask for the candidate's Home University. This may make a result more optimistic than the candidate's applicable seat group.

RECOMMENDATION RULE
The site shows courses with a matching category cutoff no more than 5 percentile points above the entered score. It sorts matches by closeness to the score by default. Safer/Target/Reach are rough comparisons against the supplied CAP-I cutoff, not probabilities and not guarantees of admission. Later CAP rounds, seat type, eligibility, choice filling, and yearly changes may alter the result.

LIMITATIONS
- The supplied PDF is 2026-27 CAP Round I, not the 2025-26 previous-year PDF. For a true year-on-year comparison, add the official 2025-26 cutoff PDF as a separate dataset.
- This file is FE-only. Selecting DSE will explain that a separate DSE cutoff PDF is required; FE cutoffs are never used to predict DSE.
- Fees, placement statistics, branch intake and hostel details are not contained in this cutoff PDF and are not inferred by the website.
- The PDF may not contain a cutoff row for every institute/branch. This searchable cutoff dataset includes courses with extracted cutoff records.
- City labels are best-effort matches from college names; some records have no city label, so a city filter may exclude those unknown locations.

DATA FILES
- index.html: website structure
- style.css: styling
- script.js: filters, category mapping and recommendation logic
- cutoff-data.js: browser-loaded cutoff data (required to run Find Colleges)
- cutoff-data.json: readable copy of the extracted dataset for review or future processing

OFFICIAL PORTAL
https://fe2026.mahacet.org/StaticPages/frmNews
Institute directory: https://fe2026.mahacet.org/StaticPages/frmInstituteList?did=1884


DSE SUPPORT ADDED (2026-27 CAP Round I)
- DSE cutoff data is extracted from the separately supplied cc.pdf (Direct Second Year Engineering/Technology).
- Choose Direct Second Year (DSE) to compare against DSE merit scores shown in parentheses in that PDF. Do not enter FE MHT-CET percentile in DSE mode.
- FE mode continues to use MHT-CET merit percentiles from 2026ENGG_CAP1_MH_CutOff_V1.pdf.
- DSE dataset contains 2,077 course entries from 368 institute codes and 16,937 extracted cutoff rows. Automated PDF text extraction can miss or misalign unusual table layouts; verify the official PDF and eligibility details before making admission decisions.
- Fees and placements are not included because the cutoff PDFs do not provide them.


MULTI-SCREEN NAVIGATION UPDATE
- The website now behaves like a multi-screen website with four main screens:
  Home, Find College, Favourites, and About.
- Use the top navigation to switch screens. The URL hash updates, so a screen can be bookmarked.
- Home contains Top Colleges, Popular Branches, Featured Colleges, and How It Works.
- Find College contains the FE/DSE search form and its recommendation results.
- Favourites shows colleges saved from cards; saved items remain in this browser using localStorage.
- About contains project information and the source-data disclaimer.
- All pages are still frontend-only HTML/CSS/JavaScript. No backend or account system is required.


PROFESSIONAL RICH UI UPDATE
- Updated visual theme: premium navy, warm ivory, white, and muted gold.
- Refined typography with Playfair Display headings and DM Sans body text.
- Updated cards, forms, navigation, buttons, tables, hero section, and footer.
- Preserved existing HTML element IDs, JavaScript behaviour, and the supplied FE/DSE cutoff datasets.
- FE metric: MHT-CET merit percentile (not Class 12 percentage).
- DSE metric: DSE merit score shown in parentheses; preceding number is State General Merit No.
- External Google Fonts need an internet connection; system font fallbacks are included.


LIGHT EFFECTS + HOME PAGE REDESIGN
- Redesigned the home hero with a clear headline, improved quick search, and responsive layout.
- Added a custom illustrated college spotlight card without claiming it is an actual campus photograph.
- Added subtle ambient glow, gold highlights, floating info cards, and restrained motion.
- Includes reduced-motion support for accessibility.
- Existing search IDs and FE/DSE data files are preserved.
