# Abdulmajed Tofik – Developer Portfolio

Personal portfolio website for **Abdulmajed Tofik** (Software Engineering Student, Web Developer, and Mobile Application Developer).

## Features
- **Dark & Light Theme**: Defaults to dark charcoal and emerald accents with persistent theme toggle.
- **Bilingual Support**: Full English and Amharic translations across navigation, sections, modals, and form validation.
- **Pure CSS3 Architecture**: Custom stylesheets (`src/styles/global.css` and `src/styles/responsive.css`) with zero CSS frameworks.
- **Dynamic Project Filtering**: Filter works across Web Development, Mobile Applications, Full Stack Projects, and UI/UX Design with detailed modal views.
- **Honest Configurable Integrations**:
  - Availability indicator, social URLs, project links, CV PDF path, and contact email endpoint are centralized in `src/data/portfolioConfig.js` and `src/data/projects.js`.
  - Structured CV preview and Print / Save as PDF fallback until a static PDF is placed in `public/documents/`.

## Configuration
1. **CV PDF**: Place `Abdulmajed-Tofik-CV.pdf` in `public/documents/` and set `cv.pdfUrl: '/documents/Abdulmajed-Tofik-CV.pdf'` in `src/data/portfolioConfig.js`.
2. **Contact Form**: Set `contact.emailEndpoint` in `src/data/portfolioConfig.js` to your Formspree or backend API URL.
3. **Links & Availability**: Update `socials`, `availability`, and `projectsData` in `src/data/`.

## Development
```bash
npm install
npm run dev
npm run build
```
