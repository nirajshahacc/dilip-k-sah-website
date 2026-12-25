# Dilip Kumar Sah — Academic Portfolio

A responsive academic portfolio website built with **HTML5, CSS3 and vanilla JavaScript**.

No Node.js, npm, React, Next.js, build tools or package installation are required.

## 1. Folder structure

```text
dilip-kumar-sah-html/
├── index.html
├── about.html
├── research.html
├── publications.html
├── publication.html
├── teaching.html
├── collaborations.html
├── contact.html
├── robots.txt
├── sitemap.xml
├── README.md
├── css/
│   └── style.css
├── js/
│   ├── data.js
│   ├── main.js
│   └── publications.js
└── assets/
    ├── favicon.svg
    └── images/
        └── portrait-placeholder.svg
```

## 2. Open the website in VS Code

1. Extract the ZIP file.
2. Open VS Code.
3. Select **File → Open Folder**.
4. Select the extracted `dilip-kumar-sah-html` folder.
5. Install the VS Code extension **Live Server** by Ritwick Dey (if it is not already installed).
6. Right-click `index.html` and choose **Open with Live Server**.

The website should open in your browser. You do not need to run `npm install`.

You can also double-click `index.html` to open it directly, but Live Server is recommended for development.

## 3. Replace the portrait

1. Put the real portrait in `assets/images/`.
2. Name it `dilip-kumar-sah.jpg`.
3. The site will display that image automatically. If the file is absent, the built-in SVG placeholder is shown.

Use a clear portrait crop, ideally 4:5 ratio. Do not rename a PNG to JPG without converting it.

## 4. Update academic information

Edit `js/data.js`.

- Update the profile information in `profile`.
- Add verified academic profile URLs in `profile.profiles`.
- Update the collaborators array only after confirming names and roles.
- Update publication records in `publications`.

Publication records currently contain information supplied for the project. Several titles have incomplete metadata or statuses that need confirmation. Do not mark a manuscript as published until the journal record, DOI and publication details are verified.

## 5. Add or update a publication

Each item in `window.SITE_DATA.publications` uses:

- `id`: unique short identifier used by the detail page.
- `title`: full research title.
- `authors`: complete author list.
- `journal`: journal name.
- `year`, `volume`, `issue`, `pages`, `doi`: bibliographic metadata.
- `status`: visible status label.
- `statusKey`: one of `accepted`, `review`, `editor`, `progress`.
- `subject`: research subject used by filters.
- `description`: record description.
- `note`: verification note.
- `verified`: whether bibliographic information has been verified.

Only enter values supported by journal or publisher records.

## 6. Contact form

The contact form is currently a front-end demonstration. It does not send messages.

Before launch, connect it to a form provider or a server-side endpoint, and add an official institutional email address. Never publish a guessed email address.

## 7. Deployment

This is a static website and can be hosted on GitHub Pages, Netlify, Cloudflare Pages or another static hosting provider.

For `dilipksah.com.np`:
1. Create a GitHub repository and upload the project files.
2. Connect the repository to a static hosting provider.
3. Add the custom domain in the hosting dashboard.
4. Configure the DNS records supplied by that provider at your domain registrar.
5. Enable HTTPS.
6. Confirm the canonical URLs and sitemap after the site is live.
7. Submit `https://dilipksah.com.np/sitemap.xml` to Google Search Console.

## 8. Accuracy and privacy

- No birth date, age, awards or unverified degrees are invented.
- Appointment date is described as since 2021 BS; exact date remains to be verified.
- Specific teaching courses are not represented as confirmed courses taught.
- Research collaborators' formal roles and profile links need confirmation.
- Publication status and bibliographic details must be checked before public launch.
- Add only contact information that is approved for public display.

## 9. Technology

- HTML5
- CSS3
- Vanilla JavaScript

The project uses no external JavaScript framework or package dependency.
