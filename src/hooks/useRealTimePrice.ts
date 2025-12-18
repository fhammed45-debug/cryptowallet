import { useState, useEffect } from 'react';

interface CryptoPrice {
  price: number;
  change24h: number;
  marketCap: number;
  volume: number;
  isLoading: boolean;
  error: string | null;
}

export const useRealTimePrice = (cryptoId: string) => {
  const [data, setData] = useState<CryptoPrice>({
    price: 0,
    change24h: 0,
    marketCap: 0,
    volume: 0,
    isLoading: true,
    error: null
  });

  useEffect(() => {
    const fetchPrice = async () => {
      try {
        const response = await fetch(
          `https://api.coingecko.com/api/v3/simple/price?ids=${cryptoId}&vs_currencies=usd&include_24hr_change=true&include_market_cap=true&include_24hr_vol=true`
        );
        
        if (!response.ok) {
          throw new Error('Failed to fetch price');
        }
        
        const result = await response.json();
        
        if (result[cryptoId]) {
          setData({
            price: result[cryptoId].usd || 0,
            change24h: result[cryptoId].usd_24h_change || 0,
            marketCap: result[cryptoId].usd_market_cap || 0,
            volume: result[cryptoId].usd_24h_vol || 0,
            isLoading: false,
            error: null
          });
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
    const interval = setInterval(fetchPrice, 30000);

    return () => clearInterval(interval);
  }, [cryptoId]);

  return data;
};

// Crypto ID mapping for CoinGecko API
export const CRYPTO_IDS = {
  bitcoin: 'bitcoin',
  ethereum: 'ethereum',
  cardano: 'cardano',
  tether: 'tether'
} as const;