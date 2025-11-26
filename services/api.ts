import { Stock } from '../types';

const BASE_URL = 'https://6925935e82b59600d724340f.mockapi.io/stocks';

const formatCompactNumber = (number: number) => {
  return new Intl.NumberFormat('en-US', {
    notation: "compact",
    maximumFractionDigits: 2
  }).format(number);
};

export const fetchStocks = async (query?: string): Promise<Stock[]> => {
  try {
    let url = BASE_URL;
    if (query) {
      url += `?search=${encodeURIComponent(query)}`;
    }
    
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Failed to fetch stocks');
    }
    const data = await response.json();
    
    if (!Array.isArray(data)) {
        console.warn("API did not return an array", data);
        return [];
    }

    return data.map((item: any) => {
      // Ensure history is an object with arrays, or provide fallback
      const history = (item.history && typeof item.history === 'object' && !Array.isArray(item.history)) 
        ? item.history 
        : { "1D": [], "1M": [], "1Y": [] };

      // If history is empty/malformed, generate mock data to prevent crashes
      if (!history["1D"] || history["1D"].length === 0) {
         history["1D"] = generateMockPrices(Number(item.price), 30);
         history["1M"] = generateMockPrices(Number(item.price), 30);
         history["1Y"] = generateMockPrices(Number(item.price), 30);
      }

      return {
        id: item.id || Math.random().toString(36).substr(2, 9),
        name: item.name,
        symbol: item.symbol,
        exchange: item.exchange || 'NSE',
        price: Number(item.price),
        change: Number(item.changePrice || 0), // Note: API key is changePrice
        changePercent: Number(item.changePercent || 0),
        peRatio: Number(item.peRatio || 0),
        marketCap: formatCompactNumber(Number(item.marketCap || 0)),
        volume: formatCompactNumber(Number(item.todayVolume || 0)), // Note: API key is todayVolume
        high52Week: Number(item.fiftyTwoWeekHigh || 0), // Note: API key is fiftyTwoWeekHigh
        low52Week: Number(item.fiftyTwoWeekLow || 0), // Note: API key is fiftyTwoWeekLow
        dayHigh: Number(item.dayHigh || 0),
        dayLow: Number(item.dayLow || 0),
        dividendYield: Number(item.dividendYield || 0),
        history: history
      };
    });
  } catch (error) {
    console.error("Error fetching stocks:", error);
    return [];
  }
};

const generateMockPrices = (basePrice: number, count: number): number[] => {
  const prices = [];
  let current = basePrice;
  for(let i=0; i<count; i++) {
    current = current * (1 + (Math.random() * 0.04 - 0.02));
    prices.push(Number(current.toFixed(2)));
  }
  return prices;
};
