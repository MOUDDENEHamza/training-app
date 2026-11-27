# TrainingApp

A training programme app — running, swimming and strength — as an Angular 19 single-page app,
deployed to GitHub Pages.

```
src/    Application source
docs/   Design docs and implementation plans
```

## Prerequisites

- **Node 20+** (developed against 24)

## Development

```bash
npm ci
npm start                                             # http://localhost:4200
npx ng test --watch=false --browsers=ChromeHeadless
npx ng build
```

Pushing to `master` deploys the app to GitHub Pages automatically.
