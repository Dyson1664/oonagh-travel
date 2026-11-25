const endsAt = Date.parse("2026-12-01T00:00:00+07:00");

export const blackFridayActive = Date.now() < endsAt;
export const blackFridayDiscount = 100;
export const blackFridayVariantId = "46545007870131";
