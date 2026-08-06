/** Relevant stock photography from Unsplash — concept case studies only. */

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`

export const warehouseImages = {
  hero: u('photo-1586528116311-ad8dd3c8310d'),
  dashboard: u('photo-1551288049-bebda4e38f71'),
  receiving: u('photo-1566576721346-580460844831'),
  fulfilment: u('photo-1607083207869-da6f2858cb61'),
} as const

export const inventoryImages = {
  hero: u('photo-1553413077-190dd305871c'),
  overview: u('photo-1581094794329-c8112a89af12'),
  purchase: u('photo-1454165804604-c3d57bc86b40'),
  transfer: u('photo-1578575437130-527eed3abbec'),
} as const

export const enterpriseImages = {
  hero: u('photo-1460925895917-afdab827c52f'),
  home: u('photo-1551288049-bebda4e38f71'),
  search: u('photo-1555949963-aa79dcee981c'),
  admin: u('photo-1522071820081-009f0129c71c'),
} as const

export const aiDataCaptureImages = {
  hero: u('photo-1450101499163-c8848c66ca85'),
  dashboard: u('photo-1554224155-6726b3ff858f'),
  review: u('photo-1507679799987-c73779587cdf'),
  export: u('photo-1618044733900-dd4825ff6276'),
} as const
