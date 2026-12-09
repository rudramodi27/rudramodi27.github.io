# Rudra Modi — Cybersecurity Portfolio (`rudramodi27.github.io`)

Evidence-based, light-theme cybersecurity portfolio built for **SOC Analyst L1 / Junior Cybersecurity Analyst** recruitment on GitHub Pages.

## Structure

```text
├── index.html                           # Main single-page recruiter portfolio
├── projects/
│   ├── netsentinel-siem.html            # NetSentinel SIEM case study
│   ├── honeypot-suite.html              # Honeypot Suite case study (with screenshots)
│   ├── forensiq.html                    # ForensIQ Android DFIR case study
│   └── packet-analysis-tool.html        # Network Packet Analysis Tool case study
├── assets/
│   ├── css/styles.css                   # Modular light-theme stylesheet
│   ├── js/main.js                       # Accessible nav drawer, project filters, year helper
│   └── img/
│       ├── favicon.svg                  # Vector site icon
│       └── projects/honeypot/           # Verified Honeypot Suite dashboard screenshots
├── .nojekyll                            # Clean static asset serving on GitHub Pages
├── robots.txt                           # Search crawler configuration
└── sitemap.xml                          # Canonical sitemap for index + case studies
```

## Maintenance Guide

### 1. Replace or Integrate Resume PDF
1. Place your finalized resume PDF at `assets/docs/Rudra_Modi_Resume.pdf`.
2. In `index.html` (`#resume` section), replace the disabled `PDF Pending Upload` button with:
   ```html
   <a href="./assets/docs/Rudra_Modi_Resume.pdf" target="_blank" rel="noopener noreferrer" class="btn btn--secondary">View Resume (PDF)</a>
   <a href="./assets/docs/Rudra_Modi_Resume.pdf" download class="btn btn--primary">Download Resume</a>
   ```
   Also update the Hero `Download Resume` CTA if you want it to download directly.

### 2. Update Contact Details
Edit `#contact` in `index.html` to replace the pending email notice with your verified `mailto:` link:
```html
<a href="mailto:your-verified-email@domain.com" class="contact-card__value">your-verified-email@domain.com</a>
```

### 3. Update Projects & Case Studies
- Add/edit project cards inside `#projects` in `index.html` using `data-category="soc"`, `"dfir"`, or `"network"`.
- Duplicate one of the files in `projects/` to create a new case study page and add its URL to `sitemap.xml`.

### 4. Add Certifications & Verified Internship Details
- Update `#experience` (Demmisto Technologies internship card) once role, responsibilities, mentor, and completion records are verified.
- Update `#certifications` with verified credential titles, issuing bodies, dates, and verification links.

## Deployment & Rollback (GitHub Pages)

### Local Preview
```bash
py -m http.server 8000
```
Open `http://127.0.0.1:8000` in your browser.

### Publish to GitHub Pages (Manual Approval Required)
Review changes first with `git status` and `git diff`, then commit and push to `main`:
```bash
git add .
git commit -m "Redesign portfolio with light theme and SOC L1 case studies"
git push origin main
```

### Rollback to Previous Version
A local backup branch (`backup-pre-redesign`) and tag (`v1-pre-redesign`) were created before redesign changes:
```bash
git checkout backup-pre-redesign -- index.html
# Or restore full pre-redesign state:
git reset --hard v1-pre-redesign
```
