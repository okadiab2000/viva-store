export function getProductPricing(product: any) {
  const basePrice = Number(product?.price || 0);
  const discount = Number(product?.deal_discount || 0);
  const expiresAt = product?.deal_expires_at
    ? new Date(product.deal_expires_at).getTime()
    : null;

  const isDealActive =
    Boolean(product?.is_deal) &&
    discount > 0 &&
    (!expiresAt || expiresAt > Date.now());

  if (!isDealActive) {
    return {
      isDealActive: false,
      finalPrice: basePrice,
      originalPrice: basePrice,
      discountPercent: 0,
      expiresAt: null,
    };
  }

  const finalPrice = Number((basePrice * (1 - discount / 100)).toFixed(2));

  return {
    isDealActive: true,
    finalPrice,
    originalPrice: basePrice,
    discountPercent: discount,
    expiresAt: product.deal_expires_at as string | null,
  };
}
