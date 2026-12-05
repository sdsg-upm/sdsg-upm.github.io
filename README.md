# Statistical Data Science Group — website

Static academic research-group website for Universiti Putra Malaysia. No Jekyll theme, package manager, build command, database or external JavaScript is required. All internal asset paths are relative, so it works at a GitHub Pages project URL or at an organisation's root URL.

## Publish on GitHub Pages

1. Extract the downloaded ZIP. On GitHub, create a new public repository named `sdsg` (or `statistical-data-science-group`) in your account. Do not modify your existing `hakiimj.github.io` repository.
2. Upload the **contents** of this folder, not the parent folder. Ensure `index.html`, `assets/`, `README.md` and `.nojekyll` are at the repository root. If the browser hides `.nojekyll`, create an empty file with that name via Add file → Create new file.
3. Commit to `main`. Open Settings → Pages. Under Build and deployment, choose Deploy from a branch, `main`, `/(root)`, then Save.
4. Check the Pages deployment status. The URL for `sdsg` under `HakiimJ` will be `https://hakiimj.github.io/sdsg/`. The existing personal site is unaffected.
5. Optional: create a dedicated GitHub organisation (if the name is available) such as `sdsg-upm`, then create a public repository called `sdsg-upm.github.io` under it. The URL would be `https://sdsg-upm.github.io/`. Add the other core members as organisation members/repository collaborators. This is preferable for shared long-term ownership; verify university naming/branding requirements.

Official instructions: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site and https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Local preview

Open `index.html` in your browser, or run `python3 -m http.server 8000` in this directory and visit `http://localhost:8000`. No internet connection is needed for the page layout or publication filters; external article links require internet access.

## Editing

- `index.html`: text, member profiles, publication list, grants, student roster, navigation.
- `assets/style.css`: responsive academic layout and typography.
- `assets/site.js`: optional member/year publication filter. All articles remain visible if JavaScript is disabled.
- `assets/favicon.svg`: neutral histogram favicon.
- `.nojekyll`: disables Jekyll processing on branch-based Pages deployments.

For a new publication, duplicate a `<article class="publication">` block in `index.html`, update `data-member` (`hakiim`, `aslam`, `farid`, or space-separated names for joint work), `data-year`, title, authors, journal, topic and DOI link. Add a new year to the year filter if needed. Use publisher records for bibliographic details; avoid assigning work by a single member to the whole group.

## Branding, data and editorial checks

- The typography and restrained navy/white styling follow the supplied existing group webpage, but the page is independent of AcademicPages. The supplied page references logos that are not included in the uploads. The new site uses an editorial text mark instead, so it has no dependency on the existing personal repository. The original logos were confirmed at `https://hakiimj.github.io/images/sdsg/upm-logo.webp` and `https://hakiimj.github.io/images/sdsg/group-logo.webp`. Download these original files yourself, if permitted, to `assets/` and replace the header mark with the group image; never replace with a recreated university crest. Suggested HTML: `<img class="group-logo" src="assets/group-logo.webp" alt="Statistical Data Science Group">`. Suggested CSS: `.group-logo{width:min(320px,65vw);height:auto;display:block}`. Confirm UPM branding approval before adding institutional logos.
- All three members are presented equally as core members; no group leadership role or formal administrative structure has been assumed. The spelling Farid Zamani Che Rose follows the CV and publisher records. The site uses text-only profiles rather than mixing CV photographs with an informal photograph from the personal website. Add approved, consistent headshots if desired.
- No CV PDFs, personal identification numbers, residential addresses, dates of birth or private telephone numbers are included. Confirm consent to publish professional profiles and the student roster, and confirm all student statuses before launch. Only a subset of students was provided; no students were invented for the other members.
- The CVs both attribute the income distribution FRGS project to different members. The public UPM grant listing identifies Muhammad Aslam Mohd Safari as project leader (https://inspem.upm.edu.my/upload/dokumen/20240909082501Grant_Scheme_FRGS.pdf). Listed once under Aslam pending internal confirmation; not duplicated or summed. Farid's PhD dates are internally inconsistent in the CV, so only qualification and institution are presented, without year. Hakiim's degree institutions and research fields follow the supplied CV, without adding other potentially inconsistent historical details.
- The article list is selected, not exhaustive. The 2021 JICT issue year is used instead of the CV's 2020 online-publication year. The SOIC histogram paper has a 2026 publication date and a 2027 issue; both are explicitly shown. The Sains Malaysiana joint paper uses five authors per the journal rather than the incomplete author list in one CV. The poverty article title and Hakiim's authorship were found in the journal search result; the full landing page was inaccessible, so other metadata is retained from the supplied CV. Review before launch. Abbreviated author lists are deliberate for readability.
- The conceptual graphic is original SVG artwork, not measured results. There are no fabricated metrics, publication counts beyond the selected list, grant totals, or guaranteed funded vacancies.

## Publication verification sources (December 2026)

- Hakiim: https://iapress.org/index.php/soic/article/view/4242 ; https://iapress.org/index.php/soic/article/view/3951 ; https://ijournalse.org/index.php/ESJ/article/view/4235 ; https://doi.org/10.32890/jict.20.1.2021.6358
- Aslam: https://link.springer.com/article/10.1007/s00477-026-03248-5 ; https://link.springer.com/article/10.1007/s10651-025-00691-5 ; https://www.nature.com/articles/s41598-025-96043-1
- Farid: https://www.nature.com/articles/s41598-025-08033-y ; https://www.inderscience.com/info/e_inarticle.php?artid=135656 ; https://ijeecs.iaescore.com/index.php/IJEECS/article/view/23601
- Joint: https://doi.org/10.32890/jict2026.25.1.2 ; https://www.ukm.my/jsm/english_journals/vol54num6_2025/vol54num6_2025pg%2016.html
