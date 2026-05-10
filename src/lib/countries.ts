export interface Country {
  code: string;
  name: string;
  currency: string;
  currencySymbol: string;
}

export const countries: Country[] = [
  { code: "US", name: "United States", currency: "USD", currencySymbol: "$" },
  { code: "GB", name: "United Kingdom", currency: "GBP", currencySymbol: "£" },
  { code: "EU", name: "European Union", currency: "EUR", currencySymbol: "€" },
  { code: "IN", name: "India", currency: "INR", currencySymbol: "₹" },
  { code: "JP", name: "Japan", currency: "JPY", currencySymbol: "¥" },
  { code: "AU", name: "Australia", currency: "AUD", currencySymbol: "A$" },
  { code: "CA", name: "Canada", currency: "CAD", currencySymbol: "C$" },
  { code: "CH", name: "Switzerland", currency: "CHF", currencySymbol: "CHF" },
  { code: "CN", name: "China", currency: "CNY", currencySymbol: "¥" },
  { code: "BR", name: "Brazil", currency: "BRL", currencySymbol: "R$" },
  { code: "ZA", name: "South Africa", currency: "ZAR", currencySymbol: "R" },
  { code: "MX", name: "Mexico", currency: "MXN", currencySymbol: "$" },
  { code: "KR", name: "South Korea", currency: "KRW", currencySymbol: "₩" },
  { code: "SG", name: "Singapore", currency: "SGD", currencySymbol: "S$" },
  { code: "AE", name: "UAE", currency: "AED", currencySymbol: "د.إ" },
  { code: "SA", name: "Saudi Arabia", currency: "SAR", currencySymbol: "﷼" },
  { code: "NG", name: "Nigeria", currency: "NGN", currencySymbol: "₦" },
  { code: "KE", name: "Kenya", currency: "KES", currencySymbol: "KSh" },
  { code: "PH", name: "Philippines", currency: "PHP", currencySymbol: "₱" },
  { code: "TH", name: "Thailand", currency: "THB", currencySymbol: "฿" },
  { code: "MY", name: "Malaysia", currency: "MYR", currencySymbol: "RM" },
  { code: "ID", name: "Indonesia", currency: "IDR", currencySymbol: "Rp" },
  { code: "PK", name: "Pakistan", currency: "PKR", currencySymbol: "₨" },
  { code: "BD", name: "Bangladesh", currency: "BDT", currencySymbol: "৳" },
  { code: "EG", name: "Egypt", currency: "EGP", currencySymbol: "E£" },
  { code: "TR", name: "Turkey", currency: "TRY", currencySymbol: "₺" },
  { code: "RU", name: "Russia", currency: "RUB", currencySymbol: "₽" },
  { code: "NZ", name: "New Zealand", currency: "NZD", currencySymbol: "NZ$" },
  { code: "SE", name: "Sweden", currency: "SEK", currencySymbol: "kr" },
  { code: "NO", name: "Norway", currency: "NOK", currencySymbol: "kr" },
];

export const getCountryByCode = (code: string): Country | undefined =>
  countries.find((c) => c.code === code);

export const getCurrencyByCountry = (code: string): { currency: string; symbol: string } => {
  const country = getCountryByCode(code);
  return country
    ? { currency: country.currency, symbol: country.currencySymbol }
    : { currency: "USD", symbol: "$" };
};

export const eventPricing: Record<string, number> = {
  birthday: 9.99,
  wedding_anniversary: 14.99,
  funeral: 19.99,
  funeral_anniversary: 12.99,
};
