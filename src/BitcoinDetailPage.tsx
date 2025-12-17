import { ArrowLeft, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useResponsive } from './hooks/useResponsive';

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
          }}>$6780.00</h1>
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
          ▲ 11.76%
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

      {/* Time Period Tabs */}
      <div style={{
        display: 'flex',
        gap: isMobile ? '8px' : '15px',
        marginBottom: isMobile ? '20px' : '30px',
        overflowX: 'auto',
        paddingBottom: '10px'
      }}>
        {['1H', '1D', '1W', '1M', '1Y', 'All'].map((period, i) => (
          <button
            key={period}
            style={{
              background: i === 0 ? '#374151' : '#1f2937',
              border: 'none',
              color: '#fff',
              padding: isMobile ? '10px 20px' : '14px 32px',
              borderRadius: isMobile ? '12px' : '16px',
              fontSize: isMobile ? '13px' : '16px',
              fontWeight: '500',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              minWidth: isMobile ? '60px' : '80px',
              transition: 'background 0.2s'
            }}
          >
            {period}
          </button>
        ))}
      </div>

      {/* Chart */}
      <div style={{
        background: 'linear-gradient(180deg, #1a1a1a 0%, #0a0a0a 100%)',
        borderRadius: isMobile ? '16px' : '24px',
        padding: isMobile ? '20px' : isTablet ? '30px' : '40px',
        marginBottom: isMobile ? '15px' : '25px',
        position: 'relative',
        height: isMobile ? '250px' : isTablet ? '350px' : '500px'
      }}>
        <svg width="100%" height="100%" viewBox="0 0 1200 440" preserveAspectRatio="none">
          <defs>
            <linearGradient id="btcGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#d97706" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          
          <path
            d="M 0,250 L 80,130 L 160,200 L 240,150 L 320,100 L 400,70 L 480,120 L 560,85 L 640,170 L 720,140 L 800,185 L 880,160 L 960,220 L 1040,200 L 1120,280 L 1200,240 L 1200,440 L 0,440 Z"
            fill="url(#btcGradient)"
          />
          
          <path
            d="M 0,250 L 80,130 L 160,200 L 240,150 L 320,100 L 400,70 L 480,120 L 560,85 L 640,170 L 720,140 L 800,185 L 880,160 L 960,220 L 1040,200 L 1120,280 L 1200,240"
            stroke="#f59e0b"
            strokeWidth={isMobile ? "2" : "4"}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Min/Max Labels */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        marginBottom: isMobile ? '30px' : '50px',
        fontSize: isMobile ? '13px' : '16px',
        color: '#9ca3af',
        fontWeight: '500'
      }}>
        <span>MIN $6,421.50</span>
        <span>MAX $7,124.80</span>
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