/** Approval-aware BLAZEHENSHAW asset registry. */
export const PLACEHOLDER_ART = '/media/placeholder-art.svg';
export function coverFor() { return null; }
export function isCoverPending() { return true; }
const pending = (alt) => ({ src: PLACEHOLDER_ART, alt, width: 1200, height: 800 });
export const art = {
  stageBackdrop: pending('BLAZEHENSHAW portfolio media pending approval.'),
  heroWide: pending('BLAZEHENSHAW artist media pending approval.'),
  artistPortrait: pending('BLAZEHENSHAW artist portrait pending approval.'),
  profilePortrait: pending('BLAZEHENSHAW profile portrait pending approval.'),
};
export default art;
