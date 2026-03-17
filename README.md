# Sanket Chounde Portfolio

A modern React + Vite + TailwindCSS portfolio with Framer Motion animations, GitHub project integration, dark mode, and a browser-based admin dashboard for updating profile content.

## Features

- Responsive single-page portfolio with modern UI
- Hero, About, Skills, Projects, Resume, Contact, and Admin sections
- GitHub repositories fetched automatically using the GitHub API
- Skill editing with add, update, and delete support
- Resume upload and download support
- Profile photo update support
- Light and dark theme toggle
- Local admin login using `VITE_ADMIN_PASSWORD`

## Tech Stack

- React
- Vite
- TailwindCSS
- Framer Motion
- Lucide React

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Create your env file:

```bash
Copy-Item .env.example .env.local
```

3. Set your admin password in `.env.local`:

```env
VITE_ADMIN_PASSWORD=your-secure-password
```

4. Start the development server:

```bash
npm run dev
```

## GitHub Integration

- The portfolio fetches repositories from `src/data/defaultProfile.js` using `portfolio.github.username`.
- To change the GitHub account, either edit the username in the default data or update it from the admin dashboard.
- The app calls `https://api.github.com/users/<username>/repos?sort=updated&per_page=100`.
- GitHub API rate limits apply for unauthenticated requests.

## How To Update Resume

- Default resume file: `public/assets/resume/sanket-chounde-resume.docx`
- To replace it in code, overwrite that file and keep the same filename, or update the path in `src/data/defaultProfile.js`.
- To replace it from the UI, open the portfolio, log in through `Admin Login`, and upload a new resume in the `Assets` section.
- Upload a PDF if you want the portfolio to show an inline resume preview.

## How To Update Profile Photo

- Default photo file: `public/assets/images/sanket-profile.png`
- You can also upload a new image from the admin dashboard after logging in.

## How To Update Skills

- Open the admin dashboard after login.
- Add a new skill category item with a name and level.
- Edit existing skills inline.
- Remove outdated skills with the remove action.

## Deployment On Netlify

1. Push the project to a GitHub repository.
2. Open [Netlify](https://www.netlify.com/).
3. Import the repository.
4. Add the environment variable `VITE_ADMIN_PASSWORD`.
5. Netlify will read [netlify.toml](./netlify.toml) automatically.
6. If you want to set it manually:
   Build Command: `npm run build`
   Publish Directory: `dist`
7. Deploy.

## Important For Netlify Admin Login

- Your admin password must also be added in Netlify environment variables.
- Go to Site configuration -> Environment variables.
- Add:

```txt
VITE_ADMIN_PASSWORD=Mastang@1795
```

- After changing environment variables in Netlify, trigger a new deploy.
- Open your admin area at `/admin`.
- Example after deploy: `https://your-site-name.netlify.app/admin`

## Resume Preview

- Resume download is always available.
- Resume preview works directly for PDF files.
- `.docx` resumes are rendered directly inside the portfolio.
- If you upload a different unsupported file type, the download option still remains available.

## Local Run

Use this in PowerShell:

```powershell
npm.cmd run dev
```

## Important Note About Admin Storage

- The current admin dashboard stores changes in browser local storage.
- That means changes stay on the same browser/device only.
- If you want true persistent admin editing from any device, connect this project to Supabase or Firebase next.

## Suggested Next Upgrade

- Supabase Storage for resume and profile photo
- Supabase database tables for skills, profile, and custom projects
- Supabase Auth for secure admin login
