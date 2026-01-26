# Copilot Instructions for js-project-portfolio

## Project Overview
- This is a personal portfolio site built with **React** and **styled-components**.
- The project structure follows a clear separation of concerns: components, sections, data, and styles.
- Data for projects and articles is stored in JSON files under `src/data/` and rendered dynamically.

## Key Architectural Patterns
- **Component-driven:** All UI elements are React components, organized under `src/components/` and `src/sections/`.
- **Styling:** Uses `styled-components` for all CSS. Global styles and theming are managed in `src/styles/GlobalStyles.jsx` and `src/styles/Theme.jsx`.
- **Data Flow:** Data is imported from JSON files and passed as props to components. No external API calls.
- **Accessibility:** The site includes skip links, semantic HTML, ARIA labels, alt text, keyboard navigation, and reduced motion support.

## Developer Workflows
- **Development:**
  - Start the dev server: `npm run dev` (uses Vite)
  - Main entry: `src/main.jsx`, root component: `src/App.jsx`
- **Build:**
  - Production build: `npm run build`
- **Preview:**
  - Preview production build: `npm run preview`
- **No tests** are present; focus is on manual and visual QA.

## Project-Specific Conventions
- **Image assets:** Place in `public/images/` or `src/assets/images/`.
- **Section components:** Each major page section (Hero, Projects, Articles, etc.) is a separate file in `src/sections/`.
- **Cards:** Reusable UI cards (e.g., `ProjectCard`, `ArticleCard`) are in `src/components/`.
- **Data-driven rendering:** Projects and articles are mapped from their respective JSON files.
- **Figma design:** Layout and styling closely follow a provided Figma spec.

## Integration Points
- No backend or API integration; all data is static and local.
- No authentication or user state.

## Examples
- To add a new project: Edit `src/data/projects.json` and ensure the structure matches existing entries.
- To add a new article: Edit `src/data/articles.json`.
- To add a new section: Create a new file in `src/sections/` and import it in `App.jsx`.

## References
- Main entry: `src/main.jsx`
- App root: `src/App.jsx`
- Styles: `src/styles/`
- Data: `src/data/`
- Components: `src/components/`
- Sections: `src/sections/`

---
For more, see the project [README.md](../README.md).
