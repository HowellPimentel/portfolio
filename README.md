# Howell Pimentel — Personal Portfolio

A responsive personal portfolio for Howell Griff M. Pimentel, an Information Technology student. It presents IT support experience, education, skills, certificates, and web development projects.

## Live website

[https://portfolio-6fro.vercel.app/](https://portfolio-6fro.vercel.app/)

## Technologies

- Next.js 16 with the App Router
- React 19
- TypeScript
- Tailwind CSS 4

## Features

- Responsive home, about, skills, projects, experience, education, certificates, and contact sections
- Two featured projects with descriptions, technology lists, screenshots, and repository links
- Smooth in-page navigation and a mobile menu
- Light/dark theme toggle that saves the selected preference
- Project image hover motion and animated work-area changes, with reduced-motion support
- Contact form with required name, email, and message fields; submitting shows a confirmation alert. The demo does not send or store messages.

## Run locally

Prerequisites: Node.js and npm.

```bash
git clone https://github.com/HowellPimentel/portfolio.git
cd portfolio
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Run the available checks before submitting changes:

```bash
npm run lint
npm run build
```

## Deployment

The portfolio is deployed on Vercel at the live website link above. To deploy your own copy, import the public GitHub repository into Vercel and use the default Next.js build settings.

## Source repository

[github.com/HowellPimentel/portfolio](https://github.com/HowellPimentel/portfolio)
