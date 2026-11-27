# Samisthi Aranya Resorts

Website for **Samisthi Aranya Resorts**, a retreat on the edge of the Nallamala forest near Mannanur, on the Srisailam highway in Telangana. _Breathe Nallamala. Where Nature Meets Luxury._

Hosted free on Google's Firebase Hosting as a static site; the only running cost is the domain name.

It is one long page: the resort, rooms and rates, experiences, the jungle safari and nearby places, a gallery, celebrations, FAQs and contact. Guests reach the resort team by phone or WhatsApp. **The site takes no bookings and no payments, and shows no live availability.** The availability form only writes a WhatsApp message for the guest to send.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router), React 19 and TypeScript
- [Tailwind CSS](https://tailwindcss.com) 4, with the design tokens in `src/app/globals.css`
- `next/font` for Bodoni Moda (headlines and wordmark) and Jost (text and spaced capitals)
- [lucide-react](https://lucide.dev) icons
- ESLint 9, Prettier, Playwright and axe-core for checks

Every page is exported as plain static files (`out/`), so the site needs no server and can be hosted for free. The only code that runs in the browser is the header, the booking form, dialog and bars, the photo viewers, the scroll effects and the small weather note.

## Getting started

You need Node 20.9 or newer (`.nvmrc` pins the version CI uses).

```bash
npm install
npm run dev        # http://localhost:3000
```

| Command             | What it does                                             |
| ------------------- | -------------------------------------------------------- |
| `npm run dev`       | Development server                                       |
| `npm run build`     | Production build                                         |
| `npm run start`     | Serve the static export in `out/`                        |
| `npm run lint`      | ESLint                                                   |
| `npm run format`    | Format everything with Prettier (`format:check` to test) |
| `npm run typecheck` | Generate Next's types, then run the TypeScript compiler  |
| `npm run test:e2e`  | Build, then run the browser and accessibility tests      |
| `npm run check`     | Everything CI runs, in order                             |

The first time you run the browser tests, install the browser with `npx playwright install chromium`.

## Updating content

Everything a guest reads lives in `src/data/`, so details can change without touching the components.

| File            | Holds                                                                                        |
| --------------- | -------------------------------------------------------------------------------------------- |
| `resort.ts`     | Name, taglines, phone and WhatsApp, WhatsApp messages, map link, stay times, event pricing   |
| `rooms.ts`      | Room categories, counts, AC and Non-AC rates, descriptions and photos                        |
| `facilities.ts` | Pool, lawns, safari, rain dance, restaurant and the other facilities                         |
| `nearby.ts`     | Nearby places and their directions links                                                     |
| `faq.ts`        | Questions and answers. Rates and totals are pulled in from `rooms.ts`                        |
| `gallery.ts`    | Which photos appear in the gallery, in order                                                 |
| `highlights.ts` | The 'Made for gathering' tiles: corporate, get-togethers, events, play area, family, gardens |
| `photos.ts`     | Every photograph with its alt text and caption                                               |

The resort-wide totals, **24 rooms** for up to **68 guests**, are the owner's figures and live in `rooms.ts` as `TOTAL_ROOMS` and `TOTAL_GUESTS`. The number of rooms in each category is deliberately not published. The room types offered in the availability form come from `rooms.ts` too.

To add a photo, resize it to about 2000px on the long edge, strip its location metadata, and put it in `src/assets/photos/`. Import it in `photos.ts` with a description for the alt text, then reference it where it belongs. Images imported this way get their dimensions and a blur placeholder automatically, and Next serves them as AVIF or WebP at the right size.

## Design

**Safari Olive & Brass.** The colours were sampled from the resort's own photographs: the olive of its lawns and hills and the brass gold of its badge. Every surface is a rich olive ground with cream type. The layout follows luxury hotel sites: a centred wordmark between split navigation, an untinted hero photograph with the availability form resting on its edge, large alternating room rows, sharp corners, hairline rules and generous space.

| Token         | Hex       | Used for                                  |
| ------------- | --------- | ----------------------------------------- |
| `olive`       | `#4A4A22` | Main ground                               |
| `olive-deep`  | `#2F2F15` | Alternate sections, booking bars, dialogs |
| `olive-night` | `#23230F` | Footer                                    |
| `cream`       | `#F4ECD8` | Text and headings                         |
| `cream-soft`  | `#D8CFB2` | Secondary text                            |
| `brass`       | `#D9B25E` | Buttons, rules, icons                     |
| `brass-light` | `#E2C27A` | Labels and accents                        |
| `bark`        | `#2A2810` | Text on brass buttons                     |

Contrast ratios are noted next to the tokens in `globals.css`, and the axe scan in the test suite keeps them honest. Large figures such as prices and the phone number use the `figures` class, which picks a sturdier optical size of Bodoni so its hairlines stay visible on the dark ground.

The full badge (`src/assets/brand/`) appears in the footer as a framed crest; the header uses a text wordmark because the badge's detail is lost at small sizes.

Motion is limited to short fade-ins and slow image zooms. Fade-ins start before a section arrives, and anything reached from the menu appears at once. Everything respects the reduced-motion setting.

## Booking flow

- The **Check availability** buttons open a dialog with check-in, check-out, guests and room type.
- On large screens the same form rests on the edge of the hero photograph, and again in a bar that slides up from the bottom once the hero has scrolled away.
- On phones a bar pinned to the bottom always offers **Call**, **WhatsApp** and **Book**.
- Sending opens WhatsApp with a message such as _"I'd like to check availability for the Suite from 12 Dec 2026 to 13 Dec 2026 (1 night) for 2 guests."_ Nothing is stored or sent anywhere else.

## Quality checks and workflow

GitHub Actions (`.github/workflows/ci.yml`) runs on every push to `master` and every pull request:

1. **Lint, types and build**: ESLint, Prettier check, TypeScript, production build
2. **Browser tests**: Playwright on a desktop and a phone profile. They cover the booking form, photo viewers, gallery, FAQ, menus and links, plus an axe accessibility scan of every page

Work happens on `master`. Each phase goes into `main` through a pull request once CI is green, and `.github/workflows/deploy.yml` publishes `main` to Firebase Hosting.

## Performance notes

Measured with Chrome's CPU slowed four times: the hero paints at about one second, and scrolling the whole page produces no long main-thread tasks. Measure the hosted site, not `localhost`, for representative Lighthouse numbers.

## Hosting: Firebase (free) and your own domain

The site is a static export, so Firebase Hosting's free **Spark** plan serves it with no subscription and no card: 10 GB of storage and about 360 MB of traffic a day, which is several hundred visits a day. Photos are resized into WebP at build time (`scripts/optimize-images.mjs`), so there is no image server to pay for. If traffic ever outgrows the free quota, the same `out/` folder can move to Cloudflare Pages, which is also free.

### One-time setup

1. **Create the Firebase project.** Sign in at [console.firebase.google.com](https://console.firebase.google.com) with the resort's Google account, click **Add project** and name it, for example, `samisthi-aranya`. Turn off Google Analytics when asked. Note the project id it shows (for example `samisthi-aranya` or `samisthi-aranya-1a2b3`).
2. **Turn on Hosting.** In the project, open **Build → Hosting → Get started** and click through; no files need uploading here.
3. **Create a deploy key.** Open **Project settings (gear) → Service accounts → Generate new private key**. A JSON file downloads. Keep it private.
4. **Give GitHub the key.** In the GitHub repository, open **Settings → Secrets and variables → Actions**:
   - **Secrets → New repository secret:** name `FIREBASE_SERVICE_ACCOUNT`, value: paste the whole JSON file.
   - **Variables → New repository variable:** `FIREBASE_PROJECT_ID` = your project id.
   - **Variables → New repository variable:** `SITE_URL` = `https://<project-id>.web.app` for now, and later your own domain.
5. **Deploy.** Open **Actions → Deploy to Firebase Hosting → Run workflow** (or merge anything into `main`). The site appears at `https://<project-id>.web.app`.

### Your own domain

`aranyaresort.com` belongs to another business (it redirects to aranyalodge.com), so choose a free name such as `samisthiaranya.com`.

1. Buy the domain from any registrar (Cloudflare Registrar, GoDaddy, Namecheap, Hostinger). Turn on auto-renew.
2. In Firebase, open **Hosting → Add custom domain**, enter the domain, and add the TXT and A records Firebase shows at your registrar's DNS settings. Firebase issues the HTTPS certificate itself, usually within a few hours.
3. Change the GitHub variable `SITE_URL` to `https://samisthiaranya.com` and run the deploy workflow again, so canonical links, the sitemap and social previews use the new address.
4. Submit `https://samisthiaranya.com/sitemap.xml` in Google Search Console, and keep the Google Business Profile's name, phone number and website identical to the site's.

Once Firebase is live, delete the old Vercel project so only one copy of the site exists.

## Still needed from the owner

- **Photos of the rain dance, restaurant, conference hall and a daytime pool.** These facilities are currently described without their own photographs.
- **Postal address line.** Optional. Set `postalAddress` in `src/data/resort.ts` to show it in the contact section.
- **Social links.** Add them to `socialLinks` in `src/data/resort.ts`. Nothing is shown while the list is empty.
- **Nearby pin names.** Srisailam Dam View Point, the Amrabad safari gate and Octopus View Point have not been checked against their Google Maps pins yet. No distances or drive times are shown until they are measured from a route source.
