### Version: 1.1.0

#### Visual changes

- No changes.

#### Features, code, or workflow changes

- Group project metadata and generated project entries in `src/projects.ts`; keep the category list in a small module shared with the Node-based Vite config.
- Add a multi-stage Docker image and Docker Compose configuration for production deployment of the static portfolio.
- Document setup, Docker deployment, and the version history format in English.

#### Security and hardening changes

- Run the production container as the unprivileged `node` user with a read-only filesystem, dropped Linux capabilities, and `no-new-privileges`.

Update date: 2026-12-11 (Costa Rica time).
