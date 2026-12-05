/**
 * Facts the team still has to supply. Fill these in and rebuild; nothing else changes.
 * Never invent values here: an empty slot renders as a clearly marked "pending" slot.
 */
export const site = {
  /** Put the demo file in public/video/ and set e.g. 'video/demo.mp4'. */
  demoVideo: '' as string,
  /** YouTube video id of the demo (from https://youtu.be/<id>). Used when demoVideo is empty. */
  demoYouTube: '9kvhylV-u98' as string,
  demoPoster: 'img/sym27.jpg',
  /** Leave empty until the copyright is registered; then the number exactly as on the certificate, e.g. 'L-140582/2026'. */
  registration: '' as string,
  year: 2026,
  /** Team members, with photos in public/img/team/. Add role/dept exactly as on the certificate when available. */
  inventors: [
    { name: 'Vijayakanth V', photo: 'img/team/vijayakanth-v.jpg', role: '', dept: '' },
    { name: 'Subicharan Ravishankar', photo: 'img/team/subicharan-ravishankar.jpg', role: '', dept: '' },
    { name: 'Sanjay C', photo: 'img/team/sanjay-c.jpg', role: '', dept: '' },
  ] as { name: string; photo?: string; role: string; dept: string }[],
  contact: {
    name: 'Dr. G. S. Rampradheep',
    role: 'Associate Professor, Civil Engineering',
    org: 'Kongu Engineering College',
    email: 'rampradheep.civil@kongu.edu',
    phone: '+91 97500 33500',
    tel: '+919750033500',
  },
}
