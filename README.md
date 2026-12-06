# | DUOHNSON |

![nodejs](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black)
![license](https://img.shields.io/badge/License-Hippocratic%203.0-blue.svg)

## Description

Personal portfolio focused on backend development, networking, and Linux administration. Centered on my learning journey in penetration testing and information security. This project showcases my technical skills and contact details.

## Technologies Used

- Node.js
- React
- TypeScript
- Vite
- Static hosting

## Installation and Usage

1. Clone the repository:
   ```bash
   git clone https://github.com/duohnson/portafolio
   cd portafolio
   ```

2. Install the dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open the local URL shown in your terminal and edit `src/App.tsx` to update the portfolio content.

5. Create a production build:
   ```bash
   npm run build
   ```

The static site is generated in `dist/` and can be deployed to any static hosting provider.

## Adding projects

Add a folder under `content/<type>/<slug>/` with a `project.json` metadata file,
an `index.tsx` React page, and optional screenshots under `screenshots/`. For
example, `content/pentesting/example-machine/index.tsx` generates
`/content/pentesting/example-machine/`. The build discovers it automatically;
no central project list needs editing. The page is regular React JSX. Import
`Screenshot` from `src/ProjectWriteup` to display a screenshot and connect it to
the gallery lightbox. See [content/README.md](content/README.md) for the format.

## Deployment

The portfolio is a static React application and can be deployed to any static hosting provider.

## LEGAL AND ETHICAL NOTICE — EDUCATIONAL USE ONLY

This repository is strictly intended for **educational purposes, cybersecurity research, and penetration testing in controlled and authorized environments**.

Its purpose is to strengthen technical knowledge, identify vulnerabilities, and promote a responsible cybersecurity culture.

**Malicious use, unauthorized access, or any activity that compromises the security, privacy, or integrity of systems belonging to others is neither promoted, endorsed, nor justified.**

All activities must be conducted with explicit authorization and in compliance with applicable laws and regulations.

**Knowledge is a tool. Ethics determine how it is used.**

## License

### License & Ethical Use

This project is licensed under the **Hippocratic License 3.0 (HL3)**.

It is intended exclusively for cybersecurity education, security research, and authorized penetration testing.

**Unauthorized access, malicious exploitation, data theft, service disruption, and any unlawful activity are strictly prohibited under this project's ethical use policy.**

Security knowledge should be used to protect systems, never to compromise them.
