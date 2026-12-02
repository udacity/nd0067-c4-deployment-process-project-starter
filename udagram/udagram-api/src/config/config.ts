import * as dotenv from "dotenv";
dotenv.config({ quiet: true });

// ENV variables 
// - AWS_ACCESS_KEY_ID
// - AWS_SECRET_ACCESS_KEY
// Are Also needed

export const config = {
  username: `${process.env.POSTGRES_USERNAME}`,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DB,
  host: process.env.POSTGRES_HOST,
  port: process.env.POSTGRES_PORT ? Number(process.env.POSTGRES_PORT) : 5432,
  aws_region: process.env.AWS_REGION,
  aws_profile: process.env.AWS_PROFILE,
  // AWS SDK v3 needs a plain bucket name; accept an S3 bucket ARN too (arn:aws:s3:::my-bucket)
  aws_media_bucket: process.env.AWS_BUCKET?.replace(/^arn:aws[\w-]*:s3:::/, ""),
  url: process.env.URL,
  jwt: {
    secret: process.env.JWT_SECRET,
  },
};
