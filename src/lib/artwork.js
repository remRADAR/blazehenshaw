/** User-approved Drive asset registry. Release artwork remains a labeled placeholder until official cover art is supplied. */
export const PLACEHOLDER_ART = '/media/placeholder-art.svg';
export function coverFor() { return null; }
export function isCoverPending() { return true; }
const drive = (src, alt, width, height) => ({ src, alt, width, height });
export const art = {
  stageBackdrop: drive('/media/drive/blazehenshaw-front.webp', 'BLAZEHENSHAW portrait used as the scroll-stage backdrop.', 2652, 3315),
  heroWide: drive('/media/drive/PHOTO-2026-12-08-21-40-23.jpg', 'BLAZEHENSHAW at a studio visit with collaborators.', 1080, 720),
  artistPortrait: drive('/media/drive/PHOTO-2026-12-08-21-40-26-a.jpg', 'BLAZEHENSHAW in a red-lit portrait.', 720, 1080),
  profilePortrait: drive('/media/drive/PHOTO-2026-12-08-21-40-26-a.jpg', 'BLAZEHENSHAW artist profile portrait, supplied by the artist.', 720, 1080),
};
export default art;
