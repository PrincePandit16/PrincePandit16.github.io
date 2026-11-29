# Prince Pandit — AI/ML & GenAI Engineer

A personal portfolio presenting my work in AI/ML, generative AI, and data science. Built with React and Vite, the site brings together selected projects, experience, education, technical skills, and the learning journey behind the work.

## Portfolio

The single-page portfolio includes:

- An introduction and current availability
- About and career highlights
- Learning stories and education
- Technical skills
- Selected projects with links to demos and source repositories
- Professional experience and learning journey
- Contact links

The interface uses a responsive, light editorial design with shared layout and typography styles, keyboard-friendly navigation, reduced-motion support, and collapsible story details.

## Tech stack

- React 19
- Vite
- CSS (project styles in `src/index.css` and `src/App.css`)
- Framer Motion for entrance and scroll animations
- Lucide React for interface icons
- Tailwind CSS v4 is included in the project dependencies

## Getting started

The application and its `package.json` are in the `portfolio-react` directory. From the repository root:

```bash
cd portfolio-react
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

To build from the repository root without changing directories:

```bash
npm --prefix portfolio-react run build
```

## Build and deployment

To create a production build:

```bash
cd portfolio-react
npm run build
```

To publish the generated `dist` directory using the configured `gh-pages` script:

```bash
cd portfolio-react
npm run deploy
```

For a GitHub Pages user site, the repository name should be `PrincePandit16.github.io`, and Pages should be configured to publish the `gh-pages` branch. The Vite base path is `/`.

## Project structure

```text
portfolio-react/
├── index.html
├── package.json
└── src/
    ├── App.jsx
    ├── App.css
    ├── index.css
    ├── main.jsx
    ├── assets/
    └── components/
        ├── About.jsx
        ├── Contact.jsx
        ├── Education.jsx
        ├── Experience.jsx
        ├── Hero.jsx
        ├── Journey.jsx
        ├── MemeStory.jsx
        ├── Navbar.jsx
        ├── Projects.jsx
        └── Skills.jsx
```

## Contact

- GitHub: [PrincePandit16](https://github.com/PrincePandit16)
- LinkedIn: [Prince Pandit](https://www.linkedin.com/in/prince200)
- Email: [iamprince1606@gmail.com](mailto:iamprince1606@gmail.com)
