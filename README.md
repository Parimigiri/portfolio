# Publish this site to GitHub Pages

This repository contains a static site (HTML/CSS/JS). Follow the steps below to publish it on GitHub Pages and get a public URL you can add to GitHub and LinkedIn.

1) Create a GitHub repository (choose a name you like)

  - Using `gh` (recommended if installed):

```bash
# from the project root
gh repo create <your-username>/<repo-name> --public --source=. --remote=origin --push
```

  - Or create the repo on https://github.com/new, then run:

```bash
# initialize locally (if not already)
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

2) Automatic deploy via GitHub Actions (already included)

  - This repo contains a workflow at `.github/workflows/pages.yml` that runs on pushes to `main` and deploys the repository root as a Pages site. After the first successful push, GitHub will publish the site.

3) Where to find the public URL

  - If you created a project repo (e.g. `repo-name`) the site URL will be:

    `https://<your-username>.github.io/<repo-name>/`

  - If you name the repository exactly `<your-username>.github.io` (the special user site), the site URL will be:

    `https://<your-username>.github.io/` (root site)

4) Add the link to GitHub profile and LinkedIn

  - GitHub: Go to your profile > Edit profile > Website and paste the published URL.
  - LinkedIn: Edit your profile > Contact info (or Featured section) > Add the site URL so visitors can click through.

Notes & troubleshooting

- The workflow publishes whatever is in the repository root. If you have a build step (like a bundler) you'll need to update the workflow to run that build first and upload the build output folder instead.
- Pages will sometimes take a minute to provision. Check the repository `Actions` tab to confirm the workflow ran and deployed.
- If the Pages site isn't published automatically, go to `Settings > Pages` in the GitHub repository, select the `gh-pages` or `main` branch/source as needed, and save.

If you want, I can:

- Create the repository for you (I will need your GitHub username and PAT/permission) or guide you through `gh`.
- Update the workflow to deploy only a `dist/` folder if you add a build step.
- Make the site a user root site (`<username>.github.io`) if you prefer that cleaner URL.
