# DUOHNSON

Personal portfolio focused on penetration testing, Linux and networking.

## Local development

Open `index.html` directly in a browser. For a local server, run `npm ci` and `npm run dev`. Run `npm run build` after editing to refresh the copy in `dist/`.

## Docker deployment

Build and start the production site with Docker Compose:

```bash
docker compose up --build -d
```

The site is available at `http://localhost:3000`. Set `PORT` in the environment or in a `.env` file to change the host port, for example `PORT=8080`. To stop the service:

```bash
docker compose down
```

The image serves the single HTML page from a small Node.js runtime. The container runs as the unprivileged `node` user with a read-only root filesystem, dropped Linux capabilities, `no-new-privileges`, and a health check.

## Version history

Release notes and the standard update template are in [`pkg/versioned/`](pkg/versioned/).

## Legal and ethical notice — educational use only

This repository is intended for cybersecurity education, security research, and penetration testing in controlled and authorized environments. Malicious use, unauthorized access, or activity that compromises the security, privacy, or integrity of systems belonging to others is not promoted or endorsed. Conduct all activities with explicit authorization and in compliance with applicable laws and regulations.

## License

This project is licensed under the Hippocratic License 3.0. See [LICENSE](LICENSE) for the full terms and ethical use policy.
