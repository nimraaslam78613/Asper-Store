export const formatPrice = (priceStr: string, currency: { symbol: string, rate: number }) => {
  // Extract number from string like "Rs. 4,500"
  const numericPrice = parseInt(priceStr.replace(/[^\d]/g, ''));
  
  if (isNaN(numericPrice)) return priceStr;

  // Convert based on rate (rate is 1 PKR = X currency)
  const converted = numericPrice * currency.rate;

  // Format based on currency type
  if (currency.symbol === 'Rs.') {
    return `Rs. ${converted.toLocaleString()}`;
  }
  
  return `${currency.symbol}${converted.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};
