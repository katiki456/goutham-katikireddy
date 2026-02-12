# Goutham Katikireddy | Portfolio and Skills Atlas

Personal website highlighting professional experience, technical skills, and impact metrics.

## Live Site
- [https://katiki456.github.io](https://katiki456.github.io)

## Overview
This project is a static website focused on:
- Experience timeline by company and role
- Searchable skill atlas grouped by technical domains
- Impact metrics from resume achievements

## Tech Stack
- HTML
- CSS
- Vanilla JavaScript
- GitHub Pages (hosting)

## Project Structure
- `index.html` - Main page structure and sections
- `styles.css` - Visual design, layout, responsive behavior
- `script.js` - Skills data model, filters, and UI rendering
- `.nojekyll` - Prevents Jekyll processing on GitHub Pages

## Run Locally
1. Open `index.html` directly in a browser.
2. Or run a local server:
   - `python3 -m http.server 8080`
   - Open `http://localhost:8080`

## Publish and Deploy
Use the automation script in this directory:

```bash
GITHUB_TOKEN="<token>" ./publish_public_repo.sh <github_username> <repo_name>
```

Then in GitHub:
1. Open repository `Settings`.
2. Go to `Pages`.
3. Set source to `Deploy from a branch`.
4. Select `main` branch and `/ (root)`.

## Content Source
Skills and experience were consolidated from resume variants located under:
- `/Volumes/Goutham/Resume/02112026`
