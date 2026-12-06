# Deploying the UbuCon Cameroon 2026 website

The site is built with Astro and published to GitHub Pages by
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) on every push to `main`.
It is served at **https://2026.ubuntu-cm.org** (set in [`public/CNAME`](public/CNAME)).

## 1. GitHub Pages setting (once)

In the GitHub repository `Ubuntu-Cameroon/ubucon-cameroon-2026`:

1. Go to **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Under **Custom domain**, enter `2026.ubuntu-cm.org` and save.
4. Once the DNS record below is live and the certificate is issued, tick **Enforce HTTPS**.

## 2. DNS record (once)

Add this record in the DNS zone of `ubuntu-cm.org`:

| Type  | Name (host) | Value / target               | TTL  |
|-------|-------------|------------------------------|------|
| CNAME | `2026`      | `ubuntu-cameroon.github.io.` | 3600 |

Notes:

- The target is the GitHub Pages host of the organization (`<org>.github.io`, lower case), without the repository name.
- Remove any other `A`, `AAAA` or `CNAME` record for `2026.ubuntu-cm.org` first.
- Optional but recommended: verify the domain for the organization
  (**Organization settings → Pages → Add a domain**) so nobody else can claim it on GitHub Pages.
- Check propagation with `dig +short 2026.ubuntu-cm.org CNAME`. It should print `ubuntu-cameroon.github.io.`

## 3. Publishing

```bash
git push origin main
```

The **Deploy to GitHub Pages** workflow builds the site (`withastro/action`) and deploys it
(`actions/deploy-pages`). Follow it in the **Actions** tab. It can also be started by hand
there with **Run workflow**.

## Building locally

```bash
npm ci
npm run build     # output in dist/
npm run preview   # serve dist/ on http://localhost:4321
```

Use Node 22 or newer.
