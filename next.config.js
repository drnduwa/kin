const withPWA = require('@ducanh2912/next-pwa').default({
  dest: 'public',
  register: true,
  skipWaiting: true,
  importScripts: ['/firebase-messaging-sw.js'],
});

// kinshasaflow.online now shows the new Kinshasa Flow app, which runs on Cloud Run in this same Firebase project.
// The old site stays reachable at its own App Hosting address (…hosted.app), because these rules only apply to the domain.
// The old payment, WhatsApp and cron routes stay here, so FlexPay, WhatsApp and the scheduler keep reaching the old code.
const NEW_APP = 'https://kinshasa-flow-196367644911.europe-west1.run.app';
// App Hosting may pass the visitor's domain in Host or in X-Forwarded-Host, so both are checked.
const DOMAIN = '(www\\.)?kinshasaflow\\.online(:\\d+)?';
const ON_DOMAIN_WAYS = [[{ type: 'host', value: DOMAIN }], [{ type: 'header', key: 'x-forwarded-host', value: DOMAIN }]];
const KEEP_OLD = 'api/(?:cron|drive-route|flash|fleet|flexpay|payment-callback|whatsapp|kf-host)(?:/|$)';

/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return {
      beforeFiles: ON_DOMAIN_WAYS.flatMap(has => [
        { source: '/', has, destination: `${NEW_APP}/app.html` },
        { source: `/:path((?!${KEEP_OLD}).+)`, has, destination: `${NEW_APP}/:path` },
      ]),
    };
  },
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'api.qrserver.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'firebasestorage.googleapis.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'maps.googleapis.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'media.istockphoto.com',
        port: '',
        pathname: '/**',
      }
    ],
  },
};

module.exports = withPWA(nextConfig);
