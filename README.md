# Roamline



A responsive outdoor gear storefront built with **Next.js, React, TypeScript and Motion**. The first screen follows a hiker into Portland’s Forest Park. Select the jacket in the photograph to inspect it, or build the entire outfit without leaving the page.

![Roamline desktop storefront with the Ridgeline Shell hotspot and Shop the look action](docs/storefront.jpg)

## From the trail to the bag

| Browse the collection | Inspect the shell | Build a kit |
| :---: | :---: | :---: |
| ![Mobile catalog with filters and comparison controls](docs/catalog.jpg) | ![Ridgeline Shell gallery and sticky size selector](docs/ridgeline.jpg) | ![Three-piece kit with separate size choices](docs/kit.jpg) |

- **Find gear.** Search the eight-product collection, filter by color or size, and share the resulting URL. On mobile, preview the result count before applying filters.
- **Compare options.** Compare up to three products, inspect details in the gallery, change colors, and save favorites to a wishlist.
- **Shop the look.** Choose sizes for the shell and shoes, include or leave out the pack, then add the kit to the bag in one step.
- **Finish a demo order.** Change quantities, undo a removal, and walk through delivery, payment, review, and confirmation.

> This is a front-end portfolio project. Orders, payments, account access, and email flows are simulated. The browser stores demo data, including delivery details. Use fictional information and clear site data to reset the store.

## Run locally

Use Node.js 22.13 or later and npm. No API keys or database setup are required.

```sh
git clone https://github.com/AlgoNest-Labs/Roamline.git
cd Roamline
npm ci
npm run dev
```

Open [the storefront](http://localhost:3000). Try the [catalog](http://localhost:3000/shop), [Ridgeline Shell](http://localhost:3000/product/ridgeline-shell), and [brand story](http://localhost:3000/story).

For a production build, set `NEXT_PUBLIC_SITE_URL` to the deployed origin before running `npm run build`. It defaults to `http://localhost:3000`. Run `npm start` to serve the build locally.

## Design and motion

The interface pairs Anton headings with Manrope body text, forest green navigation, and burnt orange actions. Both fonts are served locally. The campaign uses a separate mobile crop and the footer includes a light and dark theme switch.

- [StoreIntro](components/layout/StoreIntro.jsx) draws the mountain mark on a full page load. Click or tap to skip. The shared layout keeps it from replaying during client-side navigation.
- [RevealGroup](components/ui/RevealGroup.jsx) uses `IntersectionObserver` to reveal cards in sequence as they enter the viewport. Previously viewed rows stay visible when scrolling back.
- Story photos use CSS scroll timelines where supported. The intro and scroll reveals respect reduced motion preferences.
- The [design gallery](http://localhost:3000/design) pairs 65 original reference frames with their corresponding routes for comparison.

## Project structure

| Location | Responsibility |
| --- | --- |
| [app](app) | App Router pages, metadata, structured data, shared styles, loading and error states |
| [components](components) | Store shell, header, navigation, dialogs and shared UI |
| [features](features) | JSX components and state for the catalog, product pages, bag, checkout and account |
| [lib](lib) | TypeScript product data, filtering, price calculations and navigation helpers |
| [public/field](public/field) | Campaign photography, mobile crops, color variants and product imagery |
| [tests](tests) | Unit, browser and accessibility checks |

## Verification

```sh
npm run typecheck
npm test
npm run build
npm run test:e2e
```

The Playwright suite uses installed Google Chrome and starts the production build on port `3187`. Set `PW_CHANNEL` to use another installed Chromium channel. Tests cover desktop and phone layouts, the kit builder, filters, checkout, keyboard focus, motion preferences, and accessibility checks with axe.

## License

[MIT](LICENSE)


