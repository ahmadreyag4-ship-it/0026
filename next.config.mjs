import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const env=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../../.env');
if(fs.existsSync(env))process.loadEnvFile(env);

const isProd=process.env.NODE_ENV==='production';

// سیاست امنیت محتوا (CSP): فقط اسکریپت/استایل هم‌مبدا، مسدودسازی iframe
// بیگانه، بدون object/plugin، بدون فرم برون‌مرزی. inline برای اسکریپت‌های هیدریشن
// Next و استایل‌های درون‌خطی خودِ اپ اجازه است؛ هیچ منبع خارجی مجاز نیست.
const csp=[
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "media-src 'self' data: blob:",
  "frame-src 'self'",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  ...(isProd?["upgrade-insecure-requests"]:[])
].join('; ');

const securityHeaders=[
  {key:'Content-Security-Policy',value:csp},
  {key:'X-Content-Type-Options',value:'nosniff'},
  {key:'X-Frame-Options',value:'SAMEORIGIN'},
  {key:'Referrer-Policy',value:'strict-origin-when-cross-origin'},
  {key:'Permissions-Policy',value:'accelerometer=(), autoplay=(), camera=(), display-capture=(), encrypted-media=(), fullscreen=(self), geolocation=(), gyroscope=(), microphone=(), payment=(), usb=()'},
  {key:'Cross-Origin-Opener-Policy',value:'same-origin'},
  {key:'Cross-Origin-Resource-Policy',value:'same-origin'},
  ...(isProd?[{key:'Strict-Transport-Security',value:'max-age=63072000; includeSubDomains; preload'}]:[])
];

export default {
  poweredByHeader:false,
  reactStrictMode:true,
  experimental:{cpus:2},
  async headers(){return [{source:'/:path*',headers:securityHeaders}];},
  async redirects(){return [];}
};
