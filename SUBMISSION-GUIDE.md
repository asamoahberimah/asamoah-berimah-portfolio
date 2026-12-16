# GitHub and live website submission guide

The website files are ready for upload. GitHub and hosting publication must be completed while signed in to your own accounts.

## A. Publish the code on GitHub
1. Sign in to GitHub and create a **new public repository** named `asamoah-berimah-portfolio`.
2. Do not initialise it with a README, license or `.gitignore` (this project already contains a README).
3. Extract this project folder on your computer.
4. Open a terminal in the `student-portfolio` folder and run:

```bash
git init
git add .
git commit -m "Build responsive student portfolio capstone"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/asamoah-berimah-portfolio.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your actual GitHub username. Do not share your password or access token.

## B. Publish the website free with GitHub Pages
1. Open the new repository on GitHub.
2. Select **Settings** → **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch `main` and folder `/ (root)`, then save.
5. Wait for GitHub Pages to publish. The live address normally looks like:
   `https://YOUR-USERNAME.github.io/asamoah-berimah-portfolio/`
6. Open the live address and test both pages and all interactive features.

## C. Final submission
Submit both:
- The live website URL.
- The public GitHub repository URL.

Before submitting, confirm that the repository visibility is **Public**, the website opens without signing in, both pages work, and the deadline requirements from your lecturer are satisfied.

## Suggested commit messages for later improvements
- `Improve responsive navigation accessibility`
- `Refine portfolio content and styling`
- `Validate contact form inputs`

Never put passwords, API keys, private tokens or personal account credentials in the repository.
