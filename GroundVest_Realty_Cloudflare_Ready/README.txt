GROUNDVEST REALTY — CLOUDFLARE STATIC WEBSITE PACKAGE

CONTENTS
- index.html: GroundVest Realty website pages and enquiry form
- styles.css: responsive visual styling
- script.js: navigation and enquiry submission
- assets/favicon.svg: GroundVest browser icon

DEPLOYMENT
Upload the contents of this folder as a new deployment to the existing Cloudflare Worker named groundvest-realty. Keep the existing Worker and Production environment. Do not create a new Worker.

ENQUIRY FORM
The form submits to the existing GroundVest Enquiries API Worker:
https://groundvest-enquiries-api.ridakinwande08.workers.dev/api/enquiries
It expects the API Worker to remain active, with its D1 database binding named DB and its allowed-origin list including:
- https://groundvestgroup.com
- https://www.groundvestgroup.com

The API Worker stores submissions in its D1 enquiries table. This static website package does not contain API credentials or administrator access details.

WEBSITE CONTENT
- Public-facing brand is GroundVest Realty.
- CAC-pending/legal-name wording and the sample-contact placeholder have been removed.
- Contact email is info@groundvestgroup.com.
- Portfolio is marked Coming Soon; no unverified listings or property photographs are presented.
- Existing architectural illustration and responsive layout are retained.

AFTER DEPLOYMENT
Test the website on both the root domain and www domain. Submit one clearly labelled test enquiry and check the existing D1 enquiries table in Cloudflare to confirm it was stored. Remove the test record if desired.
