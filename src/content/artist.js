/** Source-backed BLAZEHENSHAW artist record. Claims are traceable to the supplied EPK. */
export const artist = {
  id: 'blazehenshaw',
  displayName: 'BLAZEHENSHAW',
  realName: 'HENSHAW EDEM-ITA RICHARD',
  monogram: 'BH',
  roleLine: 'Nigerian Afrobeats and pop recording artist',
  originLine: 'Lagos State, Nigeria',
  genreLine: 'Afrobeats · Afro-pop · Contemporary pop',
  label: 'Independent artist',
  yearsActive: '2021 – present',
  shortBio: 'BLAZEHENSHAW is a Nigerian Afrobeats and pop recording artist whose music bridges contemporary African sounds with traditional folklore influences.',
  longBio: [
    'His artistry is rooted in storytelling, rhythm, and authentic cultural expression, creating music that resonates across generations while maintaining commercial appeal.',
    'Driven by a passion to showcase the richness of African creativity to a global audience, BLAZEHENSHAW has built a catalogue reflecting versatility, emotion, and originality.',
    'His music explores love, celebration, personal growth, motivation, African culture, and everyday life through melodies designed to connect deeply with listeners.',
  ],
  genres: ['Afrobeats', 'Afro-pop', 'Contemporary pop', 'Traditional folklore fusion'],
  themes: ['Love', 'Celebration', 'Lifestyle', 'Motivation', 'African culture', 'Personal experiences'],
  vision: 'To take African storytelling beyond borders by blending traditional folklore with modern Afrobeats production, creating timeless records that entertain, inspire, and connect people worldwide.',
  links: {},
  profileLinks: [],
  contact: { booking: null, press: null, management: null, note: 'Booking, press and management contacts were not included in the supplied EPK.' },
};

export const career = [
  { id: 'shadez-of-blaze', type: 'headline', year: 2021, date: '9 July 2021', title: 'Shadez of Blaze', location: 'Uyo, Akwa Ibom' },
  { id: 'funfest-22', type: 'performing', year: 2022, title: "Funfest '22", location: 'Calabar' },
  { id: 'fire-and-frost', type: 'headline', year: 2024, date: '21 December 2024', title: 'Fire & Frost', location: 'Surulere, Lagos' },
  { id: 'five-stars-award', type: 'award', year: 2024, date: '17 August 2024', title: 'Best Afrobeats Artist of the Year', presentedBy: '5 Stars Award', location: 'Nathan Anan Auditorium, Ghana' },
];

export const openQuestions = [
  { id: 'catalogue', question: 'Official catalogue destinations', detail: 'Supply verified streaming URLs and final release credits for the EPK-listed catalogue.' },
  { id: 'contacts', question: 'Professional contacts', detail: 'Supply approved booking, press and management details.' },
  { id: 'destinations', question: 'Official destinations', detail: 'Supply verified streaming, social and video URLs.' },
  { id: 'assets', question: 'Drive media audit', detail: 'The supplied EPK provides approved source imagery; the original Drive folder still requires authenticated enumeration for complete asset provenance.' },
];

export default artist;
