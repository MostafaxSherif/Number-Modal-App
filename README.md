# Number Details Modal | Angular

An Angular 19 interface for displaying number/account details and a related history table, with Arabic and English layout support.

## Highlights

- Number details modal, header, footer and table components.
- RxJS services separate language and number data from presentation.
- Arabic defaults to RTL; English uses LTR.
- Language preference is persisted in browser local storage.
- Demo account/table data is supplied through local mock observables.

## Run locally

Install Node.js compatible with the repository's Angular 19 toolchain, then:

```bash
npm install
npm start
```

The Angular development server normally runs at `http://localhost:4200`.

| Command | Purpose |
| --- | --- |
| `npm start` | Angular development server |
| `npm run build` | Build the application |
| `npm run watch` | Development build in watch mode |
| `npm test` | Configured Karma/Jasmine runner; requires a browser |

## Source map

- `src/app/components/` — number modal, header, footer and table.
- `src/app/services/number.service.ts` — mock details, rows and pagination metadata.
- `src/app/services/language.service.ts` — language state, document direction and persistence.
- `src/app/models/` — data interfaces.
- `angular.json` — Angular build configuration.

## Current scope

The number service uses mock data. Pagination metadata and API-shaped observables are demonstration foundations, not evidence of a live paginated backend. SSR configuration is present; deployment and runtime behavior should be verified in the intended environment.
