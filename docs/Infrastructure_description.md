# Infrastructure Description

Udagram is a three-tier application hosted on AWS in the **us-east-1** region. Diagram: [architecture_diagram.md](architecture_diagram.md).

| Tier | What | AWS service |
|------|------|-------------|
| Frontend | Angular / Ionic single-page app | Amazon S3 (static website hosting) |
| API | Node.js / Express REST API | AWS Elastic Beanstalk |
| Database | PostgreSQL | Amazon RDS |
| Media storage | User-uploaded images | Amazon S3 |

## Amazon S3 — frontend hosting

- **Bucket:** `udagrambucket160150164995`
- Holds the compiled frontend (`udagram-frontend/www/`) produced by `ng build`.
- **Static website hosting** is enabled with `index.html` as both the index and the error document. Using `index.html` as the error document lets the Angular router handle deep links such as `/home` on refresh instead of S3 returning `NoSuchKey`.
- Objects are uploaded with `public-read` ACL so browsers can fetch them. The bucket must allow public ACLs / have a public-read bucket policy.
- `index.html` is uploaded with `Cache-Control: max-age=0, no-cache, no-store, must-revalidate` so users always get the latest build; hashed JS/CSS bundles can be cached normally.
- Deployed by [`udagram-frontend/bin/deploy.sh`](../udagram/udagram-frontend/bin/deploy.sh).

## AWS Elastic Beanstalk — API hosting

- **Application:** `udagram-api`
- **Environment:** `udagram-api-env` (URL `udagram-api-env.eba-yb2nshcm.us-east-1.elasticbeanstalk.com`)
- **Platform:** Node.js 26 running on 64-bit Amazon Linux 2023
- Elastic Beanstalk provisions and manages the EC2 instance(s), security group, nginx reverse proxy, health monitoring and logs.
- The app listens on port **8080**; the `Procfile` (`web: npm start`) tells EB how to start it.
- The deployable artifact is `www/Archive.zip` (compiled JS + `package.json` + config) created by `npm run build`.
- The application and environment are created **once, outside CI**. The pipeline only deploys new versions to the existing environment.

### Environment properties (set in the EB environment configuration)

| Variable | Purpose |
|----------|---------|
| `POSTGRES_HOST` | RDS endpoint |
| `POSTGRES_PORT` | Database port (defaults to 5432) |
| `POSTGRES_DB` | Database name |
| `POSTGRES_USERNAME` | Database user |
| `POSTGRES_PASSWORD` | Database password |
| `AWS_REGION` | Region of the media bucket (`us-east-1`) |
| `AWS_BUCKET` | Media bucket name or ARN |
| `JWT_SECRET` | Secret used to sign auth tokens |
| `URL` | Frontend URL (used for logging/CORS reference) |

Secrets are never committed to git. `set_env.sh` holds **placeholder** values for local development only.

## Amazon RDS — database

- **Engine:** PostgreSQL
- Accessed by the API through Sequelize ORM with the `pg` driver.
- Tables: `FeedItem` (caption, image URL, timestamps) and `User` (email, password hash, timestamps). `sequelize.sync()` creates them on API start-up.
- The RDS security group must allow inbound TCP 5432 from the Elastic Beanstalk instances' security group (and from a developer IP only when needed for local work).

## Amazon S3 — media storage

- Bucket name comes from the `AWS_BUCKET` environment variable.
- Stores images uploaded to the feed.
- The API never streams image bytes. It generates **pre-signed GET/PUT URLs** valid for **5 minutes** (`src/aws.ts`), and the browser talks to S3 directly.
- The bucket needs a **CORS configuration** that allows `GET` and `PUT` from the frontend origin.
- The API's IAM identity (EB instance profile or access keys) needs `s3:GetObject` and `s3:PutObject` on this bucket.

## IAM and credentials

| Identity | Used by | Needs |
|----------|---------|-------|
| CI deploy user | CircleCI (`AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY` project env vars) | `s3:PutObject`, `s3:PutObjectAcl`, `s3:PutBucketWebsite` on the frontend bucket; Elastic Beanstalk deploy permissions (create application version, update environment, and the S3/CloudFormation/EC2 access EB uses) |
| EB instance profile | API at runtime | `s3:GetObject`, `s3:PutObject` on the media bucket |
