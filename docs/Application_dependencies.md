# Application Dependencies

## Runtime and tooling

| Tool | Version | Used for |
|------|---------|----------|
| Node.js | >= 26 (see `.nvmrc`; CI image `cimg/node:26.13`) | Building and running both apps |
| npm | bundled with Node | Package management |
| AWS CLI | v2 (via `circleci/aws-cli` orb) | Uploading the frontend to S3 |
| EB CLI (`awsebcli`) | latest via `pipx` | Deploying the API to Elastic Beanstalk |
| `zip` | system | Packaging the API artifact |

## Frontend — `udagram/udagram-frontend`

Angular 22 + Ionic 9 single-page app.

### Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `@angular/core`, `common`, `compiler`, `forms`, `platform-browser`, `router` | ^22.3.0 | Angular framework |
| `@ionic/angular` | ^9.0.14 | Ionic UI components |
| `ionicons` | ^8.1.1 | Icons |
| `rxjs` | ~7.8.0 | Reactive streams / HTTP |
| `tslib` | ^2.3.0 | TypeScript runtime helpers |
| `zone.js` | ~0.16.0 | Angular change detection |

### Dev dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `@angular/cli`, `@angular/build`, `@angular/compiler-cli` | ^22.3.0 | Build tooling (`ng build`, `ng serve`) |
| `typescript` | ~6.0.2 | Compiler |
| `eslint`, `@eslint/js`, `angular-eslint`, `typescript-eslint` | ^10 / ^22.8 / ^8.74 | Linting (`ng lint`) |
| `vitest`, `jsdom` | ^5.0.0 / ^31.0.0 | Unit tests (`ng test`) |

### Scripts

| Script | Command |
|--------|---------|
| `start` | `ng serve` |
| `build` | `ng build` → `www/` |
| `lint` | `ng lint` |
| `test` | `ng test --watch=false` |
| `deploy` | install, build, then `bin/deploy.sh` (S3 upload) |

## API — `udagram/udagram-api`

Express 5 REST API written in TypeScript.

### Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `express` | ^5.3.0 | HTTP server and routing |
| `cors` | ^2.8.6 | CORS headers |
| `sequelize`, `sequelize-typescript`, `reflect-metadata` | ^6.37.8 / ^2.1.6 / ^0.2.2 | ORM and model decorators |
| `pg` | ^8.23.1 | PostgreSQL driver (RDS) |
| `@aws-sdk/client-s3`, `@aws-sdk/s3-request-presigner` | ^3.1183.0 | Pre-signed S3 URLs for media |
| `bcryptjs` | ^3.0.3 | Password hashing |
| `jsonwebtoken` | ^9.0.3 | JWT auth tokens |
| `email-validator` | ^2.0.4 | Validating registration emails |
| `dotenv` | ^18.0.10 | Loading `.env` locally |

### Dev dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `typescript` | ~6.0.3 | Compiler (`tsc` → `www/`) |
| `ts-node-dev` | ^2.0.0 | Hot-reloading dev server |
| `eslint`, `@eslint/js`, `typescript-eslint` | ^10.16 / ^10.0 / ^8.74 | Linting |
| `@types/*` (`node`, `express`, `cors`, `jsonwebtoken`, `validator`) | various | Type definitions |

### Scripts

| Script | Command |
|--------|---------|
| `dev` | `ts-node-dev` on `src/server.ts` |
| `build` | install, clean, `tsc`, copy config and `package.json`, zip `www/Archive.zip` |
| `start` | `node ./server.js` (run by EB from inside the artifact) |
| `deploy` | build, then `eb deploy udagram-api-env` |

## Root `package.json`

Convenience scripts that run the above from the repo root and are used by CI: `frontend:install|build|lint|test|deploy`, `api:install|build|start|deploy`, and `deploy` (API then frontend).

## External services

| Service | Needed by |
|---------|-----------|
| Amazon RDS (PostgreSQL) | API |
| Amazon S3 (media bucket) | API + browser |
| Amazon S3 (website bucket) | Frontend hosting |
| AWS Elastic Beanstalk | API hosting |
| CircleCI | CI/CD |
