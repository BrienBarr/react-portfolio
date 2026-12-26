# Brien Barr's portfolio

The source for <https://brienbarr.github.io/react-portfolio/>. Built with React and Vite.

## Run it

Needs Node 22 (22.22.2 or newer), Node 24 (24.15 or newer), or Node 26 and up.

```bash
npm install
npm start        # local site with live reload
npm test         # run the tests once
npm run build    # production build in build/
npm run preview  # serve the production build
```

## Add a project

1. Put a screenshot in `public/assets/images/`.
2. Add an entry to `src/projects.json`:

   ```json
   {
     "projectName": "Project name",
     "image": "assets/images/screenshot.png",
     "description": "One or two sentences about what it does.",
     "tech": ["React"],
     "deployed": "https://example.com/",
     "repository": "https://github.com/BrienBarr/project"
   }
   ```

   `tech` and `deployed` are optional. The image filename must match exactly, including upper and lower case.
3. Run `npm test`, which checks every entry.

## Edit the content

| To change | Edit |
|---|---|
| Headline, intro, email and profile links | `src/data/profile.js` |
| Timeline and job history | `src/data/experience.js` |
| Skills | `src/data/skills.js` |
| Services and About text | `src/components/Services.jsx`, `src/components/About.jsx` |
| Resume | Replace `src/assets/Brien_Barr-Resume.pdf`, keeping the filename |
| Colors and fonts | `src/styles/tokens.css` |

The tests check some of this wording on purpose, such as the headline, timeline roles and backend skills. If you change those, update the matching test too.

If a job runs past 2026, also update `endYear` in `src/App.jsx`.

## Deploy

```bash
npm run deploy
```

This builds the site and publishes `build/` to the `gh-pages` branch.
