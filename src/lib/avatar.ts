// Generates a modern gradient SVG data-URL avatar using the first two letters of a name or society

const PALETTES = [
  ['#4F46E5', '#7C3AED'], // Indigo to Violet
  ['#2563EB', '#38BDF8'], // Blue to Sky
  ['#059669', '#10B981'], // Emerald
  ['#D97706', '#F59E0B'], // Amber
  ['#DC2626', '#F43F5E'], // Red to Rose
  ['#7C3AED', '#EC4899'], // Violet to Pink
  ['#0284C7', '#06B6D4'], // Sky to Cyan
  ['#8B5CF6', '#6366F1'], // Purple to Indigo
  ['#0F172A', '#334155'], // Slate dark
  ['#9333EA', '#C084FC'], // Deep purple to light
];

function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

export function getInitials(name: string): string {
  if (!name) return 'IE';
  // Strip special characters like '.' and trim
  const clean = name.replace(/[^a-zA-Z\s]/g, ' ').trim();
  const parts = clean.split(/\s+/).filter(Boolean);

  if (parts.length >= 2) {
    // If first part is a single letter (e.g. "P. Varthini" or "S. S. Pranava"),
    // get the main name's letter or first two significant letters
    const letters = parts.map(p => p[0]).join('');
    return letters.slice(0, 2).toUpperCase();
  } else if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

export function getAvatarDataUrl(name: string, society?: string): string {
  const initials = getInitials(name);
  const hash = hashString(name + (society || ''));
  const [color1, color2] = PALETTES[hash % PALETTES.length];

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${color1}" />
      <stop offset="100%" stop-color="${color2}" />
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="30%" r="70%">
      <stop offset="0%" stop-color="rgba(255,255,255,0.25)" />
      <stop offset="100%" stop-color="rgba(0,0,0,0.4)" />
    </radialGradient>
  </defs>
  <rect width="400" height="400" fill="url(#grad)" />
  <rect width="400" height="400" fill="url(#glow)" />
  <text x="50%" y="48%" text-anchor="middle" dominant-baseline="central" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" font-weight="700" font-size="130" fill="#FFFFFF" letter-spacing="4">
    ${initials}
  </text>
  ${society ? `<text x="50%" y="78%" text-anchor="middle" dominant-baseline="central" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-weight="600" font-size="20" fill="rgba(255,255,255,0.75)" letter-spacing="3">IEEE ${society.toUpperCase()}</text>` : ''}
</svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
