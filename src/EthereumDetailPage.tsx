import { ArrowLeft, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useResponsive } from './hooks/useResponsive';

export default function EthereumDetailPage() {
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
          }}>$1478.10</h1>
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
          ▲ 9.36%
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
          }}>$320.5 b</p>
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
          }}>$28.4 b</p>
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
            <linearGradient id="ethGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          
          <path
            d="M 0,280 L 80,160 L 160,220 L 240,180 L 320,130 L 400,100 L 480,150 L 560,115 L 640,200 L 720,170 L 800,215 L 880,190 L 960,250 L 1040,230 L 1120,310 L 1200,270 L 1200,440 L 0,440 Z"
            fill="url(#ethGradient)"
          />
          
          <path
            d="M 0,280 L 80,160 L 160,220 L 240,180 L 320,130 L 400,100 L 480,150 L 560,115 L 640,200 L 720,170 L 800,215 L 880,190 L 960,250 L 1040,230 L 1120,310 L 1200,270"
            stroke="#3b82f6"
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
        <span>MIN $1,342.20</span>
        <span>MAX $1,598.45</span>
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
    </div>
  );
}