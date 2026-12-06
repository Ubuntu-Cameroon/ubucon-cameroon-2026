# UbuCon Cameroon 2026

Website for UbuCon Cameroon 2026, the event of the Ubuntu Cameroon Community, held in Yaoundé from September 17 to 19, 2026, co-located with PyCon Cameroon.

The site follows the [Ubuntu design guidelines](https://design.ubuntu.com) and uses [Vanilla Framework](https://vanillaframework.io). It is built with [Astro](https://astro.build) and is available in English and French (translations live in `messages/en.json` and `messages/fr.json`, plus the pages under `src/pages/en/` and `src/pages/fr/`).

This site is adapted from the [UbuCon Korea 2026 website](https://github.com/ubuntu-kr/2026.ubuntu-kr.org). Thanks to the Ubuntu Korea Community.

## Getting started

1. Fork this repository and clone your fork.
2. Install dependencies: `npm ci`
3. Start the dev server: `npm run dev`, then open http://localhost:4321/en/
4. Open a pull request with your changes.

`npm run build` compiles translations, type-checks the project and builds the static site into `dist/`.

## Where things live

- `src/config.ts`: site title, navigation, footer, banner buttons and external links
- `messages/*.json`: interface text in English and French
- `src/data/`: sponsors, patrons and organizing committee
- `src/assets/`: logos and images (Ubuntu Cameroon logos come from [logo-works](https://github.com/Ubuntu-Cameroon/logo-works))

## Contact

Email [contact@ubuntu-cm.org](mailto:contact@ubuntu-cm.org) or post in the [Ubuntu Cameroon category](https://discourse.ubuntu.com/c/community/circles/ubuntu-cm/424) on Ubuntu Discourse.
