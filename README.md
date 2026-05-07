# Portfolio

A personal portfolio site built with plain HTML, CSS, and JavaScript —
ready to be hosted on **GitHub Pages** with zero build steps.

## Structure

```
portfolio/
├── index.html      ← Main page (Hero, About, Skills, Projects, Contact)
├── styles.css      ← All styles (CSS custom properties for easy theming)
├── script.js       ← Navbar scroll effect, mobile menu, form validation
└── assets/
    ├── profile.jpg     ← Your headshot (replace placeholder)
    ├── resume.pdf      ← Your resume (replace placeholder)
    ├── project1.jpg    ← Project screenshot
    └── project2.jpg    ← Project screenshot
```

## Getting Started

1. **Fork / clone** this repository.
2. Open `index.html` and replace every `[Your Name]`, `[Your Title]`,
   `[Your City, Country]`, and other placeholder values with your real content.
3. Drop your photos and resume into the `assets/` folder.
4. Adjust the color palette in `styles.css` under `:root { }` to match your brand.
5. Wire up the contact form to a service such as
   [Formspree](https://formspree.io), [EmailJS](https://www.emailjs.com/),
   or [Netlify Forms](https://www.netlify.com/products/forms/).
6. Push to GitHub and enable **GitHub Pages** (Settings → Pages → Branch: `main`).

## Customisation Tips

| What                | Where                           |
|---------------------|---------------------------------|
| Colour scheme       | `styles.css` `:root` block       |
| Nav links & sections| `index.html`                    |
| Skills list         | `index.html` `#skills` section  |
| Projects            | `index.html` `#projects` section|
| Social links        | `index.html` `#contact` section |
| Footer text         | `index.html` `<footer>`         |
