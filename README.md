# UMBI FH Genetic Testing Pilot

An informational frontend prototype for a proposed pilot at the UKM Medical Molecular Biology Institute. The proposal is subject to UMBI management approval.

## Preview

Open `index.html` in a browser or serve this directory with a static HTTP server. The site has no runtime or build dependencies.

## Update the content

- Edit `index.html` for the pilot terms, testing journey, FAQ, contact details and eligibility copy.
- Replace the UMBI and UKM logo placeholders with approved artwork when supplied.
- Confirm the eligibility wording against the UMBI draft flyer when it becomes available.
- Set `contactEmail` in `site-config.js` to the approved pilot enquiry address. While it is empty, the enquiry button opens the contact panel with the published general-enquiries number.
- The number in the brief was `+603-91710415`. This prototype uses the number listed for current general enquiries on [UMBI’s official contact page](https://www.ukm.my/umbi/contact-us/).
- The proposed service page uses `noindex, follow` while it is a management-review prototype. Review this setting if the approved service moves to the official UMBI site.

## Deployment

Import this source repository into Vercel as an **Other** project, with the repository root as the output directory and no build command. For GitHub or Vercel, put `index.html`, the two scripts, the stylesheet and the `assets` folder at the repository root.
