# Deploying the UbuCon × PyCon Cameroon 2026 website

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

## Protecting the main branch (once)

Every push to `main` is published, so changes should go through a pull request that builds first.
The [`CI`](.github/workflows/ci.yml) workflow builds the site for every pull request to `main`
and every push to another branch.

In the GitHub repository, go to **Settings → Branches → Add branch ruleset** (or **Add classic branch protection rule**):

1. **Branch name pattern / target:** `main`.
2. Tick **Require a pull request before merging**.
3. Tick **Require status checks to pass**, then add the check **Build** (from the `CI` workflow).
   The check only appears in the list after the workflow has run once, for example on a test pull request.
4. Tick **Block force pushes** (in classic rules: leave **Allow force pushes** unticked).
5. Optionally tick **Restrict deletions**, then save.

Then work on a branch, push it, open a pull request to `main`, and merge once the **Build** check is green.

## Building locally

```bash
npm ci
npm run build     # output in dist/
npm run preview   # serve dist/ on http://localhost:4321
```

Use Node 22 or newer.
