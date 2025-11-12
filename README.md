# Project Management Dashboard

This repository contains a simple MERN-style project management dashboard (backend + frontend). The app supports viewing, adding, updating, deleting and filtering tasks.

This change adds guidance and GitHub integration for version control: a top-level `.gitignore`, a GitHub Actions CI workflow at `.github/workflows/ci.yml` that installs dependencies and builds the frontend, and this README with instructions to initialize and push to GitHub.

## What I added
- `.gitignore` — ignore node_modules, .env, frontend build output, and common OS artifacts
- `.github/workflows/ci.yml` — CI that installs backend & frontend deps and builds the frontend on push/PR
- `README.md` (this file) — instructions to initialize GitHub and enable basic CI

## How to connect this repository to GitHub (Windows cmd.exe)

1. Initialize a local git repository (if not already initialized):

```cmd
cd C:\MERN\project-management
git init
git add .
git commit -m "Initial commit: add project files and GitHub integration"
```

2. Create a GitHub repository (two options):

- Option A: Use the GitHub website
  - Create a new repository on GitHub (give it a name, e.g. `project-management`)
  - Copy the repository URL (HTTPS)

- Option B: Use GitHub CLI (if installed):

```cmd
gh repo create YOUR_GITHUB_USERNAME/project-management --public --source=. --remote=origin --push
```

3. If you used the website or created the repo externally, add the remote and push:

```cmd
git remote add origin https://github.com/<OWNER>/<REPO>.git
git branch -M main
git push -u origin main
```

Replace `<OWNER>` and `<REPO>` with your GitHub username/organization and the repository name.

## GitHub Actions CI

The CI workflow runs on pushes and pull requests to `main`/`master` and will:

- install backend dependencies: `npm ci --prefix backend`
- install frontend dependencies: `npm ci --prefix frontend`
- build frontend: `npm --prefix frontend run build`

If you want the workflow badge in this README, add the badge URL after you create the remote repo and GitHub Actions runs at least once:

```md
[![CI](https://github.com/<OWNER>/<REPO>/actions/workflows/ci.yml/badge.svg)](https://github.com/<OWNER>/<REPO>/actions/workflows/ci.yml)
```

Replace `<OWNER>/<REPO>` with your repository path.

## Branch protection and best practices

- On GitHub, enable branch protection for `main` and require status checks (the Actions workflow) to pass before merging.
- Use feature branches and open Pull Requests to get code review.
- Protect secrets (e.g. database credentials) by storing them in GitHub Secrets and never committing `.env` to the repo.

## Local development reminders

- Backend: run with `npm --prefix backend run dev` (requires Node and a MongoDB connection configured in `backend/.env`)
- Frontend: run with `npm --prefix frontend start`

## Next steps (optional)

- Add tests for backend endpoints and run them in CI.
- Add a frontend test step in CI (adjust test command for non-interactive mode).
- Add deployment workflow (to Heroku, Vercel, or Azure) if you want automatic deployments.
