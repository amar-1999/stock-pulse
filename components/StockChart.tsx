import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { HistoryPoint } from '../types';

interface StockChartProps {
  data: HistoryPoint[];
  color?: string;
  showAxes?: boolean;
  height?: number;
}

const StockChart: React.FC<StockChartProps> = ({ 
  data, 
  color = "#2563EB", 
  showAxes = true,
  height = 300,
}) => {
  
  if (!data || data.length === 0) {
    return <div className="h-full flex items-center justify-center text-gray-400">No chart data available</div>;
  }

  // Calculate min/max for Y-axis domain to make chart look dynamic
  const prices = data.map(d => d.price);
  const minPrice = Math.min(...prices) * 0.99;
  const maxPrice = Math.max(...prices) * 1.01;

  return (
    <div style={{ width: '100%', height: height }}>
      <ResponsiveContainer>
        <AreaChart
          data={data}
          margin={{
            top: 5,
            right: 0,
            left: 0,
            bottom: 0,
          }}
        >
          <defs>
            <linearGradient id={`colorGradient-${color}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.2}/>
              <stop offset="95%" stopColor={color} stopOpacity={0}/>
            </linearGradient>
          </defs>
          {showAxes && <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />}
          {showAxes && (
            <XAxis 
              dataKey="date" 
              hide={true} 
            />
          )}
          {showAxes && (
            <YAxis 
              domain={[minPrice, maxPrice]} 
              hide={false}
              orientation="left"
              tick={{fontSize: 12, fill: '#9CA3AF'}}
              tickLine={false}
              axisLine={false}
              tickFormatter={(val) => `₹${val.toFixed(0)}`}
              width={50}
            />
          )}
          <Tooltip 
            contentStyle={{ backgroundColor: '#1F2937', borderRadius: '8px', border: 'none', color: '#fff' }}
            itemStyle={{ color: '#fff' }}
            formatter={(value: number) => [`₹${value.toFixed(2)}`, 'Price']}
            labelFormatter={() => ''} // Hide label since we don't have real dates
          />
          <Area 
            type="monotone" 
            dataKey="price" 
            stroke={color} 
            strokeWidth={2}
            fill={`url(#colorGradient-${color})`} 
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default StockChart;