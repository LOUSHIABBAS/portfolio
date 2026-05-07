# Portfolio

A multi-page personal portfolio for Ali Abbas, built with plain HTML, CSS, and JavaScript.
It is ready for **GitHub Pages** with zero build steps.

## Structure

```
portfolio/
├── index.html      ← Home page
├── about.html      ← About, skills, education, certifications
├── experience.html ← Work experience and role impact
├── projects.html   ← Project showcase + case studies + metrics
├── contact.html    ← Contact links, Gmail compose, and Formspree form
├── 404.html        ← Not found page for GitHub Pages
├── styles.css      ← Shared styles (dark green responsive theme)
├── script.js       ← Navbar behavior, page transitions, footer year
├── robots.txt      ← Crawl configuration
├── sitemap.xml     ← Search engine page map
└── assets/
    ├── resume.pdf         ← Resume used by "View Resume" button
    ├── ali-profile.png    ← Profile image
    ├── yumie-logo.png     ← Yumie project logo
    ├── axiom-logo.png     ← Axiom project logo
    ├── cert-*.png         ← Certification images
    └── README.txt         ← Optional asset guidance
```

## Getting Started

1. Clone the repository.
2. Open `index.html` in a browser for local preview.
3. Replace text content, links, and metrics as needed across the HTML pages.
4. Update theme values in `styles.css` under `:root`.
5. Commit and push your branch.
6. Merge to `main` and enable **GitHub Pages**:
   - GitHub repo `Settings` -> `Pages`
   - `Source`: `Deploy from a branch`
   - `Branch`: `main` and `/ (root)`

## Notes

- Contact includes a Gmail compose link and a Formspree form submit flow.
- Resume link points to `assets/resume.pdf`.
- Certification cards and project logos are image-based and can be swapped from `assets/`.
- Images are optimized for static delivery and non-critical images use lazy loading.
- All paths are relative, so this works with standard GitHub Pages branch deploy.
