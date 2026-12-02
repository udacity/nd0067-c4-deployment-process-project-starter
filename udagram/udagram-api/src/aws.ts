import { S3Client, GetObjectCommand, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { config } from "./config/config";

// Credentials are resolved by the default provider chain (env vars, shared profile, instance role):
// https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/setting-credentials-node.html

export const s3 = new S3Client({
  region: config.aws_region,
});

const signedUrlExpireSeconds = 60 * 5;

// Generates an AWS signed URL for retrieving objects
export function getGetSignedUrl(key: string): Promise<string> {
  return getSignedUrl(
    s3,
    new GetObjectCommand({ Bucket: config.aws_media_bucket, Key: key }),
    { expiresIn: signedUrlExpireSeconds }
  );
}

// Generates an AWS signed URL for uploading objects
export function getPutSignedUrl(key: string): Promise<string> {
  return getSignedUrl(
    s3,
    new PutObjectCommand({ Bucket: config.aws_media_bucket, Key: key }),
    { expiresIn: signedUrlExpireSeconds }
  );
}
