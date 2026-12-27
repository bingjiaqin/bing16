// All VITE_* values are public and fixed at build time.
const env = import.meta.env;
const origin = value => value.replace(/\/+$/, '');
const originalImages = 'https://lsky.remnants.cc:2096';
export const site = {
  home: origin(env.VITE_SITE_URL || 'https://remnants.cc'),
  api: origin(env.VITE_API_URL || 'https://blog.remnants.cc:2096'),
  images: origin(env.VITE_IMAGE_URL || originalImages),
  fallback: origin(env.VITE_IMAGE_FALLBACK_URL || 'https://lskyv4.remnants.cc:2096'),
  email: env.VITE_CONTACT_EMAIL || 'admin@remnants.cc',
  bilibili: env.VITE_BILIBILI_URL || 'https://space.bilibili.com/8689516',
  owner: env.VITE_GITHUB_OWNER || 'bingjiaqin',
};
export const gitalkOptions = {
  owner: site.owner,
  admin: [site.owner],
  repo: env.VITE_GITHUB_REPO || 'bing16',
  proxy: env.VITE_GITALK_PROXY || 'https://cors-server-bingjiaqins-projects.vercel.app/github_access_token',
  clientID: env.VITE_GITALK_CLIENT_ID || 'bd70159022856152eba3',
  distractionFreeMode: false,
};

// Keep historical content files compatible when the image host changes.
export function imageUrl(src = '') {
  return src.startsWith(originalImages + '/') ? site.images + src.slice(originalImages.length) : src;
}
export function fallbackUrl(src) {
  const primary = imageUrl(src);
  return primary.startsWith(site.images + '/') ? site.fallback + primary.slice(site.images.length) : primary;
}
export function onImageError(event) {
  const img = event.currentTarget;
  const next = fallbackUrl(img.src);
  if (next !== img.src) img.src = next;
}
