/** Coloured stick figure used in the story scenes. Origin at the feet; returns an SVG string.
 *  Arms and legs are separate groups (.p-armL/.p-armR/.p-legL/.p-legR) so they can be animated. */
export type P = { x: number; y: number; s?: number; color: string; eye?: string; cls?: string; tie?: string; headset?: boolean };

export const person = ({ x, y, s = 1, color, eye = '#15121a', cls = '', tie, headset }: P) => `
  <g transform="translate(${x} ${y}) scale(${s})"><g class="p ${cls}" stroke="${color}" stroke-width="6" stroke-linecap="round" fill="none">
    <g class="p-legL"><line x1="-2" y1="-46" x2="-12" y2="-2"/></g>
    <g class="p-legR"><line x1="2" y1="-46" x2="12" y2="-2"/></g>
    <line x1="0" y1="-88" x2="0" y2="-46"/>
    <g class="p-armL"><line x1="0" y1="-84" x2="-16" y2="-56"/></g>
    <g class="p-armR"><line x1="0" y1="-84" x2="16" y2="-56"/></g>
    ${tie ? `<path d="M0 -86 l-4 6 4 16 4 -16z" fill="${tie}" stroke="none"/>` : ''}
    <circle cx="0" cy="-104" r="14" fill="${color}" stroke="none"/>
    <circle cx="-4.5" cy="-106" r="1.8" fill="${eye}" stroke="none"/><circle cx="4.5" cy="-106" r="1.8" fill="${eye}" stroke="none"/>
    <path class="p-mouth" d="M-4 -99 q4 3 8 0" stroke="${eye}" stroke-width="1.6"/>
    ${headset ? `<path d="M-14 -106 a14 14 0 0 1 28 0" stroke="#15121a" stroke-width="2.4"/><path d="M-13 -100 q2 8 9 8" stroke="#15121a" stroke-width="1.8"/>` : ''}
  </g></g>`;
