/**
 * Format price to Indian Rupee format
 * @param {number} amount - The amount to format
 * @returns {string} Formatted price string (e.g., "₹1,234.56")
 */
export const formatPrice = (amount) => {
  if (typeof amount !== 'number') {
    amount = parseFloat(amount) || 0;
  }
  return `₹${amount.toLocaleString('en-IN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
};

/**
 * Format price without currency symbol (just number)
 * @param {number} amount - The amount to format
 * @returns {string} Formatted number string (e.g., "1,234.56")
 */
export const formatAmount = (amount) => {
  if (typeof amount !== 'number') {
    amount = parseFloat(amount) || 0;
  }
  return amount.toLocaleString('en-IN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
};



