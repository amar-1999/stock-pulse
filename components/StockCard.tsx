import React from 'react';
import { Stock } from '../types';
import { TrendingUp, TrendingDown, Image } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';

interface StockCardProps {
  stock: Stock;
  onClick: (stock: Stock) => void;
  isActive: boolean;
}

const StockCard: React.FC<StockCardProps> = ({ stock, onClick, isActive }) => {
  const isPositive = stock.change >= 0;
  
  // Safely access history. API returns object { "1D": [...], ... }
  // We'll use the 1D array for sparklines.
  const rawHistory = stock.history?.["1D"] || [];
  // Take last 20 points for sparkline and map to object for Recharts
  const sparklineData = rawHistory.slice(-20).map((price, index) => ({
    i: index,
    price: price
  }));

  return (
    <div 
      onClick={() => onClick(stock)}
      className={`p-5 rounded-2xl bg-white cursor-pointer transition-all duration-200 border hover:shadow-lg ${
        isActive ? 'ring-2 ring-blue-500 border-transparent shadow-md' : 'border-gray-100 shadow-sm'
      }`}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="overflow-hidden mr-2">
          <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-1 block">
            {stock.symbol}
          </span>
          <h3 className="text-gray-900 font-bold text-lg leading-tight truncate w-full" title={stock.name}>
            {stock.name}
          </h3>
        </div>
        <div className={`text-sm font-medium flex items-center whitespace-nowrap ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
          {isPositive ? '+' : ''}{stock.changePercent.toFixed(2)}%
        </div>
      </div>

      <div className="mb-6 relative h-32 bg-gray-50 rounded-lg flex items-center justify-center overflow-hidden">
         <div className="absolute inset-0 w-full h-full opacity-50">
           {sparklineData.length > 0 ? (
             <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={sparklineData}>
                  <defs>
                    <linearGradient id={`grad-${stock.id}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={isPositive ? '#22c55e' : '#ef4444'} stopOpacity={0.1}/>
                      <stop offset="95%" stopColor={isPositive ? '#22c55e' : '#ef4444'} stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                 <Area 
                  type="monotone" 
                  dataKey="price" 
                  stroke={isPositive ? '#22c55e' : '#ef4444'} 
                  strokeWidth={2}
                  fill={`url(#grad-${stock.id})`}
                  isAnimationActive={false}
                  />
               </AreaChart>
             </ResponsiveContainer>
           ) : (
            <Image className="text-gray-300 w-10 h-10 m-auto" />
           )}
         </div>
      </div>

      <div className="flex items-end justify-between">
         <div>
            <p className="text-xs text-gray-500 mb-1">Current Price</p>
            <p className="text-xl font-bold text-gray-900">₹{stock.price.toLocaleString('en-IN')}</p>
         </div>
         <div className={`p-1.5 rounded-full ${isPositive ? 'bg-green-100' : 'bg-red-100'}`}>
            {isPositive ? <TrendingUp size={16} className="text-green-600" /> : <TrendingDown size={16} className="text-red-600" />}
         </div>
      </div>
    </div>
  );
};

export default StockCard;