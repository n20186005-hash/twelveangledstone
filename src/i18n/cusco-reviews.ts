import type { GuideLocale } from "./guides";

type ReviewSnapshot = {
  score: number;
  count: number;
  retrieved: string;
  source: string;
  placeId?: string;
  mapUrl?: string;
};

const googleLocalAttractions = "https://www.google.com/travel/hotels/entity/CgoI0buGmPTps8g8EAE";

const publishedSnapshots: Record<string, [score: number, count: number, sourceSlug: string, placeId: string]> = {
  cathedral: [4.6, 2246, "cusco-cathedral-1hun", "ChIJl9eabXPWbZERaUOxoJ0PlfU"],
  compania: [4.6, 418, "church-of-the-society-of-jesus-1rwy", "ChIJU8--fXPWbZERoPBNBUwVvuI"],
  "san-blas": [4.5, 3282, "plaza-san-blas-1bzo", "ChIJ5SmbwgzWbZERUh13dAx8Ax0"],
  precolombino: [4.7, 1181, "museo-de-arte-precolombino-larco-f3z3", "ChIJZRs3GXPWbZERG_aHStoMLn4"],
  regocijo: [4.6, 2367, "plaza-regocijo-9mmi", "ChIJedUUVIbXbZERQy-5CYETjCA"],
  "puka-pukara": [4.6, 3624, "puka-pukara-archaeological-complex-1uf7", "ChIJ2-iyDC7WbZER2Lfy34gHn6I"],
  qenqo: [4.6, 9501, "q-enco-archaeological-complex-bdpw", "ChIJu-agNBLWbZERfcLYl7KACgA"],
  sapantiana: [4.5, 2157, "sapantiana-aqueduct-to5k", "ChIJL2xiEPfXbZERIJiYqNDEdMg"],
  tambomachay: [4.6, 4185, "tambomachay-159e", "ChIJyfjx-zLWbZERzG12MWNzHFo"],
  "templo-luna": [4.6, 1133, "temple-of-the-moon-10vg", "ChIJz46mPMHXbZER4xgxx7qXV3k"],
  pachacutec: [4.4, 3194, "monumento-inca-pachacutec-78oa", "ChIJnxv0wOXVbZERRxwpcQTAd-0"],
};

function mapsReview(score: number, count: number, cid: string): ReviewSnapshot {
  const mapUrl = `https://www.google.com/maps?cid=${cid}`;
  return { score, count, retrieved: "2026-12-10", source: mapUrl, mapUrl };
}

export const reviewSnapshots: Partial<Record<string, ReviewSnapshot>> = {
  ...Object.fromEntries(Object.entries(publishedSnapshots).map(([slug, [score, count, sourceSlug, placeId]]) => [slug, {
    score, count, placeId, retrieved: "2026-12-10", source: `https://dotryvisit.com/cusco/p/${sourceSlug}`,
  }])),
  "parque-de-la-papa": mapsReview(3.8, 32, "15052078240583361516"),
  "museo-inkariy": mapsReview(4.7, 1071, "10980363806929592725"),
  "urqo": mapsReview(4.7, 126, "2357632405147849554"),
  "machacancha": mapsReview(3.6, 113, "3648432132352049230"),
  "plaza-de-armas": { score: 4.8, count: 82803, retrieved: "2026-12-10", source: googleLocalAttractions },
  saqsaywaman: { score: 4.7, count: 20651, retrieved: "2026-12-10", source: googleLocalAttractions },
  qorikancha: { score: 4.7, count: 20794, retrieved: "2026-12-10", source: googleLocalAttractions },
  "mercado-san-pedro": { score: 4.3, count: 46188, retrieved: "2026-12-10", source: googleLocalAttractions },
};

export function reviewLabel(review: ReviewSnapshot, locale: GuideLocale) {
  const score = new Intl.NumberFormat(locale, { minimumFractionDigits: 1 }).format(review.score);
  const count = new Intl.NumberFormat(locale).format(review.count);

  switch (locale) {
    case "es": return `${score}/5 · ${count} reseñas de Google · consulta: ${review.retrieved}`;
    case "zh": return `${score}/5 · ${count} 条 Google 评价 · 查阅于 ${review.retrieved}`;
    case "en": return `${score}/5 · ${count} Google reviews · retrieved ${review.retrieved}`;
  }
}
