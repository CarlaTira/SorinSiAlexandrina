const miri = (file: string) => `/photos/miri/${encodeURIComponent(file)}`

export const event = {
  couple: {
    bride: 'Alexandrina',
    groom: 'Sorin',
    monogram: 'S & A',
  },
  child: {
    name: 'Albert',
  },
  date: {
    iso: '2026-10-03T15:00:00+03:00',
    display: '3 Octombrie 2026',
    displayShort: '3 OCTOMBRIE 2026',
    rsvpDeadline: '14 Septembrie 2026',
  },
  story: {
    title: 'Povestea Noastră',
    quote: 'Nu credem în poveștile perfecte. Credem în oamenii care aleg să rămână, să crească împreună și să construiască o viață unul lângă celălalt.',
    body: `Iar când în viața noastră și-a făcut loc micul nostru Albert, am înțeles că familia este cel mai frumos dar pe care îl puteam primi.

  De aceea, această zi are o însemnătate aparte pentru noi. Și dorim sa fim înconjurați de oamenii care ne-au sprijinit, ne-au fost aproape și au făcut parte din drumul nostru până aici.`,
  },
  parentsIntro: 'Cu recunoștință pentru cei care ne-au crescut și ne sunt alături.',
  parents: [
    {
      side: 'Părinții mirelui',
      names: 'Traian și Felicia',
    },
    {
      side: 'Părinții miresei',
      names: 'Sabin și Daniela',
    },
  ],
  godparentsIntro: 'Nașii noștri dragi, care ne sunt familie prin alegere și prin inimă.',
  godparents: [
    {
      family: 'Familia Lazăr',
      names: 'Titus și Anca',
      photo: '/photos/nasii/nasi%202%20.jfif',
    },
    {
      family: 'Familia Breazu',
      names: 'Mircea și Mihaela',
      photo: '/photos/nasii/nasi%201.png',
    },
  ],
  schedule: [
    {
      time: '15:00',
      title: 'Cununie religioasă & Botez',
      description: 'Biserica Sf. Ilie Tesviteanul Jebel — cununia noastră și botezul lui Albert',
      mapsUrl: 'https://maps.app.goo.gl/qvyTgLrXZerMUxer6',
    },
    {
      time: '19:00',
      title: 'Petrecere',
      description: 'Tresor Le Palais Timișoara — continuăm sărbătoarea împreună',
      mapsUrl: 'https://maps.app.goo.gl/MFRmyBsQDXh454HGA',
    },
  ],
  couplePhotos: [
    {
      src: miri('1.jpeg'),
      alt: 'Sorin și Alexandrina',
    },
    {
      src: miri('2.jfif'),
      alt: 'Sorin și Alexandrina',
    },
    {
      src: miri('3.jpg'),
      alt: 'Sorin și Alexandrina',
    },
  ],
  nav: [
    { href: '#poveste', label: 'Povestea Noastră' },
    { href: '#parinti', label: 'Părinții' },
    { href: '#nasi', label: 'Nașii' },
    { href: '#program', label: 'Programul Zilei' },
    { href: '#rsvp', label: 'RSVP' },
  ],
} as const
