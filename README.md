# React Dayto Project

## Included pages
- Home: interactive Dither Veil portrait. The photo begins as a 1-bit black-and-white dither image; moving the pointer reveals the original colour image with a fading trail.
- Products: original product cards and images.
- Recipes: original recipe cards and images.
- Register and Login: original React Hook Form + Zod validation.
- Photos: photo collection displayed using GridMotion.
- Users: first 15 profiles from DummyJSON displayed with HoloCard.

## Reusable components
- DitherVeil.jsx / DitherVeil.css
- DriftWall.jsx / DriftWall.css
- GridMotion.jsx / GridMotion.css
- HoloCard.jsx / HoloCard.css
- FeatureCard.jsx / FeatureCard.css (new)
- StatsCard.jsx / StatsCard.css (new)

## Run in VS Code
1. Extract the ZIP.
2. Open the `reactdayto_project` folder (the folder that directly contains `package.json`).
3. Open terminal in that folder.
4. Run `npm install`.
5. Run `npm run dev`.

The Dither Veil portrait image is loaded from Unsplash, so an internet connection is needed for that image.


## Additional reusable components
- `Accordion`: interactive FAQ list using `useState`.
- `TestimonialCard`: reusable review card that receives content through props.
- `NewsletterForm`: controlled email form using `useState` and form submit handling.

These are displayed on the Home page. The newsletter form is a front-end demo and does not send or store email addresses.
