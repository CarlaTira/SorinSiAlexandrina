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
    quote: 'Inima știe înaintea noastră.\nNoi doar ne prindem mai târziu.',
    body: `Ne-am întâlnit atunci când drumurile noastre s-au potrivit de la sine — fără grabă, cu zâmbete sincere și cu sentimentul că totul e la locul lui. De atunci, zilele s-au umplut de râs, de planuri și de liniștea de a fi împreună.

Acum vrem să sărbătorim două bucurii în aceeași zi: cununia noastră și botezul lui Albert. Ne-ar umple inima să fiți alături de noi, să râdem, să dansăm și să trăim această zi împreună.`,
  },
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
      description: 'Biserica Sf. Ilie Tesviteanul — cununia noastră și botezul lui Albert',
      mapsUrl: 'https://maps.app.goo.gl/qvyTgLrXZerMUxer6',
    },
    {
      time: '18:00',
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
      src: miri('3.jfif'),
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
