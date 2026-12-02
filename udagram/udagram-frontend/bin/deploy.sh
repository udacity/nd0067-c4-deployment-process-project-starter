aws s3 cp --recursive --acl public-read ./www s3://udagrambucket160150164995/
aws s3 cp --acl public-read --cache-control="max-age=0, no-cache, no-store, must-revalidate" ./www/index.html s3://udagrambucket160150164995/
# Single-page app: serve index.html for unknown paths (e.g. /home on refresh)
# so the Angular router handles them instead of S3 returning NoSuchKey.
aws s3 website s3://udagrambucket160150164995/ --index-document index.html --error-document index.html
