# Rishita Tammana — Developer Portfolio

A responsive dark-themed personal portfolio built with React, Vite and Tailwind CSS v4.

## Run locally

1. Install Node.js (LTS).
2. Open this folder in VS Code / terminal.
3. Run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local URL printed by Vite.

## Personalize before publishing

- **Profile photo:** The hero uses `public/rishi pic.jpeg`. To change it, replace that image and update the `src` on `.profile-photo` in `src/App.jsx`.

  ```jsx
  <img className="profile-photo" src="/your-photo.jpg" alt="Rishita Tammana" />
  ```

  The `.profile-photo` styles in `src/index.css` crop the image to fit the portrait frame.
- **Email:** Replace `rishita.tammana@example.com` in `src/App.jsx` with your real professional email.
- **LinkedIn:** Replace `https://www.linkedin.com/` with your profile URL.
- **Resume:** Add your PDF as `public/resume.pdf` and add a link such as `<a href="/resume.pdf" download>Download resume</a>` where you want it.
- **Project links:** Add your GitHub repository URLs to the project cards when ready. No repository links have been guessed.
- **Dates/details:** Review the internship dates and descriptions to ensure they match your certificates and experience.

## Deploy on Vercel

Push this folder to a GitHub repository, import the repository at https://vercel.com, and use the defaults:
- Build command: `npm run build`
- Output directory: `dist`

## Accuracy notes

The project descriptions and experience summaries are based on information shared in the conversation. Add exact dates, public demo URLs, repository links, contact details and your photo before sharing the portfolio with recruiters.
