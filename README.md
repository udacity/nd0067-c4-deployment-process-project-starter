# Udagram — Hosting a Full-Stack Application on AWS

[![CircleCI](https://img.shields.io/badge/CI%2FCD-CircleCI-343434?logo=circleci)](.circleci/config.yml)

Udagram is a simple photo-sharing application. Users can register, log in, browse a feed of images and post new images with a caption.

This project deploys Udagram to AWS and automates the deployment with a CircleCI pipeline:

- **Frontend:** Angular / Ionic single-page app hosted on **Amazon S3** static website hosting
- **API:** Node.js / Express REST API hosted on **AWS Elastic Beanstalk**
- **Database:** PostgreSQL on **Amazon RDS**
- **Media:** uploaded images stored in **Amazon S3** via pre-signed URLs
- **CI/CD:** **CircleCI** builds every push and deploys the `udagram-project` branch

## Live application

**Frontend:** <http://udagrambucket160150164995.s3-website-us-east-1.amazonaws.com>

## Screenshot

![Udagram running on AWS](docs/screenshots/udagram-home.png)

## Documentation

| Document | Contents |
|----------|----------|
| [Architecture diagram](docs/architecture_diagram.md) | High-level overview of the AWS infrastructure |
| [Pipeline diagram](docs/pipeline_diagram.md) | Overview of the CircleCI pipeline |
| [Infrastructure description](docs/Infrastructure_description.md) | RDS, S3, Elastic Beanstalk and IAM setup |
| [Pipeline description](docs/Pipeline_description.md) | Each step of the pipeline explained |
| [Application dependencies](docs/Application_dependencies.md) | Runtime, tooling and package dependencies |

## Project structure

```
.
├── .circleci/config.yml      # CI/CD pipeline
├── docs/                     # Diagrams and documentation
├── package.json              # Root scripts used by the pipeline
└── udagram/
    ├── udagram-api/          # Express API (deployed to Elastic Beanstalk)
    └── udagram-frontend/     # Angular / Ionic app (deployed to S3)
```

## Running locally

Requires Node.js 26 or later (see [`.nvmrc`](.nvmrc)) and a reachable PostgreSQL database.

1. Set the environment variables listed in [`udagram/set_env.sh`](udagram/set_env.sh) with your own values (do not commit real credentials).
2. Install and start the API:
   ```bash
   npm run api:install
   npm run api:start        # http://localhost:8080/api/v0
   ```
3. Install and start the frontend:
   ```bash
   npm run frontend:install
   npm run frontend:start   # http://localhost:8100
   ```
   By default the frontend calls the deployed API. To use your local API, set `apiHost` in `udagram/udagram-frontend/src/environments/environment.ts` to `http://localhost:8080/api/v0`.

## Deployment

Deployment runs automatically from CircleCI on pushes to the `udagram-project` branch. It needs `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY` set as CircleCI project environment variables.

To deploy manually with AWS credentials configured locally:

```bash
npm run deploy             # API to Elastic Beanstalk, then frontend to S3
```

See [Pipeline description](docs/Pipeline_description.md) for details.
