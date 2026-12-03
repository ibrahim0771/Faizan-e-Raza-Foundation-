function svgToDataUri(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const ARTWORK_CERTIFICATE = svgToDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="520" viewBox="0 0 800 520">
  <rect width="800" height="520" fill="#FAFAF6"/>
  <rect x="24" y="24" width="752" height="472" rx="14" fill="#FFFFFF" stroke="#C6A568" stroke-width="3"/>
  <rect x="38" y="38" width="724" height="444" rx="10" fill="none" stroke="#14513D" stroke-width="1.2" stroke-dasharray="6 4"/>
  <circle cx="400" cy="112" r="40" fill="#EFF5EF" stroke="#C6A568" stroke-width="2"/>
  <path d="M400 84 L408 102 L428 102 L412 114 L418 134 L400 122 L382 134 L388 114 L372 102 L392 102 Z" fill="none" stroke="#14513D" stroke-width="2"/>
  <text x="400" y="182" text-anchor="middle" font-family="Georgia, serif" font-size="14" fill="#648B68" letter-spacing="3">FAIZAN-E-RAZA FOUNDATION</text>
  <text x="400" y="224" text-anchor="middle" font-family="Georgia, serif" font-size="30" font-weight="bold" fill="#14513D">Certificate of Distinction</text>
  <text x="400" y="264" text-anchor="middle" font-family="sans-serif" font-size="15" fill="#526259">Awarded for Excellence in Daily Islamic Study &amp; Quiz • Silsila 14</text>
  <line x1="210" y1="322" x2="590" y2="322" stroke="#C6A568" stroke-width="1.5"/>
  <text x="400" y="310" text-anchor="middle" font-family="Georgia, serif" font-size="24" font-style="italic" fill="#26352D">Hafiz Salman Qadri</text>
  <text x="400" y="360" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#78847C">30 Consecutive Sessions • Bahar-e-Shariat Curriculum</text>
  <circle cx="655" cy="400" r="34" fill="#FFEFD7" stroke="#C6A568" stroke-width="2"/>
  <text x="655" y="405" text-anchor="middle" font-family="Georgia, serif" font-size="12" font-weight="bold" fill="#90733B">1ST</text>
  <line x1="120" y1="415" x2="270" y2="415" stroke="#8EAE91" stroke-width="1"/>
  <text x="195" y="434" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#78847C">General Supervisor</text>
</svg>
`);

export const ARTWORK_PRIZE = svgToDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="520" viewBox="0 0 800 520">
  <rect width="800" height="520" fill="#EFF5EF"/>
  <rect x="40" y="40" width="720" height="440" rx="18" fill="#FFFFFF" stroke="#E5EBE5" stroke-width="2"/>
  <circle cx="400" cy="210" r="118" fill="#FAFAF6" stroke="#C6A568" stroke-width="2"/>
  <rect x="275" y="270" width="250" height="34" rx="6" fill="#14513D"/>
  <rect x="295" y="238" width="210" height="34" rx="6" fill="#648B68"/>
  <path d="M360 140 H440 V192 C440 218 422 232 400 232 C378 232 360 218 360 192 Z" fill="#FFEFD7" stroke="#C6A568" stroke-width="3"/>
  <path d="M360 156 H338 C338 182 348 194 360 194" fill="none" stroke="#C6A568" stroke-width="3"/>
  <path d="M440 156 H462 C462 182 452 194 440 194" fill="none" stroke="#C6A568" stroke-width="3"/>
  <circle cx="400" cy="182" r="14" fill="#14513D"/>
  <text x="400" y="362" text-anchor="middle" font-family="Georgia, serif" font-size="22" font-weight="bold" fill="#26352D">Scholarly Reference Set &amp; Honor Shield</text>
  <text x="400" y="394" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#526259">Annual Gathering • Faizan-e-Raza Foundation</text>
</svg>
`);

export function createBookCover(title: string, subtitle: string, accent: 'emerald' | 'sage' | 'gold'): string {
  const bg = accent === 'emerald' ? '#14513D' : accent === 'sage' ? '#648B68' : '#26352D';
  const border = accent === 'gold' ? '#C6A568' : '#C6A568';
  return svgToDataUri(`
  <svg xmlns="http://www.w3.org/2000/svg" width="320" height="448" viewBox="0 0 320 448">
    <rect width="320" height="448" rx="14" fill="${bg}"/>
    <rect x="18" y="18" width="284" height="412" rx="10" fill="none" stroke="${border}" stroke-width="2" stroke-opacity="0.8"/>
    <rect x="28" y="28" width="264" height="392" rx="6" fill="none" stroke="#EFF5EF" stroke-width="0.8" stroke-opacity="0.4"/>
    <circle cx="160" cy="138" r="46" fill="none" stroke="${border}" stroke-width="1.5"/>
    <rect x="128" y="106" width="64" height="64" transform="rotate(45 160 138)" fill="none" stroke="#EFF5EF" stroke-width="1.2" stroke-opacity="0.7"/>
    <text x="160" y="246" text-anchor="middle" font-family="Georgia, serif" font-size="20" font-weight="bold" fill="#FFFFFF">${title}</text>
    <text x="160" y="278" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#EFF5EF">${subtitle}</text>
    <line x1="90" y1="330" x2="230" y2="330" stroke="${border}" stroke-width="1.2" stroke-opacity="0.7"/>
    <text x="160" y="378" text-anchor="middle" font-family="sans-serif" font-size="10" letter-spacing="2" fill="#FFEFD7">FAIZAN-E-RAZA</text>
  </svg>
  `);
}

export function createScholarPortrait(initials: string, tone: 'emerald' | 'sage'): string {
  const bg = tone === 'emerald' ? '#EFF5EF' : '#FAFAF6';
  const ring = tone === 'emerald' ? '#14513D' : '#648B68';
  return svgToDataUri(`
  <svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160">
    <rect width="160" height="160" rx="24" fill="${bg}"/>
    <circle cx="80" cy="80" r="56" fill="#FFFFFF" stroke="${ring}" stroke-width="2.5"/>
    <circle cx="80" cy="80" r="48" fill="none" stroke="#C6A568" stroke-width="1" stroke-dasharray="4 3"/>
    <text x="80" y="90" text-anchor="middle" font-family="Georgia, serif" font-size="30" font-weight="bold" fill="#14513D">${initials}</text>
  </svg>
  `);
}
