# UMBI FH Genetic Testing Pilot

An informational prototype for the proposed Familial Hypercholesterolaemia genetic testing pilot at the UKM Medical Molecular Biology Institute. The proposal is subject to UMBI management approval.

## Edit and preview

Run `npm ci` and `npm run dev` from `design/`. The page components and animations are in `design/src/`. Edit the proposed pilot information and contact details in `design/src/content/site.ts`. The enquiry section, button and footer use the main email configured there.

## Build and publish

Run `npm run build` from `design/` to update the repository's `index.html` and `design-assets/`. Commit those outputs with the source changes. GitHub Pages and Vercel both serve the prebuilt files from the repository root, so neither host needs a build command. The prototype uses `noindex, follow` during management review.
