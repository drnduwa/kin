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
const ON_DOMAIN = [{ type: 'host', value: '(www\\.)?kinshasaflow\\.online' }];
const KEEP_OLD = 'api/(?:cron|drive-route|flash|fleet|flexpay|payment-callback|whatsapp)(?:/|$)';

/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/', has: ON_DOMAIN, destination: `${NEW_APP}/app.html` },
        { source: `/:path((?!${KEEP_OLD}).+)`, has: ON_DOMAIN, destination: `${NEW_APP}/:path` },
      ],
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
