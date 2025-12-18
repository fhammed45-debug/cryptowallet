import { ArrowLeft, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useResponsive } from './hooks/useResponsive';
import { useRealTimePrice } from './hooks/useRealTimePrice';
import TradingViewChart from './TradingViewChart';

export default function EthereumDetailPage() {
  const navigate = useNavigate();
  const { isMobile, isTablet } = useResponsive();
  const { price, change24h, marketCap, volume, isLoading } = useRealTimePrice('ethereum');

  const formatPrice = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value);
  };

  const formatLargeNumber = (value: number) => {
    if (value >= 1e12) return `$${(value / 1e12).toFixed(2)} t`;
    if (value >= 1e9) return `$${(value / 1e9).toFixed(1)} b`;
    if (value >= 1e6) return `$${(value / 1e6).toFixed(1)} m`;
    return formatPrice(value);
  };

  return (
    <div style={{
      backgroundColor: '#000',
      minHeight: '100vh',
      color: '#fff',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      padding: isMobile ? '20px' : isTablet ? '30px 40px' : '40px 80px',
      maxWidth: isMobile ? '100%' : '1400px',
      margin: '0 auto'
    }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: isMobile ? '30px' : '50px'
      }}>
        <button
          aria-label="Go back"
          onClick={() => navigate('/portfolio')}
          style={{
            background: 'transparent',
            border: 'none',
            color: '#22d3ee',
            cursor: 'pointer',
            padding: isMobile ? '8px' : '12px'
          }}
        >
          <ArrowLeft size={isMobile ? 24 : 32} />
        </button>
        <button
          aria-label="Add to favorites"
          style={{
            background: 'transparent',
            border: 'none',
            color: '#fff',
            cursor: 'pointer',
            padding: isMobile ? '8px' : '12px'
          }}
        >
          <Heart size={isMobile ? 24 : 32} />
        </button>
      </div>

      {/* Crypto Info */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: isMobile ? '15px' : '25px',
        marginBottom: isMobile ? '30px' : '50px',
        flexWrap: 'wrap'
      }}>
        <div style={{
          width: isMobile ? '60px' : isTablet ? '80px' : '100px',
          height: isMobile ? '60px' : isTablet ? '80px' : '100px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: isMobile ? '30px' : isTablet ? '38px' : '48px',
          fontWeight: 'bold',
          color: '#fff',
          flexShrink: 0
        }}>
          ◆
        </div>
        <div style={{ flex: 1, minWidth: '200px' }}>
          <p style={{
            margin: 0,
            fontSize: isMobile ? '14px' : '18px',
            color: '#9ca3af',
            marginBottom: isMobile ? '4px' : '8px'
          }}>Ethereum / ETH</p>
          <h1 style={{
            margin: 0,
            fontSize: isMobile ? '32px' : isTablet ? '42px' : '56px',
            fontWeight: 'bold'
          }}>
            {isLoading ? (
              <span style={{ color: '#6b7280' }}>Loading...</span>
            ) : (
              formatPrice(price)
            )}
          </h1>
        </div>
        <div style={{
          backgroundColor: change24h >= 0 ? 'rgba(34, 197, 94, 0.15)' : 'rgba(239, 68, 68, 0.15)',
          color: change24h >= 0 ? '#22c55e' : '#ef4444',
          padding: isMobile ? '8px 16px' : '12px 24px',
          borderRadius: '12px',
          fontSize: isMobile ? '14px' : '18px',
          fontWeight: '600',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          {change24h >= 0 ? '▲' : '▼'} {Math.abs(change24h).toFixed(2)}%
        </div>
      </div>

      {/* Stats Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr 1fr' : '1fr 1fr 1fr',
        gap: isMobile ? '20px' : isTablet ? '30px' : '40px',
        marginBottom: isMobile ? '30px' : '40px'
      }}>
        <div style={isMobile ? { gridColumn: '1 / -1' } : {}}>
          <p style={{
            margin: 0,
            fontSize: isMobile ? '11px' : '14px',
            color: '#6b7280',
            marginBottom: isMobile ? '6px' : '10px',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            fontWeight: '600'
          }}>POPULARITY</p>
          <p style={{
            margin: 0,
            fontSize: isMobile ? '24px' : '32px',
            fontWeight: '600'
          }}>#2</p>
        </div>
        <div>
          <p style={{
            margin: 0,
            fontSize: isMobile ? '11px' : '14px',
            color: '#6b7280',
            marginBottom: isMobile ? '6px' : '10px',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            fontWeight: '600'
          }}>MARKET CAP</p>
          <p style={{
            margin: 0,
            fontSize: isMobile ? '24px' : '32px',
            fontWeight: '600'
          }}>
            {isLoading ? '...' : formatLargeNumber(marketCap)}
          </p>
        </div>
        <div>
          <p style={{
            margin: 0,
            fontSize: isMobile ? '11px' : '14px',
            color: '#6b7280',
            marginBottom: isMobile ? '6px' : '10px',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            fontWeight: '600'
          }}>VOLUME 24H</p>
          <p style={{
            margin: 0,
            fontSize: isMobile ? '24px' : '32px',
            fontWeight: '600'
          }}>
            {isLoading ? '...' : formatLargeNumber(volume)}
          </p>
        </div>
      </div>

      {/* Real-Time TradingView Chart */}
      <div style={{
        background: 'linear-gradient(180deg, #1a1a1a 0%, #0a0a0a 100%)',
        borderRadius: isMobile ? '16px' : '24px',
        padding: isMobile ? '10px' : isTablet ? '15px' : '20px',
        marginBottom: isMobile ? '15px' : '25px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <TradingViewChart 
          symbol="ETHUSDT" 
          height={isMobile ? 300 : isTablet ? 400 : 500}
        />
        
        {/* Live indicator */}
        <div style={{
          position: 'absolute',
          top: '20px',
          right: '20px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          background: 'rgba(0, 0, 0, 0.7)',
          padding: '8px 12px',
          borderRadius: '8px',
          zIndex: 10
        }}>
          <div style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: '#22c55e',
            animation: 'pulse 2s infinite'
          }} />
          <span style={{ fontSize: '12px', color: '#fff', fontWeight: '600' }}>LIVE</span>
        </div>
      </div>

      {/* Updated Labels */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        marginBottom: isMobile ? '30px' : '50px',
        fontSize: isMobile ? '13px' : '16px',
        color: '#9ca3af',
        fontWeight: '500'
      }}>
        <span>Updates every 30s</span>
        <span style={{ color: '#22d3ee' }}>Real-time chart</span>
      </div>

      {/* Withdraw Button */}
      <button
        onClick={() => navigate('/withdrawal-eth')}
        style={{
          width: '100%',
          maxWidth: isMobile ? '100%' : '400px',
          padding: isMobile ? '18px' : '22px',
          background: 'linear-gradient(135deg, #22d3ee 0%, #06b6d4 100%)',
          color: '#000',
          fontSize: isMobile ? '16px' : '18px',
          fontWeight: '700',
          border: 'none',
          borderRadius: isMobile ? '16px' : '20px',
          cursor: 'pointer',
          transition: 'transform 0.2s, box-shadow 0.2s',
          boxShadow: '0 4px 20px rgba(34, 211, 238, 0.3)',
          textTransform: 'capitalize',
          letterSpacing: '0.5px',
          display: 'block',
          margin: '0 auto'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = '0 6px 25px rgba(34, 211, 238, 0.4)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 4px 20px rgba(34, 211, 238, 0.3)';
        }}
      >
        Withdraw
      </button>

      <style>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }
      `}</style>
    </div>
  );
}