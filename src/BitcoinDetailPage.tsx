import { ArrowLeft, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useResponsive } from './hooks/useResponsive';
import TradingViewChart from './TradingViewChart';

export default function BitcoinDetailPage() {
  const navigate = useNavigate();
  const { isMobile, isTablet } = useResponsive();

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
          background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: isMobile ? '30px' : isTablet ? '38px' : '48px',
          fontWeight: 'bold',
          color: '#fff',
          flexShrink: 0
        }}>
          ₿
        </div>
        <div style={{ flex: 1, minWidth: '200px' }}>
          <p style={{
            margin: 0,
            fontSize: isMobile ? '14px' : '18px',
            color: '#9ca3af',
            marginBottom: isMobile ? '4px' : '8px'
          }}>Bitcoin / BTC</p>
          <h1 style={{
            margin: 0,
            fontSize: isMobile ? '32px' : isTablet ? '42px' : '56px',
            fontWeight: 'bold'
          }}>Live Price</h1>
        </div>
        <div style={{
          backgroundColor: 'rgba(34, 197, 94, 0.15)',
          color: '#22c55e',
          padding: isMobile ? '8px 16px' : '12px 24px',
          borderRadius: '12px',
          fontSize: isMobile ? '14px' : '18px',
          fontWeight: '600',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          ▲ Live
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
          }}>#1</p>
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
          }}>$845.2 b</p>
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
          }}>VOLUME</p>
          <p style={{
            margin: 0,
            fontSize: isMobile ? '24px' : '32px',
            fontWeight: '600'
          }}>$45.8 b</p>
        </div>
      </div>

      {/* Real-Time Chart */}
      <div style={{
        background: 'linear-gradient(180deg, #1a1a1a 0%, #0a0a0a 100%)',
        borderRadius: isMobile ? '16px' : '24px',
        padding: isMobile ? '10px' : isTablet ? '15px' : '20px',
        marginBottom: isMobile ? '15px' : '25px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <TradingViewChart 
          symbol="BTCUSDT" 
          height={isMobile ? 300 : isTablet ? 400 : 500}
        />
      </div>

      {/* Withdraw Button */}
      <button
        onClick={() => navigate('/withdrawal-btc')}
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
    </div>
  );
}