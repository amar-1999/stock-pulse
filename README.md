# 📈 StockPulse

<div align="center">

![StockPulse Banner](https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6)

**A modern, real-time stock market tracking application built with React and TypeScript**

[![React](https://img.shields.io/badge/React-19.2.0-61dafb?logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8.2-3178c6?logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.2.0-646cff?logo=vite)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.x-38bdf8?logo=tailwindcss)](https://tailwindcss.com/)

[View in AI Studio](https://ai.studio/apps/drive/1oxfqsLiEe14zEoisB4QQPSC_oue6OMQy)

</div>

---

## ✨ Features

### 🎯 Core Functionality

- **Real-time Stock Tracking** - Monitor live stock prices with automatic updates
- **Interactive Watchlist** - Manage your favorite stocks in a customizable watchlist
- **Advanced Search** - Quickly find stocks with debounced search functionality
- **Primary Investment View** - Detailed view of your main investment with comprehensive metrics
- **Historical Data Visualization** - Interactive charts showing price movements across multiple timeframes

### 📊 Data Visualization

- **Multiple Time Ranges** - View stock performance across 1 Day, 1 Month, and 1 Year periods
- **Interactive Charts** - Powered by Recharts with smooth animations and responsive design
- **Sparkline Previews** - Quick visual indicators on each stock card
- **Color-coded Trends** - Green for gains, red for losses with intuitive visual feedback

### 💼 Stock Metrics

Each stock displays comprehensive market data:

- Current Price & Change (₹ and %)
- Market Capitalization
- P/E Ratio
- 52-Week High/Low
- Day High/Low
- Trading Volume
- Dividend Yield
- Exchange Information (NSE/BSE)

### 🎨 User Experience

- **Modern UI Design** - Clean, professional interface with Inter font family
- **Responsive Layout** - Optimized for desktop, tablet, and mobile devices
- **Smooth Animations** - Polished transitions and hover effects
- **Active Stock Highlighting** - Visual indication of selected stock
- **Empty State Handling** - Graceful handling of no results or loading states

---

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher recommended)
- **npm** (comes with Node.js)

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd stock-pulse
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**

   Create or update the `.env.local` file in the root directory:

   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Start the development server**

   ```bash
   npm run dev
   ```

5. **Open your browser**

   Navigate to `http://localhost:5173` (or the port shown in your terminal)

---

## 📖 Usage

### Viewing Stock Details

1. **Primary Investment View**

   - The main stock is displayed prominently at the top
   - Click any stock card in the watchlist to make it the primary view
   - The page automatically scrolls to the top when selecting a new stock

2. **Analyzing Stock Performance**

   - Use the time range buttons (1D, 1M, 1Y) to view different historical periods
   - Hover over the chart to see specific price points
   - Review key metrics in the grid below the chart

3. **Managing Your Watchlist**
   - Browse all available stocks in the watchlist grid
   - Click on any stock card to view detailed information
   - Active stock is highlighted with a blue ring

### Searching for Stocks

1. Type in the search bar to filter stocks
2. Search is debounced (400ms delay) for optimal performance
3. Results update automatically as you type
4. Clear the search to view all stocks again

### Understanding Stock Cards

Each stock card displays:

- **Symbol** - Stock ticker symbol (e.g., RELIANCE)
- **Company Name** - Full company name
- **Current Price** - Latest trading price in ₹
- **Change Percentage** - Daily change with color coding
- **Sparkline Chart** - Visual trend indicator
- **Trend Icon** - Up/down arrow in colored badge

---

## 🏗️ Project Structure

```
stock-pulse/
├── components/           # React components
│   ├── Header.tsx       # Application header
│   ├── PrimaryStockView.tsx  # Main stock detail view
│   ├── StockCard.tsx    # Individual stock card
│   ├── StockChart.tsx   # Chart component (Recharts)
│   └── SearchBar.tsx    # Search input component
├── services/            # API and data services
│   └── api.ts          # Stock data fetching logic
├── hooks/              # Custom React hooks
│   └── useDebounce.ts  # Debounce hook for search
├── types.ts            # TypeScript type definitions
├── App.tsx             # Main application component
├── index.tsx           # Application entry point
├── index.html          # HTML template
├── vite.config.ts      # Vite configuration
├── tsconfig.json       # TypeScript configuration
└── package.json        # Project dependencies
```

---

## 🛠️ Technology Stack

### Frontend Framework

- **React 19.2.0** - Modern UI library with hooks
- **TypeScript 5.8.2** - Type-safe JavaScript

### Build Tools

- **Vite 6.2.0** - Fast build tool and dev server
- **@vitejs/plugin-react** - React support for Vite

### UI & Styling

- **TailwindCSS 3.x** - Utility-first CSS framework
- **Google Fonts (Inter)** - Modern, clean typography
- **Lucide React** - Beautiful icon library

### Data Visualization

- **Recharts 3.5.0** - Composable charting library

### API Integration

- **MockAPI** - REST API for stock data
- **Fetch API** - Native HTTP client

---

## 🔧 Available Scripts

| Command           | Description                              |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Start development server with hot reload |
| `npm run build`   | Build production-ready bundle            |
| `npm run preview` | Preview production build locally         |

---

## 📡 API Integration

The application connects to a MockAPI endpoint for stock data:

**Base URL:** `https://6925935e82b59600d724340f.mockapi.io/stocks`

### Endpoints

- `GET /stocks` - Fetch all stocks
- `GET /stocks?q={query}` - Search stocks by name or symbol

### Data Structure

```typescript
interface Stock {
  id: string;
  name: string;
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  marketCap: string;
  peRatio: number;
  volume: string;
  high52Week: number;
  low52Week: number;
  dayHigh: number;
  dayLow: number;
  dividendYield: number;
  exchange: string;
  history: {
    "1D": number[];
    "1M": number[];
    "1Y": number[];
  };
}
```

---

## 🎨 Design Highlights

### Color Palette

- **Primary Blue:** `#3B82F6` - Actions and highlights
- **Success Green:** `#22C55E` - Positive changes
- **Error Red:** `#EF4444` - Negative changes
- **Background:** `#F8FAFC` - Clean, modern backdrop
- **Text:** `#111827` - High contrast for readability

### Typography

- **Font Family:** Inter (Google Fonts)
- **Weights:** 300, 400, 500, 600, 700

### Component Styling

- **Rounded Corners:** Generous border radius (2xl, 3xl)
- **Shadows:** Subtle elevation for depth
- **Transitions:** Smooth 200ms animations
- **Hover Effects:** Interactive feedback on all clickable elements

---

## 🚧 Future Enhancements

- [ ] Real-time WebSocket integration for live updates
- [ ] User authentication and personalized watchlists
- [ ] Portfolio tracking with buy/sell functionality
- [ ] Price alerts and notifications
- [ ] Advanced charting with technical indicators
- [ ] News integration for each stock
- [ ] Export data to CSV/PDF
- [ ] Dark mode support
- [ ] Multi-currency support
- [ ] Comparison view for multiple stocks

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is created for demonstration purposes. Data provided by the API is for educational use only.

---

## 👨‍💻 Development

### Code Quality

- TypeScript for type safety
- Component-based architecture
- Custom hooks for reusable logic
- Proper error handling and loading states

### Performance Optimizations

- Debounced search (400ms)
- Memoized chart data with `useMemo`
- Lazy loading and code splitting ready
- Optimized re-renders with React 19

### Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- ES6+ JavaScript features
- CSS Grid and Flexbox layouts

---

## 📞 Support

For issues, questions, or suggestions:

- Open an issue on GitHub
- Contact the development team
- Check the [AI Studio project](https://ai.studio/apps/drive/1oxfqsLiEe14zEoisB4QQPSC_oue6OMQy)

---

<div align="center">

**Built with ❤️ using React, TypeScript, and Vite**

© 2025 StockPulse. Data provided for demonstration purposes.

</div>
