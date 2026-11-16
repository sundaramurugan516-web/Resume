# Sundaramurugan S — Personal Developer Portfolio

> **B.Tech IT Student | Aspiring Full Stack Developer**  
> Nandha Engineering College, Tamil Nadu, India

A modern, high-performance, dark-themed personal developer portfolio built with semantic **HTML5**, modern **CSS3**, and pure **Vanilla JavaScript**. Designed with a futuristic SaaS aesthetic, glassmorphism panels, interactive project inspection modals, authentic skill representations, and zero heavy framework dependencies.

---

## 🌟 Key Highlights & Features

- **Unique Visual Identity**: Deep black background (`#07090e`), midnight blue glassmorphism panels, ambient background glow, and purple/cyan gradient lighting.
- **Dynamic Hero Section**: Interactive title typing animation, availability status badge ("Open to Learning Opportunities"), and developer avatar graphic with floating tech badges.
- **Sticky Glassmorphism Navbar**: Responsive navigation with scroll spy active indicator, reading progress bar, and animated mobile hamburger drawer.
- **Authentic Skills Section**: Honest proficiency labels (`Familiar`, `Beginner`, `Learning`) without fake percentage bars or inflated claims.
- **Featured Project Cards**:
  1. *College Campus Complaint Management System* (Flask, Python, SQLite, HTML, CSS, JS)
  2. *Personal Developer Portfolio Website* (HTML5, CSS3, Vanilla JS)
- **Interactive Modals**: In-depth architecture breakdown modal and honest placeholder link guidance.
- **Academic & Journey Timelines**: Structured showcase of formal degree studies at Nandha Engineering College and a milestone-based developer journey.
- **Client-Side Form Validation**: Real-time validation for name, email (regex), subject, and message length with working native `mailto:` launcher.
- **Accessibility & Motion Control**: Full support for `@media (prefers-reduced-motion: reduce)`, ARIA semantics, and keyboard navigation.

---

## 📂 Project Structure

```text
portfolio/
│
├── index.html                     # Semantic HTML5 markup, SEO meta & structure
├── style.css                      # CSS custom properties, responsive design & animations
├── script.js                      # Vanilla JavaScript interactions, validation & modals
├── README.md                      # Complete documentation & setup instructions
│
└── assets/
    ├── icons/
    │   ├── favicon.svg            # Modern SVG vector favicon (<SJ/> monogram)
    │   └── favicon.ico            # Standard fallback favicon
    │
    ├── images/
    │   ├── profile-placeholder.svg # High-resolution vector profile placeholder
    │   ├── profile-placeholder.png # Raster profile fallback
    │   ├── project-complaint.svg   # Vector dashboard mockup for Complaint System
    │   ├── project-complaint.png   # Raster mockup fallback
    │   ├── project-portfolio.svg   # Vector editor mockup for Portfolio
    │   ├── project-portfolio.png   # Raster mockup fallback
    │   ├── cert-placeholder.svg    # Future certificate placeholder visual
    │   └── cert-placeholder.png    # Raster certificate fallback
    │
    └── resume/
        └── resume-placeholder.pdf  # Valid sample PDF resume matching student details
```

---

## 🚀 How to Run Locally

### Option 1: Direct Browser Open (Simplest)
Double-click `index.html` in your file explorer, or right-click `index.html` and select **Open with Google Chrome** (or Edge / Firefox / Safari). All paths are relative, so all styles and interactions work out of the box.

### Option 2: Using Python HTTP Server (Recommended)
If you have Python installed, open your terminal / PowerShell in the project directory and run:

```bash
# Python 3
python -m http.server 8000
```
Then open your browser and navigate to:
```text
http://localhost:8000
```

### Option 3: VS Code Live Server Extension
1. Open the project folder in **Visual Studio Code**.
2. Install the **Live Server** extension (by Ritwick Dey).
3. Right-click `index.html` and click **"Open with Live Server"**.

---

## 🔧 How to Customize & Replace Placeholders

All placeholders are clearly tagged in the code. Here is how to update them in a few minutes:

### 1. Replace Profile Picture
- Place your photo inside `assets/images/` (e.g. `my-photo.jpg` or `my-photo.png`).
- Open `index.html` and locate the `<picture>` tag inside `.profile-image-container` (around line 180):
  ```html
  <picture>
    <source srcset="assets/images/my-photo.png" type="image/png">
    <img src="assets/images/my-photo.png" alt="Sundaramurugan S" class="profile-img">
  </picture>
  ```

### 2. Replace Resume PDF
- Export your resume as a PDF file named `Sundaramurugan_S_Resume.pdf`.
- Save it inside the `assets/resume/` folder.
- In `index.html`, ensure the download links point to your file:
  ```html
  <a href="assets/resume/Sundaramurugan_S_Resume.pdf" download="Sundaramurugan_S_Resume.pdf" class="btn ...">
  ```

### 3. Update Email Address
- Open `index.html` and find instances of `sundaramurugan.dev@example.com` or `[YOUR EMAIL]`.
- Replace with your active email (e.g. `sundaramurugan@gmail.com`).
- Open `script.js` and update line 18:
  ```javascript
  emailPlaceholder: 'sundaramurugan@gmail.com',
  ```

### 4. Update GitHub & LinkedIn Profile Links
- In `index.html`, search for `https://github.com/yourusername` and replace with your verified GitHub profile URL.
- Search for `https://linkedin.com/in/yourusername` and replace with your verified LinkedIn profile URL.
- If you replace a link with a verified live URL, remove the class `placeholder-link` from that `<a>` element so clicking it opens your actual profile directly instead of the placeholder notification modal.

### 5. Update Projects & Repository Links
- In `index.html` under Section 03 (`#projects`), locate the project cards.
- Update the GitHub repository URLs (`https://github.com/yourusername/college-complaint-management`).
- When your projects are hosted online (e.g., Render, Railway, Vercel), update the `href` on the `Live Demo` button and remove `placeholder-link`.

### 6. Adding Certificates in the Future
- When you complete a course (e.g., on Coursera, freeCodeCamp, HackerRank, or Oracle), save the certificate image in `assets/images/`.
- In `index.html` under Section 05 (`#certifications`), update the certificate title, issuer, completion date, and link.

---

## 📬 Connecting a Free Email Backend (Formspree or EmailJS)

Currently, the contact form validates input in real-time and opens your visitor's default email app with the message pre-filled. If you prefer to receive submissions directly in your inbox without using `mailto:`, you can integrate **Formspree** in 3 simple steps:

1. Go to [https://formspree.io/](https://formspree.io/) and create a free account.
2. Create a new form and copy your unique Form ID endpoint (e.g. `https://formspree.io/f/xbjnqyzq`).
3. In `index.html`, add `action="https://formspree.io/f/YOUR_FORM_ID"` and `method="POST"` to `<form id="contactForm">`:
   ```html
   <form id="contactForm" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```
4. In `script.js`, replace the `window.location.href = mailtoLink;` line with standard `fetch()` or let the HTML action handle submission.

---

## 🌐 Deploying to GitHub Pages (Step-by-Step)

### Step 1: Initialize Git and Commit
Open terminal in your portfolio directory:
```bash
git init
git add .
git commit -m "Initial commit: Sundaramurugan S Developer Portfolio"
```

### Step 2: Push to GitHub
1. Create a new repository on [GitHub](https://github.com/new) named `portfolio` (or `sundaramurugan.github.io`).
2. Run the following commands:
```bash
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/portfolio.git
git branch -M main
git push -u origin main
```

### Step 3: Enable GitHub Pages
1. Go to your repository on GitHub.
2. Click **Settings** (tab at top).
3. On the left sidebar, click **Pages**.
4. Under **Build and deployment** -> **Source**, select **Deploy from a branch**.
5. Set branch to `main` and folder to `/(root)`.
6. Click **Save**.
7. In about 60 seconds, your portfolio will be live at:
   `https://YOUR_GITHUB_USERNAME.github.io/portfolio/`

---

## 🛠️ Testing & Quality Verification Summary

| Category | Checks Performed | Status |
| :--- | :--- | :---: |
| **HTML5 Validation** | W3C semantic markup, meta tags, ARIA roles, valid document tree | Passed |
| **CSS3 Compatibility** | Modern CSS variables, flexbox, grid, glassmorphism, no horizontal overflow | Passed |
| **Vanilla JavaScript** | Zero console errors, responsive drawer, typing effect, scroll spy, modal controller | Passed |
| **Form Validation** | Name, email regex, subject, min/max message lengths, character counter | Passed |
| **Accessibility** | ARIA labels, focus states, high contrast ratios, `@media (prefers-reduced-motion)` | Passed |
| **Cross-Device Testing** | Tested layouts at 360px, 390px, 768px, 1024px, 1440px | Passed |
| **Relative File Paths** | All image, css, js, and pdf links use clean relative paths for GitHub Pages | Passed |

---

## 📄 License & Attribution

Designed & Developed for **Sundaramurugan S**  
B.Tech Information Technology, Nandha Engineering College.  
Open for academic and personal portfolio use.
