# Treasure’s House Limited — website concept

Responsive static HTML/CSS/JavaScript sales concept. No backend, package installation or build step is required.

## Preview

Run `python -m http.server 8080` in this folder and open `http://localhost:8080`. Use an HTTP server for the optional Three.js module.

## Deploy to Render

Push these files to a Git repository and create a Render Static Site. Use the repository root, leave the build command empty and set the publish directory to `.`. The included `render.yaml` also describes the static site. Deployment is not performed by this sample.

## Replace before production

- `content.js`: approved services, project descriptions, locations, image paths, phone and WhatsApp numbers. Numbers are intentionally null. Set WhatsApp using an international number.
- `index.html`: approved company story, capabilities, approach, actual office address/email, verified testimonials, logo, metadata and domain. Set `og:image` to an absolute deployed URL for reliable social sharing.
- `assets/favicon.svg`: concept favicon; replace with approved branding.
- `assets/hero.webp`: optimized AI-generated illustrative photograph, repeated/cropped intentionally across the concept portfolio and gallery. Replace each example with separately approved actual project photography. The image is not evidence of completed work.
- `styles.css`: palette, typography, layout and motion. Google Fonts is optional and falls back to system fonts.
- `scene.js`: pinned Three.js version from jsDelivr, with graceful WebGL/network failure handling. Vendor this dependency and fonts locally if third-party requests must be avoided.

All proposed services, capabilities and fictional projects are labelled. No client identities, credentials, statistics or past deliveries are asserted. Testimonials are reserved for verified content.

## Quotation integration

`app.js` listens to `#quote-form`. It validates required fields, email, preferred date and attachments (PDF/JPG/PNG, maximum 10 MB combined), then displays an escaped local preview. It never sends data, stores personal information or uploads files. Replace this handler with an approved submission endpoint; implement server-side validation, file security, consent and actual delivery states when adding a backend. Do not report success until delivery is confirmed.

## Interactions and accessibility

Desktop scroll-linked horizontal projects; native swipe on smaller screens or reduced motion; previous/next controls; project and service dialogs; gallery lightbox; mobile navigation; magnetic buttons; subtle card tilt; reveal/parallax; optional 3D architectural frame. Semantic landmarks, labelled fields, visible keyboard focus, native modal focus handling and reduced-motion support are included.

Verified in headless Edge using Playwright at viewport widths 360, 390, 768 and 1440: no horizontal page overflow; project dialogs, demo quotation preview, contact placeholders, mobile navigation and reduced-motion mode passed. No JavaScript runtime errors were observed. `desktop-preview.png` and `mobile-preview.png` capture the initial page. These are browser emulation checks, not physical Android device tests.

## Image generation provenance

Built-in imagegen tool. Final web asset: `assets/hero.webp`; original: `assets/hero.png`.

Prompt: “Use case: photorealistic-natural. Asset type: premium Ugandan construction company website hero photograph. Create a wide cinematic architectural photograph of a handsome modern two-storey commercial building under final stages of construction in northern Uganda. Warm terracotta brick, raw concrete columns, tall dark glass, clean angular flat roof and cantilever, scaffolding on one side, red earth foreground, tropical green trees in background, hazy warm late afternoon sky. Two small Ugandan Black African engineers in white hard hats and orange safety vests examining the building at lower right, authentic East African environment. Building fills frame, shot from ground looking slightly upward. Sophisticated architectural magazine photography, subdued earthy colors, sunlit highlights, crisp detail. No words, no signs, no watermark. Landscape 1536x1024. This is illustrative fictional construction, not a real project.”


## Acceptance checks before handover

Preview the site over HTTP and verify navigation, responsive layout and the optional Three.js experience. Confirm approved company details and ensure placeholder contact values are replaced before production. Check that enquiry links reach the intended recipient.
