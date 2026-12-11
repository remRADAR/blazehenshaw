/** Source-backed BLAZEHENSHAW artist record. Claims remain traceable to the EPK or public profile sources. */
export const artist = {
  id: 'blazehenshaw',
  displayName: 'BLAZEHENSHAW',
  realName: 'HENSHAW EDEM-ITA RICHARD',
  monogram: 'BH',
  roleLine: 'Nigerian Afrobeats and pop recording artist',
  originLine: 'Lagos State, Nigeria',
  genreLine: 'Afrobeats · Afro-pop · Contemporary pop',
  label: 'Independent artist (EPK; current label status unconfirmed)',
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
  links: {
    youtube: 'https://www.youtube.com/@blazehenshaw4647',
    instagram: 'https://www.instagram.com/blazehenshaw/',
    threads: 'https://www.threads.com/@blazehenshaw',
    tiktok: 'https://www.tiktok.com/@blazehenshaw01',
    spotify: 'https://open.spotify.com/artist/1Hkmp9Aa260HdZUw8M6Nym',
    appleMusic: 'https://music.apple.com/ng/artist/blazehenshaw/1603619115',
    audiomack: 'https://audiomack.com/blazehenshaw',
    shazam: 'https://www.shazam.com/artist/blazehenshaw/1603619115',
    onerpm: 'https://onerpm.link/160109442594',
  },
  profileLinks: [
    { id: 'spotify', label: 'Spotify', handle: 'Blazehenshaw', url: 'https://open.spotify.com/artist/1Hkmp9Aa260HdZUw8M6Nym', role: 'Artist profile · matching catalogue' },
    { id: 'appleMusic', label: 'Apple Music', handle: 'Blazehenshaw', url: 'https://music.apple.com/ng/artist/blazehenshaw/1603619115', role: 'Artist profile · same artist ID as Shazam' },
    { id: 'audiomack', label: 'Audiomack', handle: 'blazehenshaw', url: 'https://audiomack.com/blazehenshaw', role: 'Candidate music profile · SYLOM title match' },
    { id: 'shazam', label: 'Shazam', handle: 'Blazehenshaw', url: 'https://www.shazam.com/artist/blazehenshaw/1603619115', role: 'Artist discovery page · Apple-linked ID' },
    { id: 'youtube', label: 'YouTube', handle: '@blazehenshaw4647', url: 'https://www.youtube.com/@blazehenshaw4647', role: 'Official channel · designated by the artist’s representative' },
    { id: 'instagram', label: 'Instagram', handle: '@blazehenshaw', url: 'https://www.instagram.com/blazehenshaw/', role: 'Artist social profile · links to ONErpm release page' },
    { id: 'threads', label: 'Threads', handle: '@blazehenshaw', url: 'https://www.threads.com/@blazehenshaw', role: 'Artist social profile · links to Hype.co' },
    { id: 'tiktok', label: 'TikTok', handle: '@blazehenshaw01', url: 'https://www.tiktok.com/@blazehenshaw01', role: 'Artist social profile' },
    { id: 'onerpm', label: 'ONErpm Smartlink', handle: 'Dreams {Freestyle}', url: 'https://onerpm.link/160109442594', role: 'Artist-linked listening hub · linked from Instagram bio' },
  ],
  contact: { booking: null, press: null, management: null, note: 'Booking, press and management contacts were not included in the supplied EPK.' },
};

export const career = [
  { id: 'shadez-of-blaze', type: 'headline', year: 2021, date: '9 July 2021', title: 'Shadez of Blaze', location: 'Uyo, Akwa Ibom' },
  { id: 'funfest-22', type: 'performing', year: 2022, title: "Funfest '22", location: 'Calabar' },
  { id: 'fire-and-frost', type: 'headline', year: 2024, date: '21 December 2024', title: 'Fire & Frost', location: 'Surulere, Lagos' },
  { id: 'five-stars-award', type: 'award', year: 2024, date: '17 August 2024', title: 'Best Afrobeats Artist of the Year', presentedBy: '5 Stars Award', location: 'Nathan Anan Auditorium, Ghana' },
];

export const openQuestions = [
  { id: 'origin-conflict', question: 'Origin wording', detail: 'The supplied EPK says Lagos State. The Top Charts Africa interview says Calabar, Cross River State. The portfolio keeps the EPK wording and records both claims in the source notes.' },
  { id: 'career-start-conflict', question: 'Professional start year', detail: 'The EPK says active since 2021. The 2024 interview says professional music-making began in 2019.' },
  { id: 'label-status', question: 'Current label status', detail: 'The EPK describes an independent artist. A Norté Music post announced Blazehenshaw as a new addition in 2024; a current relationship is not stated.' },
  { id: 'release-credit-conflicts', question: 'Release title and date conflicts', detail: 'The EPK and music platforms differ on the Rejected Stone year and the 2025 Love Song Cover versus the 2022 Love Song single. The catalogue preserves both source records and notes.' },
  { id: 'profile-ownership', question: 'Unconfirmed profile ownership', detail: 'Audiomack is included as a candidate profile because its name and SYLOM listing match. The account’s owner has not been independently established.' },
  { id: 'contacts', question: 'Professional contacts', detail: 'The supplied EPK does not include booking, press or management contact details.' },
];

export default artist;
