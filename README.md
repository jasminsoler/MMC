# Jasmin Soler | Communications Portfolio

A four-page static portfolio website built with HTML5, CSS3 and a small amount of plain JavaScript.
It was made for MMC2121 Writing Fundamentals for Communicators and is designed for continued professional use.

**Status:** All content is final. The site is ready for review and has **not** been published yet.

---

## 1. What is in this folder

```
portfolio/
├── index.html        ← About (homepage): headshot, tagline, biography, eight areas of expertise
├── projects.html     ← Selected Professional Work: five Warren Henry Auto Group projects
├── resume.html       ← Professional Overview: introduction, experience and education
├── contact.html      ← Let's Connect: name, title, phone, email, professional interests
├── README.md         ← This guide
├── css/
│   └── style.css     ← All colors, fonts and layout (one file for the whole site)
├── js/
│   └── script.js     ← Mobile menu and footer year (no need to edit)
└── assets/
    ├── images/
    │   ├── headshot.jpg          ← About page portrait
    │   ├── project-01.png … project-05.png   ← Project graphics (1200 × 900, 4:3)
    │   └── favicon.svg           ← Browser-tab icon
    └── documents/
        └── project-01-….pdf … project-05-….pdf   ← One-page case studies
```

The site needs no installation, frameworks, databases or build step. It runs entirely as static files.

---

## 2. Opening and reviewing the site in Visual Studio Code

1. Download and unzip **Jasmin-Soler-Portfolio-FINAL.zip**.
2. Open **Visual Studio Code** → **File → Open Folder…** → choose the `portfolio` folder → **Open**. If VS Code asks whether you trust the authors, choose **Yes**.
3. **Quick preview:** in your computer's file browser, double-click `index.html` to open it in your web browser.
4. **Better preview (optional):** in VS Code, click the Extensions icon in the left sidebar, search for **Live Server** (by Ritwick Dey) and install it. Then right-click `index.html` → **Open with Live Server**. The page refreshes automatically every time you save.
5. **Check the phone layout:** in Chrome, press **F12** (Windows) or **Cmd + Option + I** (Mac). Click the phone/tablet icon and pick a device such as iPhone 12 Pro.

**Before you edit anything:** keep an unedited copy of the ZIP as a backup.

---

## 3. Editing text later

- Search a page for **`EDIT:`** (Ctrl+F or Cmd+F). Comments marked this way sit above the main text you might want to update.
- Change only the words *between* tags. For example, in `<p>Some text</p>`, keep `<p>` and `</p>`.
- **Footer:** each page has its own copy of the footer. To change your email or title everywhere at once, use **Edit → Replace in Files** in VS Code (Ctrl+Shift+H or Cmd+Shift+H). Your phone number appears only on the Contact page.
- **Colors and fonts** are set once, at the top of `css/style.css` under **1. DESIGN VARIABLES**.

---

## 4. Project graphics and case studies

| Project | Graphic | Case study PDF |
|---|---|---|
| 01 Marketing Expense Restructuring | `assets/images/project-01.png` | `assets/documents/project-01-marketing-expense-restructuring.pdf` |
| 02 Corporate Newsletter Development | `assets/images/project-02.png` | `assets/documents/project-02-corporate-newsletter-development.pdf` |
| 03 AI-Enhanced Content Development & Web Design | `assets/images/project-03.png` | `assets/documents/project-03-ai-enhanced-content-web-design.pdf` |
| 04 Automated Marketing & Communications Workflows | `assets/images/project-04.png` | `assets/documents/project-04-automated-marketing-workflows.pdf` |
| 05 Multi-Agent AI Marketing System | `assets/images/project-05.png` | `assets/documents/project-05-multi-agent-ai-marketing-system.pdf` |

- Each graphic is labeled **"Conceptual Illustration"** and contains no company data. Each case study says it's a portfolio summary, not an internal company document.
- Each project has one **View Case Study** link, which opens its PDF in a new tab.
- **To replace a graphic:** save a new 1200 × 900 image (PNG or JPG, under 500 KB) using the same file name. If the file extension changes, update `src` in `projects.html`, then update the `alt` text to describe the new image.
- **To add a link to the real project later** (for example, a published article), add a second link inside that project's `<div class="project-links">`:
  ```html
  <a class="text-link" href="https://YOUR-URL" target="_blank" rel="noopener">View Project <span aria-hidden="true">&rarr;</span><span class="visually-hidden"> — PROJECT TITLE (opens in a new tab)</span></a>
  ```
- **Project 05 status:** to remove the "In Development" label once the system is complete, delete `<p class="status-label">In Development</p>` in `projects.html`. Also update that project's case study and graphic, which both say "In Development."

---

## 5. Publishing with GitHub Pages

> Do these steps yourself once you approve the final version. Nothing has been published.

### A. Create the repository
1. Sign in at **github.com** with your student account.
2. Click **+** (top right) → **New repository**.
3. **Repository name:** for example `portfolio`. Your site will be at `https://YOUR-USERNAME.github.io/portfolio/`.
   *Optional:* if you name it exactly `YOUR-USERNAME.github.io`, the address is `https://YOUR-USERNAME.github.io/` instead.
4. Choose **Public**. GitHub Pages on a free account needs a public repository.
5. Click **Create repository**.

### B. Upload the website files
1. On the new repository page, click **uploading an existing file**.
2. On your computer, open the `portfolio` folder. Select **everything inside it**: `index.html`, `projects.html`, `resume.html`, `contact.html`, `README.md` and the `css`, `js` and `assets` folders. Drag them all into the browser window.
   - ⚠️ Upload the *contents* of `portfolio`, not the `portfolio` folder itself. `index.html` must sit at the top level of the repository.
3. Wait until every file shows in the upload list. In the **Commit changes** box, type something like `Initial portfolio upload`, then click **Commit changes**.
4. Back on the repository page, confirm the `css`, `js` and `assets` folders appear, and that `assets/images` holds 7 files and `assets/documents` holds 5.

### C. Turn on GitHub Pages
1. In the repository, click **Settings** → **Pages** (left sidebar).
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Under **Branch**, choose **main** and **/ (root)**, then click **Save**.
4. Wait 1–3 minutes, then refresh. A box at the top will say **"Your site is live at https://…"**. Click **Visit site**.

### D. Test the live site
Open the live address on your computer **and** on your phone, then check:
- [ ] All four pages open from the menu, and the current page is highlighted.
- [ ] Your headshot and all five project graphics appear.
- [ ] Each **View Case Study** link opens its PDF.
- [ ] **Email Me** and your email address open a new email to solej5@mail.broward.edu.
- [ ] On your phone, the phone number offers to call, and the **Menu** button opens and closes.
- [ ] No page scrolls sideways on your phone.

**Troubleshooting**
- *404 "There isn't a GitHub Pages site here":* wait a few minutes, and check that `index.html` is at the top level and spelled in lowercase.
- *Missing image or broken PDF online, but fine on your computer:* GitHub is case-sensitive, so check the file name matches exactly (all names are lowercase).
- *Changes not showing:* wait 1–3 minutes, then hard-refresh with Ctrl+Shift+R or Cmd+Shift+R.

### E. Updating the site later
Edit the files on your computer. In the repository, click **Add file → Upload files**, drag in the changed files (keeping the same folders), then click **Commit changes**. The site updates within a few minutes.

### F. Submitting through D2L
1. Copy your live address from **Settings → Pages**, for example `https://YOUR-USERNAME.github.io/portfolio/`.
2. Open it in a **private or incognito window** to confirm it loads without signing in.
3. In D2L, open the MMC2121 portfolio assignment, choose **Submit** or the text submission option, and paste the full URL, including `https://`.
4. If your professor asks for it, include a one-line description, for example: *"Professional communications portfolio: About, Projects, Resume and Contact."*
5. Click **Submit**, then check that D2L shows a submission confirmation.

---

## 6. MMC2121 assignment compliance checklist

| Requirement | Status |
|---|---|
| Four pages: About (index), Projects, Resume, Contact | ✅ |
| Professional site title: "Jasmin Soler \| Communications Portfolio" | ✅ |
| Same navigation on every page, with the active page highlighted | ✅ |
| Consistent footer: name, professional title, email and copyright | ✅ |
| About: hero, one-sentence tagline, professional headshot, three-sentence biography, areas of expertise, View My Work and Contact Me buttons | ✅ |
| Three to five work samples (five professional projects) | ✅ ⚠️ See note 1 |
| Three- to five-sentence description for each project (each has four) | ✅ |
| Each project has a graphic, category, title, description, skill tags and a working case study link | ✅ |
| Resume: Professional Overview with experience and education | ✅ ⚠️ See note 2 |
| Contact: intro, name, title, phone (tel link), email (mailto link), interests, Email Me button, no fake form | ✅ |
| HTML5, CSS3, vanilla JS only; no frameworks or build tools | ✅ |
| One external stylesheet and one external script; no inline CSS | ✅ |
| CSS variables for colors, typography and spacing | ✅ |
| Approved palette and fonts (Cormorant Garamond / Open Sans) with fallbacks | ✅ |
| Responsive at desktop, tablet and phone sizes, with no horizontal scrolling | ✅ |
| Semantic HTML, one H1 per page, logical heading order | ✅ |
| Unique page titles and meta descriptions | ✅ |
| Alt text, skip link, visible keyboard focus, accessible mobile menu | ✅ |
| Relative, lowercase file paths compatible with GitHub Pages | ✅ |
| No invented accomplishments, statistics or outcomes | ✅ |
| Project 05 identified as In Development | ✅ |
| Published to GitHub Pages and URL submitted in D2L | ⬜ Your final step |

**Note 1 (work samples):** the five work samples are *portfolio case studies with conceptual graphics*, not original work artifacts such as the actual newsletter or published articles. If your professor expects original samples, check before submitting. You could add approved links or files as "View Project" links (see section 4).

**Note 2 (resume):** the original assignment brief listed summary, experience, education, skills and certifications sections plus a downloadable resume. You later chose a concise Professional Overview with no PDF download. If the rubric requires those sections, confirm with your professor.

---

## 7. Before you publish: confidentiality reminder

The site names Warren Henry Auto Group and describes internal initiatives, and Project 05 names the vendor Hrizn.io. Nothing on the site includes financial figures, vendor pricing, customer or employee information, credentials or system screenshots. Even so, consider confirming with your employer that you may publicly describe these projects before you publish.
