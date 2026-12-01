import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { randomUUID } from 'crypto';

// Neon Object Storage — S3-compatible, branches alongside the Postgres
// database. Credentials/endpoint come from the same Neon project as
// DATABASE_URL (see .env.local). Path-style addressing is required: a
// public_read object is served at `${AWS_ENDPOINT_URL_S3}/<bucket>/<key>`,
// not the virtual-hosted `<bucket>.<endpoint>` form the SDK defaults to.
const s3 = new S3Client({
  region: process.env.AWS_REGION,
  endpoint: process.env.AWS_ENDPOINT_URL_S3,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
  },
  forcePathStyle: true,
});

const BUCKET = process.env.S3_BUCKET!;
const MAX_BYTES = 8 * 1024 * 1024; // 8MB
const ALLOWED_TYPES: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
};

export async function uploadPozaFile(
  file: File
): Promise<{ url: string } | { error: string }> {
  const ext = ALLOWED_TYPES[file.type];
  if (!ext) return { error: 'Format neacceptat. Folosește JPG, PNG sau WEBP.' };
  if (file.size > MAX_BYTES) return { error: 'Poza este prea mare (max 8MB).' };
  if (file.size === 0) return { error: 'Fișierul este gol.' };

  const key = `drumuri-acces/${randomUUID()}.${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  await s3.send(
    new PutObjectCommand({
      Bucket: BUCKET,
      Key: key,
      Body: buffer,
      ContentType: file.type,
    })
  );

  // Relies on the bucket's access level being set to `public_read` in the
  // Neon console (S3 ACL/policy calls aren't supported — it's a console/API
  // setting, not something this code can set).
  return { url: `${process.env.AWS_ENDPOINT_URL_S3}/${BUCKET}/${key}` };
}
