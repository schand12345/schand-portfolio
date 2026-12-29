# schand-portfolio

Personal portfolio built with Vite, React, React Router (`HashRouter`) and Tailwind CSS, for GitHub Pages.

## Run, build, preview

Needs Node 22 or newer.

```bash
npm install
npm run dev       # http://localhost:5173/schand-portfolio/
npm run build     # output in dist/
npm run preview   # serve the built site
```

## Contact form

The form sends through [Formspree](https://formspree.io) (free tier).

1. Sign up with chand.soumyajit24@gmail.com, create a form and confirm the email address.
2. Copy `.env.example` to `.env` and set `VITE_FORMSPREE_ID` to the ID at the end of the form address (`https://formspree.io/f/<ID>`).
3. Rebuild. Deploys run from this computer, so the `.env` file here is the one that is used.

The ID ends up in the public JavaScript, as with any form on a static site; turn on spam protection in Formspree. Without an ID the form falls back to opening the visitor's email app.

## Before you publish

- [ ] isolved has approved the project details, the client and user figures and the AI Groomer numbers.
- [ ] The Flourish Counseling Space owner has agreed to be featured.
- [ ] Flourish framework checked: the site and resume say **Angular**, but the `fcs` repository is **React**. Fix `src/data/projects.js` and `resume/resume.html` if React is right.
- [ ] You have read the generated resume PDF.
- [ ] No home address anywhere (location is "Hyderabad, India").

After each approval, set `approved: true` in `src/data/approvals.js`. `npm run deploy` stops until then.

To publish without one of them, set its `visible: false` **and** remove its name from `resume/resume.html`, then regenerate the PDF. Hiding only hides it on screen: the text is still inside the JavaScript bundle, so delete the entries from `src/data` if they must not be published at all.

**A public source repository publishes everything in it.** Do not push this code to a public repository until the approvals are in.

## Deploy

First time only. Create an empty repository `schand12345/schand-portfolio` on GitHub, then in this folder:

```bash
git init -b main
git config user.name "Soumyajit Chand"
git config user.email "chand.soumyajit24@gmail.com"
git remote add origin https://schand12345@github.com/schand12345/schand-portfolio.git
git add .
git commit -m "Portfolio site"
git push -u origin main
```

This computer is signed in to GitHub with a work account. The `schand12345@` part of the remote address makes Git ask for the personal account.

Then, every time:

```bash
npm run deploy    # checks approvals, builds, pushes dist/ to the gh-pages branch
```

On GitHub, open **Settings → Pages** and choose the `gh-pages` branch. The site will be at
<https://schand12345.github.io/schand-portfolio/>.

If you rename the repository, change `base` in `vite.config.js` and the URLs in `index.html` and `package.json`.

## Edit content

| What | Where |
| --- | --- |
| Headline, about text, contact links | `src/data/profile.js` |
| Timeline | `src/data/experience.js` |
| Projects and flow diagrams | `src/data/projects.js` |
| Skills | `src/data/skills.js` |
| Education and awards | `src/data/education.js` |
| Publishing approvals | `src/data/approvals.js` |

**Photo:** `public/profile.jpg` is shown in a 4:5 frame, cropped from the bottom. To change it, put a new image in `public/` (at least 800×1000) and update `portrait.src` and `portrait.alt` in `src/data/profile.js`.

**Resume:** edit `resume/resume.html`, then in PowerShell:

```powershell
$edge = "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
& $edge --headless=new --no-pdf-header-footer --print-to-pdf="$PWD\public\Soumyajit_Chand_Resume.pdf" "$PWD\resume\resume.html"
```

Or open the HTML file in a browser and use **Print → Save as PDF**. You can also replace the PDF with your own, keeping the file name (keep the home address out, and keep `resume.html` in step, since the approval check reads it).

**Share image:** `public/og.png` is a screenshot of `resume/og.html` at 1200×630.
