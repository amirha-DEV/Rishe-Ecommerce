export const calculateDiscountedPrice = (
  price: number,
  discount: number
): number => {
  return Math.round(price * (1 - discount / 100));
};