# | DUOHNSON |

![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black)
![Docker](https://img.shields.io/badge/Docker-ready-2496ED?logo=docker&logoColor=white)
![License](https://img.shields.io/badge/License-Hippocratic%203.0-blue.svg)

Personal portfolio focused on backend development, networking, Linux administration, and my learning journey in penetration testing and information security. It showcases my technical skills, project writeups, and contact details.

## Technologies

- Node.js, React, TypeScript, and Vite
- Static site generation with project pages discovered from `content/`
- Docker and Docker Compose for container deployment

## Local development

Requirements: Node.js 24 or later and npm.

```bash
git clone https://github.com/duohnson/portafolio.git
cd portafolio
npm ci
npm run dev
```

Vite prints the local development URL. To create and preview a production build:

```bash
npm run build
npm run preview
```

The generated static site is written to `dist/` and can also be hosted by a static hosting provider.

## Add a project

Create a directory under `content/<type>/<slug>/` with a `project.json`, an `index.tsx` writeup, and optional screenshots in `screenshots/`. For example:

```text
content/
└── pentesting/
    └── example-machine/
        ├── project.json
        ├── index.tsx
        └── screenshots/
            └── scan.png
```

The build discovers project pages automatically. Project metadata supports `platform`, `title`, `description`, `tags`, and optional `website` and `repository` fields. See [content/README.md](content/README.md) for the writeup format and screenshot helper.

## Docker deployment

Build and start the production site with Docker Compose:

```bash
docker compose up --build -d
```

The site is available at `http://localhost:3000`. Set `PORT` in the environment or in a `.env` file to change the host port, for example `PORT=8080`. To stop the service:

```bash
docker compose down
```

The image builds the static files in a separate stage, then serves them from a small Node.js runtime. The container runs as the unprivileged `node` user with a read-only root filesystem, dropped Linux capabilities, `no-new-privileges`, and a health check.

## Version history

Release notes and the standard update template are in [`pkg/versioned/`](pkg/versioned/).

## Legal and ethical notice — educational use only

This repository is intended for cybersecurity education, security research, and penetration testing in controlled and authorized environments. Malicious use, unauthorized access, or activity that compromises the security, privacy, or integrity of systems belonging to others is not promoted or endorsed. Conduct all activities with explicit authorization and in compliance with applicable laws and regulations.

## License

This project is licensed under the Hippocratic License 3.0. See [LICENSE](LICENSE) for the full terms and ethical use policy.
