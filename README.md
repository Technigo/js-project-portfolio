# Portfolio Website

netlify link: https://carolina-oldertz-portfolio.netlify.app/

A personal portfolio website showcasing professional experience, technical skills, and projects, built with **React** and **Styled Components**.

## 🚀 Key Features

*   **Modular Architecture:** The application is structured into distinct, reusable sections (Hero, Tech, Projects, Skills, Articles, Footer) for maintainability and clear content separation[cite: 30].
*   **Responsive Design:** Implements a responsive layout using custom breakpoints (mobile, tablet, desktop) and Styled Components[cite: 29, 30].
*   **Skill Showcase:** A structured view of technical proficiency categorized into Code, Toolbox, Upcoming, and More, presented via custom info cards[cite: 33].
*   **Dynamic Project Gallery:** Fetches project data from a JSON file to dynamically render project cards, complete with links to Netlify deployments and GitHub repositories[cite: 34].
*   **Typography & Styling:** Utilizes a custom typography engine for consistent `h1`, `h2`, `h3`, and `p` styling across all sections[cite: 31].

## 🛠 Tech Stack

*   **Framework:** React
*   **Styling:** Styled Components[cite: 30]
*   **Typography:** Custom CSS-in-JS typography variant system[cite: 31]
*   **Data Handling:** Local JSON data for project portfolio management[cite: 34]

## 📂 Project Structure

*   **App Root (`App.jsx`):** Orchestrates the full-page layout by composing all section components[cite: 30].
*   **Section Components:**
    *   `HeroSection`: Displays a professional intro with side-by-side hero imagery[cite: 35].
    *   `TechSection`: Highlights core technical expertise[cite: 32].
    *   `ProjectSection`: Maps through a project data source to display individual `ProjectCard` components[cite: 34].
    *   `SkillSection`: Detailed breakdown of hard skills, software toolbox, and professional competencies[cite: 33].
    *   `FooterSection`: Contact information, social links (LinkedIn, GitHub, StackOverflow), and personal branding[cite: 36].
*   **Shared Assets:**
    *   `Button.jsx`: Flexible component for external links with icon support[cite: 37].
    *   `Tag.jsx`: Stylized tags for categorizing skills or project attributes[cite: 38].

## ⚙️ Setup & Configuration

1.  **Clone the repository.**
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Run the development server:**
    ```bash
    npm run dev
    ```
