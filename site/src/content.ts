/**
 * Facts the team still has to supply. Fill these in and rebuild; nothing else changes.
 * Never invent values here: an empty slot renders as a clearly marked "pending" slot.
 */
export const site = {
  /** Put the demo file in public/video/ and set e.g. 'video/demo.mp4'. */
  demoVideo: '' as string,
  demoPoster: 'img/sym27.jpg',
  /** Exactly as printed on the copyright certificate, e.g. 'L-140582/2024'. */
  registration: '' as string,
  year: 2026,
  /** As on the certificate: name, designation, department. */
  inventors: [] as { name: string; role: string; dept: string }[],
  contact: {
    name: 'Dr. G. S. Rampradheep',
    role: 'Associate Professor, Civil Engineering',
    org: 'Kongu Engineering College',
    email: 'rampradheep.civil@kongu.edu',
    phone: '+91 97500 33500',
    tel: '+919750033500',
  },
}
