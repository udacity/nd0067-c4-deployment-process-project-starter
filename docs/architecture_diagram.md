# Architecture Diagram

High-level overview of the AWS infrastructure that hosts Udagram.

```mermaid
flowchart LR
    user(["👤 User<br/>(browser)"])

    subgraph AWS["AWS Cloud — us-east-1"]
        direction LR

        subgraph S3Web["Amazon S3 — static website hosting"]
            fe["Frontend bucket<br/>udagrambucket160150164995<br/>(Angular / Ionic build: index.html, JS, CSS)"]
        end

        subgraph EB["AWS Elastic Beanstalk"]
            api["Environment: udagram-api-env<br/>Node.js 26 on Amazon Linux 2023<br/>Express REST API :8080<br/>/api/v0/feed · /api/v0/users"]
        end

        subgraph RDS["Amazon RDS"]
            db[("PostgreSQL<br/>tables: FeedItem, User")]
        end

        subgraph S3Media["Amazon S3 — media"]
            media["Media bucket (AWS_BUCKET)<br/>uploaded feed images"]
        end
    end

    user -- "1. HTTP GET site" --> fe
    user -- "2. REST calls (JSON + JWT)" --> api
    api -- "3. SQL via Sequelize (pg)" --> db
    api -- "4. Generates pre-signed URLs" --> media
    user -- "5. PUT / GET image via pre-signed URL" --> media
```

## How a request flows

1. The browser loads the single-page app from the **S3 static website** endpoint.
2. The SPA calls the **Elastic Beanstalk** API (`apiHost` in `environment.prod.ts`) for login, registration and the feed.
3. The API reads and writes users and feed items in **RDS PostgreSQL**.
4. For images, the API returns short-lived (5 minute) **pre-signed S3 URLs**.
5. The browser uploads and downloads images **directly to/from the media bucket**, so image bytes never pass through the API.

See [Infrastructure_description.md](Infrastructure_description.md) for details on each service.
