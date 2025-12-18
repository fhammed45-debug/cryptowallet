import { useEffect, useRef } from 'react';

interface TradingViewChartProps {
  symbol: string;
  height?: number;
}

export default function TradingViewChart({ symbol, height = 500 }: TradingViewChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.innerHTML = '';

    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/tv.js';
    script.async = true;
    
    script.onload = () => {
      if (window.TradingView && container) {
        const chartContainer = document.createElement('div');
        chartContainer.id = `tradingview_${symbol}_${Date.now()}`;
        chartContainer.style.height = `${height}px`;
        container.appendChild(chartContainer);

        // Determine if symbol already has exchange prefix (e.g., "NASDAQ:TSLA")
        // If not, assume it's crypto and add BINANCE prefix
        const formattedSymbol = symbol.includes(':') ? symbol : `BINANCE:${symbol}`;

        new window.TradingView.widget({
          autosize: true,
          symbol: formattedSymbol,
          interval: '15',
          timezone: 'Etc/UTC',
          theme: 'dark',
          style: '1',
          locale: 'en',
          toolbar_bg: '#000000',
          enable_publishing: false,
          backgroundColor: '#000000',
          gridColor: '#1f2937',
          hide_top_toolbar: false,
          hide_legend: false,
          save_image: false,
          container_id: chartContainer.id
        });
      }
    };

    document.head.appendChild(script);

    return () => {
      if (container) {
        container.innerHTML = '';
      }
      const scripts = document.querySelectorAll('script[src="https://s3.tradingview.com/tv.js"]');
      scripts.forEach(s => {
        if (s.parentNode) {
          s.parentNode.removeChild(s);
        }
      });
    };
  }, [symbol, height]);

  return (
    <div 
      ref={containerRef}
      style={{
        width: '100%',
        height: `${height}px`,
        background: '#000'
      }}
    />
  );
}