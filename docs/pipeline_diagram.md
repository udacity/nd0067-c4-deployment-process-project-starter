# Pipeline Diagram

Overview of the CircleCI pipeline defined in [`.circleci/config.yml`](../.circleci/config.yml).

```mermaid
flowchart LR
    dev(["👩‍💻 Developer<br/>git push"]) --> gh["GitHub repository"]
    gh -- "webhook" --> ci{{"CircleCI<br/>workflow: build-and-deploy"}}

    subgraph BUILD["Job: build (every branch)"]
        direction TB
        b1["Checkout code"] --> b2["Restore node_modules cache"]
        b2 --> b3["Install frontend deps"]
        b3 --> b4["Install API deps"]
        b4 --> b5["Save cache"]
        b5 --> b6["Lint frontend"]
        b6 --> b7["Build frontend (ng build)"]
        b7 --> b8["Build API (tsc + zip)"]
    end

    subgraph DEPLOY["Job: deploy (branch udagram-project only)"]
        direction TB
        d1["Checkout + restore cache"] --> d2["Check AWS credentials are set"]
        d2 --> d3["Set up AWS CLI"]
        d3 --> d4["Install EB CLI"]
        d4 --> d5["Write .elasticbeanstalk/config.yml"]
        d5 --> d6["Verify EB environment is visible"]
        d6 --> d7["Deploy frontend → S3"]
        d7 --> d8["Deploy API → Elastic Beanstalk"]
    end

    ci --> BUILD
    BUILD -- "requires: build ✔" --> DEPLOY

    d7 --> s3[("Amazon S3<br/>static website")]
    d8 --> eb[("Elastic Beanstalk<br/>udagram-api-env")]
    eb --- rds[("Amazon RDS<br/>PostgreSQL")]
```

If any step fails, the job stops and nothing after it runs; `deploy` never starts unless `build` succeeds.

See [Pipeline_description.md](Pipeline_description.md) for a step-by-step explanation.
