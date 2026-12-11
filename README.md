# Jasmin Soler | Communications Portfolio

A four-page static portfolio website built with HTML5, CSS3 and a small amount of plain JavaScript.
It was made for MMC2121 Writing Fundamentals for Communicators and is designed for continued professional use.

**Status:** Final and published at https://jasminsoler.github.io/MMC/ (repository `jasminsoler/MMC`, branch `main`). Last updated December 10, 2026.

---

## 1. What is in this folder

```
portfolio/
├── index.html        ← About (homepage): centered welcome page: name, tagline, View Work button and a three-sentence biography
├── projects.html     ← Selected Professional Work: five Warren Henry Auto Group projects
├── resume.html       ← Resume: introduction with arched portrait, experience and education side by side, four areas of expertise
├── contact.html      ← Let's Connect: centered contact details (name, title, phone, email) and an Email Me button
├── README.md         ← This guide
├── css/
│   └── style.css     ← All colors, fonts and layout (one file for the whole site)
├── js/
│   └── script.js     ← Mobile menu and footer year (no need to edit)
└── assets/
    ├── images/
    │   ├── headshot.jpg          ← Resume page portrait (arched frame)
    │   ├── project-01.png … project-05.png   ← Project graphics (1200 × 900, 4:3)
    │   └── favicon.svg           ← Browser-tab icon
    └── documents/
        └── project-01-….pdf … project-05-….pdf   ← One-page case studies
```

The site needs no installation, frameworks, databases or build step. It runs entirely as static files.

---

## 2. Opening and reviewing the site in Visual Studio Code

1. Download and unzip **Jasmin-Soler-Portfolio-FINAL.zip** (it matches the published website exactly).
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
- **Colors and fonts** are set once, at the top of `css/style.css` under **1. DESIGN VARIABLES**. The final typography is Libre Baskerville (regular weight for all headings, body text and the header's "Communications Portfolio"), Cormorant Garamond (italic only for the small project numerals and the "In Development" tag) and Open Sans (navigation, buttons, dates and labels). Fonts load from Google Fonts with fallback fonts. `--color-champagne-deep` is a slightly deeper champagne used only for the small numerals (the project numbers 01–05), so they're easier to read.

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
- Project descriptions and the case-study PDFs are written in the third person. Each description is exactly five sentences; the last is the "Results & Lessons Learned" sentence.
- **To replace a graphic:** save a new 1200 × 900 image (PNG or JPG, under 500 KB) using the same file name. If the file extension changes, update `src` in `projects.html`, then update the `alt` text to describe the new image.
- **To add a link to the real project later** (for example, a published article), add a second link inside that project's `<div class="project-links">`:
  ```html
  <a class="text-link" href="https://YOUR-URL" target="_blank" rel="noopener">View Project <span aria-hidden="true">&rarr;</span><span class="visually-hidden"> — PROJECT TITLE (opens in a new tab)</span></a>
  ```
- **Project 05 status:** to remove the "In Development" label once the system is complete, delete `<p class="status-label">In Development</p>` in `projects.html`. Also update that project's case study and graphic, which both say "In Development."

---

## 5. Publishing with GitHub Pages

The site is published from the `main` branch (root) of the `jasminsoler/MMC` repository at **https://jasminsoler.github.io/MMC/**.

### Updating the site later
Edit the files on your computer. In the repository, click **Add file → Upload files**, drag in the changed files (keeping the same folders), then click **Commit changes**. The site updates within a few minutes. Browsers may cache the stylesheet for about 10 minutes, so hard-refresh with Ctrl+Shift+R or Cmd+Shift+R.

**Troubleshooting**
- *Missing image or broken PDF online, but fine on your computer:* GitHub is case-sensitive, so check the file name matches exactly (all names are lowercase).
- *Changes not showing:* wait 1–3 minutes, then hard-refresh.

### Submitting through D2L
Submitting is your own step. Copy the live address, open it in a private or incognito window to confirm it loads without signing in, then paste the full URL into the MMC2121 portfolio assignment in D2L and click **Submit**.

---

## 6. MMC2121 assignment compliance report

Compared against the original project brief, the "PROJECT: MMC2121 Professional Portfolio Website" instructions. Quoted text is the brief's exact wording. Your professor's own rubric was not available, so check it separately.

**Key:** ✅ Met · ⚠️ Met with a note, or changed at your direction · ❌ Not on the site · ⬜ Your step

### Pages and content

| Assignment wording | Status | Notes / concerns |
|---|---|---|
| "Create exactly four primary pages." | ✅ | About, Projects, Resume, Contact |
| "Site title: Jasmin Soler \| Communications Portfolio" | ✅ | In the header and the homepage `<title>` |
| "Professional hero section" / "One-sentence tagline describing who I am and what I do" | ✅ | Your approved tagline |
| "Professional headshot placeholder" | ✅ | Your real headshot, shown on the Resume page at your direction |
| "Three-sentence biography addressing who I am, what I do best and what opportunities I am seeking" | ✅ | Your approved three sentences |
| "Areas of expertise" | ✅ | Four areas (Stakeholder Relations, Digital Marketing, AI & Marketing Innovation, Content Writing), now on the Resume page at your direction |
| "View My Work button" / "Contact Me button" | ⚠️ | A single centered **View Work** button, at your direction; the Contact Me button was removed (Contact is in the navigation) |
| "Use clearly labeled placeholders for information I have not provided." | ✅ | All information has been provided, so no placeholders remain |
| "showcasing three to five work samples" | ⚠️ | Five samples. They are **case studies with conceptual graphics**, not original writing samples |
| "Build five customizable project sections using the following working titles: 1. Rover on the Rocks Photo Essay 2. Automotive Blog Article 3. Press Release 4. Digital Media Campaign Proposal 5. Corporate Newsletter" | ⚠️ | Replaced, at your direction, with five Warren Henry Auto Group projects. If these working titles are required class assignments, they are **not** on the site |
| "Project thumbnail placeholder" | ✅ | Five conceptual graphics |
| "Project title" / "Project category" / "Skills demonstrated" | ✅ | |
| "Three- to five-sentence description placeholder" | ✅ | Five sentences each, the last being the approved Results & Lessons Learned sentence |
| "View Project link" | ⚠️ | Not included, because no external project links exist. Each project has a View Case Study link instead |
| "Optional downloadable PDF link" | ✅ | One case-study PDF per project |
| "The project layout should remain visually consistent if I remove one or two samples." | ✅ | Tested by removing two projects; the layout stays balanced |
| "Do not invent project results, statistics or accomplishments." | ✅ | Results are stated only as intended objectives |
| Resume: "Professional summary" | ⚠️ | The short introduction beneath your name serves as the summary |
| Resume: "Work experience" / "Education" | ✅ | |
| Resume: "Technical skills" / "Professional skills" | ❌ | No separate skills list. The four Areas of Expertise on the Resume page and the project tags cover this |
| Resume: "Certifications" | ❌ | None were provided, so none are listed |
| Resume: "Download Resume button" / "should reference assets/documents/resume.pdf" | ❌ | Removed at your direction; there is no resume PDF |
| Contact: "Short introductory message" | ⚠️ | Removed at your direction for a minimal page |
| Contact: "Professional email placeholder" | ✅ | Your real email, as a mailto link |
| Contact: "LinkedIn profile placeholder" / "Location placeholder" | ⚠️ | Removed at your direction |
| Contact: "Career opportunities and interests" | ⚠️ | Removed at your direction |
| Contact: "Email Me button" | ✅ | |
| "Do not create a contact form that falsely appears to submit messages. Use a mailto link instead." | ✅ | No form |

### Navigation, footer and design

| Assignment wording | Status | Notes / concerns |
|---|---|---|
| "Every page must have the same navigation menu: About \| Projects \| Resume \| Contact" | ✅ | |
| "Highlight the currently active page." | ✅ | |
| "consistent footer containing my name, professional title, copyright information and optional LinkedIn and email links" | ✅ | Email included; LinkedIn was optional and removed at your direction |
| Color palette (Navy, Ivory, Champagne, Slate, Charcoal) / "Use champagne accents sparingly." | ✅ | A deeper champagne (#8E7648) is used only for the small numerals, for readability |
| Typography (design direction) | ✅ | Final approved system, loaded from Google Fonts with fallback fonts: Libre Baskerville (all headings, body text and the header title), Cormorant Garamond (italic project numerals and status tag only) and Open Sans (navigation, buttons, dates and labels) |
| "Generous white space," "Thin decorative dividers," "Subtle hover effects," "Minimal animations," "No excessive gradients, shadows or decorative elements" | ✅ | |
| "Responsive mobile navigation" | ✅ | |
| "Accessible color contrast" | ✅ ⚠️ | Body text 5.2:1 to 13.9:1. The decorative numerals are now 3.6–4.0:1, which passes the 3:1 level for large text but not the 4.5:1 level for small text |

### Technical requirements

| Assignment wording | Status | Notes / concerns |
|---|---|---|
| "HTML5," "CSS3," "Vanilla JavaScript, only when necessary," "Semantic HTML" / no frameworks | ✅ | |
| "The website must function as a static website on GitHub Pages." | ✅ | Published and checked live (see the final verification report) |
| "All pages must be responsive across desktop, tablet and mobile devices." / "Avoid horizontal scrolling on mobile devices." | ✅ | Tested at 1440, 820 and 390 px |
| "Use relative file paths compatible with GitHub Pages project repositories." | ✅ | |
| "Use a single external CSS stylesheet." / "Use a single external JavaScript file if necessary." | ✅ | |
| "Include descriptive image alt text placeholders." | ✅ | Final alt text on every image |
| "Include accessible navigation and keyboard focus states." | ✅ | |
| "Include unique page titles and meta descriptions." / "Ensure proper heading hierarchy." | ✅ | |
| "Do not use inline CSS unless absolutely necessary." | ✅ | None in the site pages |
| "Use CSS variables for colors, typography and spacing." | ✅ | |
| "Add clear HTML comments indicating where I should replace text, images and links." / "Make all placeholder content easy for a beginner to locate and edit." | ✅ | Search for `EDIT:` |
| "Do not invent personal information, employment history, academic credentials or project outcomes." | ✅ | |
| "Do not publish or deploy the website without my approval." | ✅ | Published only after your approval |
| Required file structure | ✅ | Matches the brief |

### Deliverables

| Assignment wording | Status |
|---|---|
| 1–4. Source code for all four pages, stylesheet, JavaScript, organized folder | ✅ |
| 5. "Downloadable ZIP containing all website files" | ✅ |
| 6–7. README with editing instructions and instructions for replacing images and documents | ✅ (sections 2–4) |
| 8. "Step-by-step instructions for publishing through GitHub Pages" | ✅ (section 5) |
| 9. "A checklist confirming compliance with my MMC2121 assignment requirements" | ✅ (this section) |
| Publish to GitHub Pages | ✅ |
| Submit the URL in D2L | ⬜ Your step |

---

## 7. Confidentiality reminder

The site names Warren Henry Auto Group and describes internal initiatives, and Project 05 names the vendor Hrizn.io. Nothing on the site includes financial figures, vendor pricing, customer or employee information, credentials or system screenshots. Even so, consider confirming with your employer that you may publicly describe these projects.
