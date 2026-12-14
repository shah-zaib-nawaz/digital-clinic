import * as Sentry from '@sentry/nextjs';

const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;
const isValidDsn = Boolean(dsn && dsn.startsWith('https://') && !dsn.includes('your-') && !dsn.includes('...'));

if (isValidDsn) {
  Sentry.init({
    dsn,
    tracesSampleRate: 0.1,
    debug: false,
  });
}
