export type P = { x: number; y: number; s?: number; skin: string; hair: string; shirt: string; pants?: string; cls?: string; tie?: string; headset?: boolean; long?: boolean };
/** Flat SVG person used in the Qai story scenes. Origin at the feet; returns an SVG string. */
export const person = ({ x, y, s = 1, skin, hair, shirt, pants = '#2a2140', cls = '', tie, headset, long }: P) => `
  <g transform="translate(${x} ${y}) scale(${s})"><g class="p ${cls}">
    <rect x="-12" y="-46" width="10" height="46" rx="4" fill="${pants}"/><rect x="2" y="-46" width="10" height="46" rx="4" fill="${pants}"/>
    <g class="p-armL"><rect x="-27" y="-88" width="9" height="36" rx="4.5" fill="${shirt}"/><circle cx="-22.5" cy="-51" r="5" fill="${skin}"/></g>
    <g class="p-armR"><rect x="18" y="-88" width="9" height="36" rx="4.5" fill="${shirt}"/><circle cx="22.5" cy="-51" r="5" fill="${skin}"/></g>
    <rect x="-20" y="-92" width="40" height="50" rx="14" fill="${shirt}"/>
    ${tie ? `<path d="M0 -90 l-4 6 4 22 4 -22z" fill="${tie}"/>` : ''}
    <rect x="-4" y="-97" width="8" height="8" fill="${skin}"/>
    ${long ? `<rect x="-19" y="-122" width="38" height="24" rx="11" fill="${hair}"/>` : ''}
    <circle cx="0" cy="-108" r="15" fill="${skin}"/>
    <path d="M-15 -110 a15 15 0 0 1 30 0 q-8 -6 -15 -5 q-9 0 -15 5z" fill="${hair}"/>
    <circle cx="-5" cy="-107" r="1.6" fill="#15121a"/><circle cx="5" cy="-107" r="1.6" fill="#15121a"/>
    <path class="p-mouth" d="M-4 -101 q4 3 8 0" stroke="#15121a" stroke-width="1.4" fill="none" stroke-linecap="round"/>
    ${headset ? `<path d="M-15 -110 a15 15 0 0 1 30 0" stroke="#15121a" stroke-width="2.2" fill="none"/><path d="M-14 -104 q2 9 10 9" stroke="#15121a" stroke-width="1.6" fill="none"/>` : ''}
  </g></g>`;
