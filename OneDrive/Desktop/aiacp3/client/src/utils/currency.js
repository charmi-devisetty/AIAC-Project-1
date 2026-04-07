/**
 * Format a number as Indian Rupees (₹) using the en-IN locale.
 * Example: 100000 → ₹1,00,000
 */
export const formatCurrency = (amount = 0) => {
  return `₹${Number(amount).toLocaleString('en-IN')}`;
};
