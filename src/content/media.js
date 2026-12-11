import { artist } from './artist.js';

/** The official YouTube channel was designated by the user. Upload dates were not returned by the channel listing. */
export const promoReel = null;

const video = (id, title, kind, durationSeconds, extra = {}) => ({
  id,
  title,
  kind,
  year: null,
  durationSeconds,
  videoId: id,
  url: `https://www.youtube.com/watch?v=${id}`,
  confirmedBy: 'User-designated official YouTube channel',
  ...extra,
});

/** Newest-first order copied from the public Videos tab on @blazehenshaw4647 (21 videos, checked 11 Dec 2026). */
export const videos = [
  video('J4adTUt3c68', 'DREAMS FREESTYLE', 'Official freestyle', 80, { currentProject: true }),
  video('bHlgK5oOT-o', 'blazehenshaw :TEN', 'Official visual', 85),
  video('x-F7o_zdlvg', 'Blazehenshaw- KOJO', 'Official video', 110),
  video('fOs5wn-ErJ4', 'HIGHLIGHTS FROM FIRE & FROST (A NIGHT WITH BLAZEHENSHAW)', 'Live highlights', 60),
  video('qY9YLfVyV4E', 'PRAYER FT ARIES JANDO (VISUALIZER)', 'Official visualizer', 156),
  video('TUr63GsJJ7k', 'BLAZEHENSHAW- CALL ME (VISUALIZER)', 'Official visualizer', 76),
  video('fhLfDXR1mIM', 'SYLOM', 'Official visual', 55),
  video('i0qiV2oDGNc', 'BLAZEHENSHAW-HOLD UP (VISUALIZER)', 'Official visualizer', 96),
  video('PyQ8DcfVxbQ', 'BLAZEHENSHAW - HOLD UP(OFFICIAL VIDEO)', 'Official video', 103),
  video('tL3G_D9ksVY', 'Blaze -Questions(Visualizer)', 'Official visualizer', 106),
  video('ClxBghArWr4', 'Blaze -For My Hand(missing verse)', 'Studio preview', 73),
  video('aXy5oJCA0pM', 'Blaze-Anito (Freestyle)', 'Freestyle', 111),
  video('L9JK2tiwKPU', "Funfest'22 (live in calabar)", 'Live performance', 46),
  video('eRyoOJCGdxQ', 'Love Song Cover ft Feezynng', 'Cover', 128),
  video('NG0bMOaJO-4', 'Blaze -So Long(official video)', 'Official video', 190),
  video('44Ahffx1aNE', 'Blaze-One time', 'Official video', 78),
  video('UK4p2clR0Jc', 'Blaze Kere', 'Official video', 201),
  video('Zvtbn075QcI', 'Blaze - Rejected Stone (viral video)', 'Official social video', 139),
  video('AsFo2ynROFE', 'Blaze - Knocking (Official Video)', 'Official video', 181),
  video('t3FZYKOp2YQ', 'Shadez of Blaze(live in concert)', 'Live performance', 624),
  video('0NEaOEIMUNM', 'Blaze-Again (cover)', 'Cover', 81),
];

export const channels = artist.profileLinks;

export const photography = [
  { id: 'epk-cover', src: '/media/epk/page-1.jpg', title: 'Artist portrait', caption: 'Portrait rendered from the artist-supplied EPK.' },
  { id: 'epk-profile', src: '/media/epk/page-2.jpg', title: 'Profile portrait', caption: 'Profile image rendered from the artist-supplied EPK.' },
  { id: 'epk-performance', src: '/media/epk/page-3.jpg', title: 'Performance still', caption: 'Music and video page rendered from the artist-supplied EPK.' },
  { id: 'epk-events', src: '/media/epk/page-4.jpg', title: 'Live archive', caption: 'Events and awards page rendered from the artist-supplied EPK.' },
  { id: 'epk-brand', src: '/media/epk/page-5.jpg', title: 'Brand positioning', caption: 'Brand page rendered from the artist-supplied EPK.' },
  { id: 'drive-studio-group', src: '/media/drive/PHOTO-2026-12-08-21-40-23.jpg', title: 'Studio visit', caption: 'Artist-supplied Drive photograph.' },
  { id: 'drive-naija-fm-sign', src: '/media/drive/PHOTO-2026-12-08-21-40-24-a.jpg', title: 'Naija FM studio', caption: 'Artist-supplied photograph showing the Naija FM 102.7 studio sign.' },
  { id: 'drive-microphone', src: '/media/drive/PHOTO-2026-12-08-21-40-24-b.jpg', title: 'Microphone-side portrait', caption: 'Artist-supplied studio portrait.' },
  { id: 'drive-radio-portrait', src: '/media/drive/PHOTO-2026-12-08-21-40-24-c.jpg', title: 'Radio studio portrait', caption: 'Artist-supplied portrait beside the Naija FM 102.7 studio sign.' },
  { id: 'drive-red-portrait', src: '/media/drive/PHOTO-2026-12-08-21-40-26-a.jpg', title: 'Red-lit portrait', caption: 'Artist-supplied portrait from the Drive photo folder.' },
  { id: 'drive-rear-portrait', src: '/media/drive/PHOTO-2026-12-08-21-40-26-b.jpg', title: 'Rear-view portrait', caption: 'Artist-supplied portrait from the Drive photo folder.' },
  { id: 'drive-silhouette', src: '/media/drive/PHOTO-2026-12-08-21-40-26-c.jpg', title: 'Red-hat silhouette', caption: 'Artist-supplied portrait from the Drive photo folder.' },
];

export const mediaDisclosure = 'The seven user-supplied Drive photographs are used in the scroll cards and media gallery. The backdrop is a no-crop WebP copy of the separately supplied Drive portrait. The video archive reproduces all 21 entries returned by the user-designated YouTube channel; upload dates were unavailable in that listing and are not inferred.';
export default { promoReel, videos, channels, photography, mediaDisclosure };
