// The pictures of the settings page's made-up videos, drawn for this page.

const DRAWINGS = {
  mountains:
    '<rect width="320" height="180" fill="#f2a65a"/><circle cx="232" cy="62" r="26" fill="#ffe3b0"/><path d="M0 128L70 60l44 40 58-66 92 92 56-34v88H0z" fill="#8a4f7d"/><path d="M172 34l-26 30 18 8 14-12 16 14 12-6z" fill="#fff3e2"/><path d="M0 150l90-40 80 34 70-26 80 30v32H0z" fill="#3b2550"/>',
  synth:
    '<rect width="320" height="180" fill="#1f6f78"/><rect x="34" y="52" width="252" height="92" rx="8" fill="#f1e3c6"/><g fill="#1a2f38"><rect x="50" y="96" width="220" height="38"/></g><g fill="#fff"><rect x="52" y="98" width="28" height="34"/><rect x="82" y="98" width="28" height="34"/><rect x="112" y="98" width="28" height="34"/><rect x="142" y="98" width="28" height="34"/><rect x="172" y="98" width="28" height="34"/><rect x="202" y="98" width="28" height="34"/><rect x="232" y="98" width="36" height="34"/></g><g fill="#e4572e"><circle cx="66" cy="74" r="9"/><circle cx="96" cy="74" r="9"/><circle cx="126" cy="74" r="9"/></g><rect x="164" y="64" width="104" height="20" rx="3" fill="#1a2f38"/>',
  rice:
    '<rect width="320" height="180" fill="#b23a2e"/><ellipse cx="146" cy="112" rx="98" ry="44" fill="#1d1a1a"/><ellipse cx="146" cy="104" rx="84" ry="34" fill="#3a3231"/><rect x="236" y="96" width="84" height="15" rx="7" fill="#1d1a1a"/><circle cx="118" cy="102" r="17" fill="#ffc94d"/><circle cx="118" cy="102" r="7" fill="#fff3cf"/><path d="M150 92q26-14 40 8-22 18-40-8z" fill="#7bb661"/><path d="M110 46q12-14 0-28M146 46q12-14 0-28M182 46q12-14 0-28" stroke="#ffd9cf" stroke-width="5" fill="none"/>',
  saturn:
    '<rect width="320" height="180" fill="#101a3a"/><g fill="#fff"><circle cx="40" cy="30" r="2"/><circle cx="96" cy="70" r="1.5"/><circle cx="280" cy="34" r="2"/><circle cx="256" cy="140" r="1.5"/><circle cx="56" cy="134" r="2"/></g><circle cx="170" cy="92" r="50" fill="#e8b27a"/><path d="M122 82q48 18 96-4M121 100q48 20 98 0" stroke="#c98552" stroke-width="8" fill="none"/><ellipse cx="170" cy="94" rx="92" ry="17" fill="none" stroke="#f4dcc0" stroke-width="6" transform="rotate(-14 170 94)"/>',
  boat:
    '<rect width="320" height="180" fill="#2d7d9a"/><rect y="112" width="320" height="68" fill="#175369"/><path d="M76 118h160l-22 32H98z" fill="#f4efe4"/><path d="M152 24v88H92z" fill="#fff"/><path d="M162 40v72h54z" fill="#f06449"/><path d="M0 156q40-10 80 0t80 0 80 0 80 0" stroke="#5fb3cc" stroke-width="5" fill="none"/>',
};

export const picture = (name) =>
  `<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${DRAWINGS[name]}</svg>`;
