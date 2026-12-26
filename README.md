# kmglobal technologies website

React site built with Vite. Every page is also written out as plain HTML during the build, so search engines can read it.

## Run it on your computer

Needs [Node.js](https://nodejs.org) 22 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

## Put it online

```bash
bash publish.sh "What I changed"
```

This sends your changes to GitHub, and Vercel then rebuilds the live site by itself.

## Change things

| What | Where |
| --- | --- |
| Services, steps, reasons, email, page titles | `src/content.js` |
| Receive form messages directly | `FORM_ENDPOINT` in `src/content.js` |
| Colours, sizes, spacing | top of `src/styles.css` |
| Photos | `PHOTOS` in `src/components/Photo.jsx` |
| Building names in the 3D street | `SHOPS` in `src/scenes/street.js` |
| Logo | `src/components/Logo.jsx` |

## What does what

- **three.js**: the 3D street and building (`src/scenes/street.js`)
- **GSAP**: everything tied to scrolling, and the headline
- **p5.js**: the light sign (`src/scenes/sign.js`)
- **Motion**: menus, buttons, form replies
- **Magic UI**: Animated Beam (Services) and Border Beam (Contact), in `src/components/magicui`, MIT licence
- **Lucide**: icons, ISC licence
- **Unsplash**: photos of people and equipment, free under the Unsplash License. Thanks to Ninthgrid, X (@disruptxn), Ahmed Nasiru, Dimitri Karastelev, Mugabi Owen, Olumuyiwa Sobowale, Andy Brown and Vitaly Gariev.
