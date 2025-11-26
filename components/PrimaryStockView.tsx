import React, { useState, useMemo } from 'react';
import { Stock, HistoryPoint } from '../types';
import StockChart from './StockChart';
import { Plus, RefreshCcw, Trash2 } from 'lucide-react';

interface PrimaryStockViewProps {
  stock: Stock | null;
}

const PrimaryStockView: React.FC<PrimaryStockViewProps> = ({ stock }) => {
  // Available tabs to match API capabilities approximately
  // API provides 1D, 1M, 1Y. We can map others or disable them.
  const [timeRange, setTimeRange] = useState<'1D' | '1M' | '1Y'>('1D');

  const chartData: HistoryPoint[] = useMemo(() => {
    if (!stock || !stock.history) return [];
    
    // Select the array based on time range
    const rawData = stock.history[timeRange] || stock.history['1D'] || [];
    
    // Convert number[] to object array for Recharts
    return rawData.map((price, index) => ({
      date: index.toString(), // We don't have real timestamps for these, so use index
      price: price
    }));
  }, [stock, timeRange]);

  if (!stock) {
    return (
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 h-96 flex items-center justify-center">
        <p className="text-gray-400">Select a stock to view details</p>
      </div>
    );
  }

  const isPositive = stock.change >= 0;
  const ranges: ('1D' | '1M' | '1Y')[] = ['1D', '1M', '1Y'];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
           <div className="flex items-center gap-3 mb-1">
             <h1 className="text-3xl font-bold text-gray-900">{stock.name}</h1>
             <span className="px-2 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-md uppercase">{stock.exchange}</span>
           </div>
           <p className="text-gray-500 font-medium text-sm">{stock.symbol}</p>
        </div>
        <div className="text-right">
           <div className="text-4xl font-bold text-gray-900">₹{stock.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</div>
           <div className={`flex items-center justify-end gap-1 mt-1 font-medium ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
              <span>{isPositive ? '↑' : '↓'}</span>
              <span>₹{Math.abs(stock.change).toFixed(2)}</span>
              <span>({Math.abs(stock.changePercent).toFixed(2)}%)</span>
           </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
         <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
            <div className="flex bg-gray-50 p-1 rounded-xl">
               {ranges.map((r) => (
                 <button
                   key={r}
                   onClick={() => setTimeRange(r)}
                   className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                     timeRange === r 
                       ? 'bg-white text-gray-900 shadow-sm' 
                       : 'text-gray-500 hover:text-gray-900'
                   }`}
                 >
                   {r}
                 </button>
               ))}
            </div>
            
            <div className="flex items-center gap-2">
               <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors">
                  <Plus size={16} /> Add to Watchlist
               </button>
               <button className="p-2 border border-gray-200 rounded-xl text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-colors">
                  <Trash2 size={18} />
               </button>
               <button className="p-2 border border-gray-200 rounded-xl text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-colors">
                  <RefreshCcw size={18} />
               </button>
            </div>
         </div>

         {/* Chart Area */}
         <div className="w-full h-[350px] bg-gradient-to-b from-gray-50/50 to-white rounded-xl p-4 border border-gray-100 mb-8 relative">
            <StockChart 
              data={chartData} 
              height={320} 
              color={isPositive ? '#22c55e' : '#ef4444'}
            />
         </div>

         {/* Key Metrics Grid */}
         <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <MetricItem label="Market Cap" value={stock.marketCap} />
            <MetricItem label="P/E Ratio" value={stock.peRatio.toString()} />
            <MetricItem label="52W High" value={`₹${stock.high52Week.toLocaleString('en-IN')}`} />
            <MetricItem label="52W Low" value={`₹${stock.low52Week.toLocaleString('en-IN')}`} />
            <MetricItem label="Volume" value={stock.volume} />
            <MetricItem label="Day Low" value={`₹${stock.dayLow.toLocaleString('en-IN')}`} /> 
            <MetricItem label="Day High" value={`₹${stock.dayHigh.toLocaleString('en-IN')}`} />
            <MetricItem label="Dividend Yield" value={`${stock.dividendYield}%`} />
         </div>
      </div>
    </div>
  );
};

const MetricItem: React.FC<{label: string, value: string}> = ({ label, value }) => (
  <div className="flex flex-col">
    <span className="text-gray-500 text-sm mb-1">{label}</span>
    <span className="text-gray-900 font-semibold text-lg">{value}</span>
  </div>
);

export default PrimaryStockView;