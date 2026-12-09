# UMBI FH Genetic Testing Pilot

An informational prototype for the proposed Familial Hypercholesterolaemia genetic testing pilot at the UKM Medical Molecular Biology Institute. The proposal is subject to UMBI management approval.

## Edit and preview

Run `npm ci` and `npm run dev` from `design/`. Edit the English and Bahasa Melayu copy in `design/src/content/en.ts` and `design/src/content/ms.ts`. The two versions share the enquiry email, telephone number and proposed fee in `design/src/content/site.ts`.

## Build and publish

Run `npm run build` from `design/` to update the repository's `index.html` and `design-assets/`. Commit those outputs with the source changes. GitHub Pages and Vercel both serve the prebuilt files from the repository root, so neither host needs a build command. The prototype uses `noindex, follow` during management review.
