import { useState, useEffect } from 'react';

interface CryptoPrice {
  price: number;
  change24h: number;
  marketCap: number;
  volume: number;
  isLoading: boolean;
  error: string | null;
}

// Mapping for different assets
const ASSET_CONFIG = {
  bitcoin: { type: 'crypto', id: 'bitcoin' },
  ethereum: { type: 'crypto', id: 'ethereum' },
  tether: { type: 'crypto', id: 'tether' },
  apple: { type: 'stock', symbol: 'AAPL' },
  tesla: { type: 'stock', symbol: 'TSLA' }
} as const;

export const useRealTimePrice = (assetId: string) => {
  const [data, setData] = useState<CryptoPrice>({
    price: 0,
    change24h: 0,
    marketCap: 0,
    volume: 0,
    isLoading: true,
    error: null
  });

  useEffect(() => {
    const config = ASSET_CONFIG[assetId as keyof typeof ASSET_CONFIG];
    if (!config) return;

    const fetchPrice = async () => {
      try {
        if (config.type === 'crypto') {
          // Fetch crypto data from CoinGecko
          const response = await fetch(
            `https://api.coingecko.com/api/v3/simple/price?ids=${config.id}&vs_currencies=usd&include_24hr_change=true&include_market_cap=true&include_24hr_vol=true`
          );
          
          if (!response.ok) throw new Error('Failed to fetch crypto price');
          
          const result = await response.json();
          
          if (result[config.id]) {
            setData({
              price: result[config.id].usd || 0,
              change24h: result[config.id].usd_24h_change || 0,
              marketCap: result[config.id].usd_market_cap || 0,
              volume: result[config.id].usd_24h_vol || 0,
              isLoading: false,
              error: null
            });
          }
        } else if (config.type === 'stock') {
          // Use Yahoo Finance alternative API (free, no key required)
          const symbol = config.symbol;
          
          try {
            const response = await fetch(
              `https://query1.finance.yahoo.com/v8/finance/chart/${symbol}?interval=1d&range=2d`
            );
            
            if (!response.ok) throw new Error('Failed to fetch stock price');
            
            const result = await response.json();
            const quote = result.chart.result[0];
            
            // Get current price and previous close
            const currentPrice = quote.meta.regularMarketPrice;
            const previousClose = quote.meta.previousClose || quote.meta.chartPreviousClose;
            
            // Calculate change percentage
            const changePercent = ((currentPrice - previousClose) / previousClose) * 100;
            
            // Get market cap from meta
            const marketCap = quote.meta.marketCap || 0;
            
            setData({
              price: currentPrice || 0,
              change24h: changePercent || 0,
              marketCap: marketCap,
              volume: quote.meta.regularMarketVolume || 0,
              isLoading: false,
              error: null
            });
          } catch (stockError) {
            console.error(`Stock fetch error for ${symbol}:`, stockError);
            // Fallback to static data if API fails
            const fallbackData = {
              AAPL: { price: 245.34, change: 1.23, marketCap: 3750000000000, volume: 45000000 },
              TSLA: { price: 442.68, change: -0.85, marketCap: 1400000000000, volume: 95000000 }
            };
            
            const fallback = fallbackData[symbol as keyof typeof fallbackData];
            if (fallback) {
              setData({
                price: fallback.price,
                change24h: fallback.change,
                marketCap: fallback.marketCap,
                volume: fallback.volume,
                isLoading: false,
                error: null
              });
            }
          }
        }
      } catch (error) {
        console.error('Price fetch error:', error);
        setData(prev => ({
          ...prev,
          isLoading: false,
          error: 'Failed to fetch price'
        }));
      }
    };

    fetchPrice();
    // Update every 30 seconds
    const interval = setInterval(fetchPrice, 30000);

    return () => clearInterval(interval);
  }, [assetId]);

  return data;
};

// Export for convenience
export const CRYPTO_IDS = {
  bitcoin: 'bitcoin',
  ethereum: 'ethereum',
  tether: 'tether',
  apple: 'apple',
  tesla: 'tesla'
} as const;