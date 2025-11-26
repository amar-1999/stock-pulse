export interface HistoryPoint {
  date: string;
  price: number;
}

export interface Stock {
  id: string;
  name: string;
  symbol: string;
  price: number;
  change: number; // mapped from changePrice
  changePercent: number;
  marketCap: string; // Formatted string
  peRatio: number;
  volume: string; // Formatted string
  high52Week: number; // mapped from fiftyTwoWeekHigh
  low52Week: number; // mapped from fiftyTwoWeekLow
  dayHigh: number;
  dayLow: number;
  dividendYield: number;
  exchange: string;
  description?: string;
  history: {
    "1D": number[];
    "1M": number[];
    "1Y": number[];
  };
}