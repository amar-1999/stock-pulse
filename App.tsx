import React, { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import PrimaryStockView from './components/PrimaryStockView';
import StockCard from './components/StockCard';
import SearchBar from './components/SearchBar';
import { Stock } from './types';
import { fetchStocks } from './services/api';
import { useDebounce } from './hooks/useDebounce';

function App() {
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [selectedStock, setSelectedStock] = useState<Stock | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const debouncedSearchQuery = useDebounce(searchQuery, 400);

  // Initial load
  useEffect(() => {
    const loadInitialData = async () => {
      setIsLoading(true);
      const data = await fetchStocks();
      setStocks(data);
      
      // Default to Reliance or the first stock
      const reliance = data.find(s => s.name.toLowerCase().includes('reliance')) || data[0];
      setSelectedStock(reliance || null);
      setIsLoading(false);
    };
    loadInitialData();
  }, []);

  // Handle Search
  useEffect(() => {
    const searchStocksData = async () => {
       // If empty query, we might want to reset to all stocks (or just keep the initial list)
       // The API supports ?q=, so let's use it for real search results
       setIsLoading(true);
       const data = await fetchStocks(debouncedSearchQuery);
       setStocks(data);
       setIsLoading(false);
    };

    // Only trigger search if query changed (debounced handles timing)
    searchStocksData();
  }, [debouncedSearchQuery]);

  const handleStockClick = (stock: Stock) => {
    setSelectedStock(stock);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        
        {/* Top Section: Primary Investment */}
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-6">Your Primary Investment</h2>
          <PrimaryStockView stock={selectedStock} />
        </section>

        {/* Search Bar */}
        <section>
           <SearchBar 
             value={searchQuery} 
             onChange={setSearchQuery} 
             isSearching={isLoading}
           />
        </section>

        {/* Watchlist Grid */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Your Watchlist</h2>
            <span className="text-sm font-medium text-gray-500">{stocks.length} Stocks</span>
          </div>
          
          {stocks.length === 0 && !isLoading ? (
             <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
                <p className="text-gray-500 text-lg">No stocks found matching "{searchQuery}"</p>
             </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stocks.map((stock) => (
                <StockCard 
                  key={stock.id} 
                  stock={stock} 
                  onClick={handleStockClick}
                  isActive={selectedStock?.id === stock.id}
                />
              ))}
            </div>
          )}
        </section>

      </main>
      
      <footer className="bg-white border-t border-gray-200 mt-20 py-10">
        <div className="max-w-7xl mx-auto px-6 text-center text-gray-400 text-sm">
           <p>&copy; {new Date().getFullYear()} StockPulse. Data provided for demonstration purposes.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;