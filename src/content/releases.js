/** Catalogue sourced from the supplied BLAZEHENSHAW EPK. Official destination URLs remain empty until verified. */
const base = {
  verified: true,
  links: [],
  artwork: '/media/placeholder-art.svg',
  note: 'Catalogue entry sourced from the artist-supplied EPK; official destination pending URL verification.',
};

export const soloReleases = [
  { ...base, id: 'rejected-stone-2019', title: 'Rejected Stone', kind: 'Single', year: 2019, sortDate: '2019-01-01', summary: 'Single listed in the supplied EPK.' },
  { ...base, id: 'rejected-stone-2022', title: 'Rejected Stone', kind: 'Single', year: 2022, sortDate: '2022-01-01', summary: 'Single listed in the supplied EPK.' },
  { ...base, id: 'kojo', title: 'Kojo', kind: 'Single', year: 2025, sortDate: '2025-01-01', summary: 'Single listed in the supplied EPK.' },
  { ...base, id: 'ten', title: 'Ten', kind: 'Single', year: 2026, sortDate: '2026-01-01', featured: true, summary: 'Single listed in the supplied EPK.' },
  { ...base, id: 'sylom-ep', title: 'Sylom', kind: 'EP', year: 2024, sortDate: '2024-01-01', tracks: ['Prayer ft. Aries Jando', 'Hold Up', 'Normally', 'Call Me', 'Back Up and Whine'], summary: 'EP tracklist listed in the supplied EPK.' },
];

export const collaborations = [
  { ...base, id: 'love-song-cover-feezy-nng', title: 'Love Song Cover', kind: 'Collaboration', year: 2025, sortDate: '2025-02-01', credit: 'ft. Feezy NNG', summary: 'Collaboration listed in the supplied EPK.' },
  { ...base, id: 'salt-uncle-mezz', title: 'Salt', kind: 'Feature', year: 2026, sortDate: '2026-02-01', credit: 'by Uncle Mezz', summary: 'Feature listed in the supplied EPK.' },
  { ...base, id: 'how-far-waguan', title: 'How Far / Waguan', kind: 'Feature', year: 2026, sortDate: '2026-03-01', credit: 'Remix by Young Twelve', summary: 'Remix collaboration listed in the supplied EPK.' },
];

export const catalogDisclosure = 'Catalogue entries are sourced from the artist-supplied EPK. Official streaming and download destinations will be linked after URL verification.';
export default { soloReleases, collaborations, catalogDisclosure };
