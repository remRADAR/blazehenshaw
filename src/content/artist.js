/** Source-aware BLAZEHENSHAW artist record. Unknown fields remain empty until approved. */
export const artist = {
  id: 'blazehenshaw', displayName: 'BLAZEHENSHAW', monogram: 'BH',
  roleLine: 'Artist portfolio', originLine: 'Artist details pending approval',
  genreLine: 'Music, visuals and press', label: 'Independent artist',
  shortBio: 'The BLAZEHENSHAW portfolio is being assembled from approved artist information and media.',
  longBio: ['This portfolio is source-aware. Biography, catalogue, career history and contact details appear only after they are supplied or approved by the artist or management.'],
  genres: [], themes: [], links: {}, profileLinks: [],
  contact: { booking: null, press: null, management: null, note: 'Booking, press and management contacts will appear here after approval.' },
};
export const career = [];
export const openQuestions = [
  { id: 'identity', question: 'Artist identity and positioning', detail: 'Supply the approved artist biography, location, genre and positioning.' },
  { id: 'catalogue', question: 'Verified catalogue', detail: 'Supply approved releases, tracklists, credits and official destinations.' },
  { id: 'contacts', question: 'Professional contacts', detail: 'Supply approved booking, press and management details.' },
  { id: 'assets', question: 'Approved media', detail: 'Provide an accessible export of the artist media folder so assets can be reviewed and approved.' },
];
export default artist;
