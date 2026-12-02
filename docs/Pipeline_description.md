# Pipeline Description

The CI/CD pipeline runs on **CircleCI** and is defined in [`.circleci/config.yml`](../.circleci/config.yml). Diagram: [pipeline_diagram.md](pipeline_diagram.md).

## Trigger

Every push to GitHub triggers the `build-and-deploy` workflow.

- The **build** job runs on every branch.
- The **deploy** job runs only on the `udagram-project` branch, and only after `build` succeeds.

Both jobs run in the `cimg/node:26.13` Docker image, matching the `"node": ">=26"` engine requirement in both `package.json` files. The `circleci/aws-cli` orb provides the AWS CLI.

## Job 1: `build`

| # | Step | Command | Purpose |
|---|------|---------|---------|
| 1 | Checkout | `checkout` | Clone the commit being built |
| 2 | Restore cache | `restore_cache` | Reuse `node_modules` keyed on both `package-lock.json` checksums |
| 3 | Install frontend deps | `npm run frontend:install` | `npm install` in `udagram-frontend` |
| 4 | Install API deps | `npm run api:install` | `npm install` in `udagram-api` |
| 5 | Save cache | `save_cache` | Store both `node_modules` folders for later runs and the deploy job |
| 6 | Lint frontend | `npm run frontend:lint` | ESLint via `ng lint`; fails the build on lint errors |
| 7 | Build frontend | `npm run frontend:build` | `ng build` → `udagram-frontend/www/` |
| 8 | Build API | `npm run api:build` | `tsc` → `www/`, copy config and `package.json`, zip to `www/Archive.zip` |

An empty `.elasticbeanstalk/` folder is created before the API build because the build script copies it and it is gitignored.

## Job 2: `deploy`

`AWS_DEFAULT_REGION` and `AWS_REGION` are fixed to `us-east-1` in the job.

| # | Step | Purpose |
|---|------|---------|
| 1 | Checkout + restore cache | Same source and dependencies as `build` |
| 2 | Check AWS credentials are set | Fails fast if `AWS_ACCESS_KEY_ID` or `AWS_SECRET_ACCESS_KEY` is missing from the CircleCI project settings |
| 3 | `aws-cli/setup` | Install and configure the AWS CLI for `us-east-1` |
| 4 | Install Elastic Beanstalk CLI | `pipx install awsebcli` and add it to `PATH` |
| 5 | Write EB config | Write `.elasticbeanstalk/config.yml` pointing at application `udagram-api`, environment `udagram-api-env`, artifact `www/Archive.zip`. Written by hand rather than `eb init`, so CI never tries to create the application |
| 6 | Check EB environment is visible | Print the caller identity and confirm `udagram-api-env` exists for it. EB returns an empty list rather than an access error, so this gives a clear failure instead of a later "Environment not Found" |
| 7 | Deploy frontend to S3 | `npm run frontend:deploy`: install, `ng build`, then `bin/deploy.sh` uploads `www/` to the S3 bucket, re-uploads `index.html` with no-cache headers and sets website index/error documents |
| 8 | Deploy API to Elastic Beanstalk | `npm run api:deploy`: build `Archive.zip`, `eb list`, then `eb deploy udagram-api-env` |

## Secrets and configuration

| Where | Variables |
|-------|-----------|
| CircleCI project environment variables | `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY` |
| Elastic Beanstalk environment properties | `POSTGRES_*`, `AWS_REGION`, `AWS_BUCKET`, `JWT_SECRET`, `URL` |

No secrets are stored in the repository.

## Failure behaviour

Each step must succeed for the next to run. If `build` fails (lint error, compile error), nothing is deployed. If the frontend deploy fails, the API is not deployed.
