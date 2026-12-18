# Nuxt Minimal Starter

> Imported from `onmax/nuxthub-better-auth-repro` (deleted on 2026-12-18), branch `main` at `a2f3efdbdfb3df9e82084676e8e030763291695d`. Upstream: https://github.com/nuxt-modules/better-auth/issues/294. That repository was a fork of JD Solanki's `jd-solanki/nuxthub-better-auth-repro`, which upstream issues link to and which stays online with newer commits.

1. Create DB on neon
2. Create HyperDrive on CF and pass direct connection string
3. Ensure following env vars in CF build:

```
NUXT_BETTER_AUTH_SECRET=<random 32 character string>
DATABASE_URL=<direct connection string from neon so that migration applies>
```
