import { Bell, ChevronDown, X, Home, PieChart, ArrowLeftRight, BarChart3, Settings } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useResponsive } from './hooks/useResponsive';
import { useRealTimePrice } from './hooks/useRealTimePrice';
import ElonMusk from './assets/ElonMusk.jpg';

export default function CryptoPortfolioDashboard() {
  const navigate = useNavigate();
  const { isMobile, isTablet, isDesktop } = useResponsive();
  
  // Fetch live prices for all cryptos
  const btcData = useRealTimePrice('bitcoin');
  const ethData = useRealTimePrice('ethereum');
  const appleData = useRealTimePrice('apple');
  const teslaData = useRealTimePrice('tesla');
  
  // Format price
  const formatPrice = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value);
  };

  // Calculate total portfolio value
  const calculatePortfolio = () => {
    const btcAmount = 0.5; // User owns 0.5 BTC
    const ethAmount = 2; // User owns 2 ETH
    const total = (btcData.price * btcAmount) + (ethData.price * ethAmount);
    return total;
  };

  const portfolioTotal = calculatePortfolio();

  return (
    <div style={{
      backgroundColor: '#000',
      minHeight: '100vh',
      color: '#fff',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      padding: isMobile ? '20px' : isTablet ? '30px 40px' : '40px 80px',
      maxWidth: isDesktop ? '1400px' : '100%',
      margin: '0 auto'
    }}>
      {/* Header */}
      <header style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: isMobile ? '30px' : '50px'
      }}>
        <div style={{
          width: isMobile ? '45px' : '60px',
          height: isMobile ? '45px' : '60px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          overflow: 'hidden',
          border: '2px solid #1f2937'
        }}>
          <img 
            src={ElonMusk}
            alt="Profile"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
        <button 
          aria-label="Notifications"
          style={{
            background: 'transparent',
            border: 'none',
            color: '#9ca3af',
            cursor: 'pointer',
            padding: '8px'
          }}>
          <Bell size={isMobile ? 24 : 28} />
        </button>
      </header>

      {/* Portfolio Balance */}
      <div style={{ marginBottom: isMobile ? '25px' : '40px' }}>
        <p style={{
          color: '#9ca3af',
          fontSize: isMobile ? '14px' : '18px',
          marginBottom: isMobile ? '8px' : '12px'
        }}>Portfolio Balance</p>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: isMobile ? '12px' : '20px',
          flexWrap: 'wrap'
        }}>
          <h1 style={{
            fontSize: isMobile ? '32px' : isTablet ? '42px' : '52px',
            fontWeight: 'bold',
            margin: 0
          }}>
            {btcData.isLoading || ethData.isLoading ? (
              <span style={{ color: '#6b7280' }}>Loading...</span>
            ) : (
              formatPrice(portfolioTotal)
            )}
          </h1>
          <span style={{
            backgroundColor: 'rgba(34, 197, 94, 0.15)',
            color: '#22c55e',
            padding: isMobile ? '8px 14px' : '10px 18px',
            borderRadius: '12px',
            fontSize: isMobile ? '14px' : '16px',
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}>
            ▲ LIVE
          </span>
        </div>
      </div>

      {/* My Portfolio Section */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: isMobile ? '15px' : '25px'
      }}>
        <h2 style={{
          fontSize: isMobile ? '18px' : '24px',
          fontWeight: '600',
          margin: 0
        }}>My Portfolio</h2>
        <button 
          aria-label="Select time period"
          style={{
            background: 'transparent',
            border: 'none',
            color: '#22d3ee',
            fontSize: isMobile ? '14px' : '16px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontWeight: '500'
          }}>
          Monthly <ChevronDown size={isMobile ? 16 : 20} />
        </button>
      </div>

      {/* Crypto Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr' : isTablet ? '1fr 1fr' : 'repeat(auto-fit, minmax(350px, 1fr))',
        gap: isMobile ? '15px' : '25px',
        marginBottom: isMobile ? '25px' : '40px'
      }}>
        {/* Bitcoin Card */}
        <div style={{
          background: 'linear-gradient(135deg, #1f1f1f 0%, #2a1a3a 100%)',
          borderRadius: isMobile ? '16px' : '20px',
          padding: isMobile ? '20px' : '30px',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: isMobile ? '10px' : '12px',
            marginBottom: isMobile ? '15px' : '20px'
          }}>
            <div style={{
              width: isMobile ? '40px' : '48px',
              height: isMobile ? '40px' : '48px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: isMobile ? '20px' : '24px',
              fontWeight: 'bold'
            }}>₿</div>
            <div>
              <p style={{ margin: 0, fontSize: isMobile ? '16px' : '18px', fontWeight: '600' }}>Bitcoin</p>
              <p style={{ margin: 0, fontSize: isMobile ? '12px' : '14px', color: '#9ca3af' }}>BTC</p>
            </div>
          </div>
          
          {/* Chart Wave */}
          <svg width="100%" height={isMobile ? "40" : "60"} style={{ marginBottom: isMobile ? '15px' : '20px' }}>
            <path
              d={isMobile 
                ? "M 0,20 Q 15,10 30,20 T 60,20 T 90,20 T 120,20"
                : "M 0,30 Q 25,15 50,30 T 100,30 T 150,30 T 200,30 T 250,30 T 300,30"
              }
              stroke="#a855f7"
              strokeWidth={isMobile ? "2" : "3"}
              fill="none"
            />
          </svg>

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <p style={{
              margin: 0,
              fontSize: isMobile ? '22px' : '28px',
              fontWeight: 'bold'
            }}>
              {btcData.isLoading ? 'Loading...' : formatPrice(btcData.price)}
            </p>
            <span style={{
              color: btcData.change24h >= 0 ? '#22c55e' : '#ef4444',
              fontSize: isMobile ? '14px' : '16px',
              fontWeight: '600'
            }}>
              {btcData.change24h >= 0 ? '▲' : '▼'} {Math.abs(btcData.change24h).toFixed(2)}%
            </span>
          </div>
        </div>

        {/* Ethereum Card */}
        <div style={{
          background: 'linear-gradient(135deg, #1f1f1f 0%, #1a2a3a 100%)',
          borderRadius: isMobile ? '16px' : '20px',
          padding: isMobile ? '20px' : '30px',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: isMobile ? '10px' : '12px',
            marginBottom: isMobile ? '15px' : '20px'
          }}>
            <div style={{
              width: isMobile ? '40px' : '48px',
              height: isMobile ? '40px' : '48px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: isMobile ? '20px' : '24px',
              fontWeight: 'bold'
            }}>◆</div>
            <div>
              <p style={{ margin: 0, fontSize: isMobile ? '16px' : '18px', fontWeight: '600' }}>Ethereum</p>
              <p style={{ margin: 0, fontSize: isMobile ? '12px' : '14px', color: '#9ca3af' }}>ETH</p>
            </div>
          </div>
          
          {/* Chart Wave */}
          <svg width="100%" height={isMobile ? "40" : "60"} style={{ marginBottom: isMobile ? '15px' : '20px' }}>
            <path
              d={isMobile 
                ? "M 0,25 Q 15,15 30,25 T 60,25 T 90,25 T 120,25"
                : "M 0,35 Q 25,20 50,35 T 100,35 T 150,35 T 200,35 T 250,35 T 300,35"
              }
              stroke="#3b82f6"
              strokeWidth={isMobile ? "2" : "3"}
              fill="none"
            />
          </svg>

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <p style={{
              margin: 0,
              fontSize: isMobile ? '22px' : '28px',
              fontWeight: 'bold'
            }}>
              {ethData.isLoading ? 'Loading...' : formatPrice(ethData.price)}
            </p>
            <span style={{
              color: ethData.change24h >= 0 ? '#22c55e' : '#ef4444',
              fontSize: isMobile ? '14px' : '16px',
              fontWeight: '600'
            }}>
              {ethData.change24h >= 0 ? '▲' : '▼'} {Math.abs(ethData.change24h).toFixed(2)}%
            </span>
          </div>
        </div>
      </div>

      {/* Refer Rewards Banner */}
      <div style={{
        background: 'linear-gradient(135deg, #22d3ee 0%, #06b6d4 100%)',
        borderRadius: isMobile ? '16px' : '20px',
        padding: isMobile ? '20px' : '30px 40px',
        marginBottom: isMobile ? '30px' : '50px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <button 
          aria-label="Close refer rewards banner"
          style={{
            position: 'absolute',
            top: isMobile ? '12px' : '20px',
            right: isMobile ? '12px' : '20px',
            background: 'rgba(0, 0, 0, 0.2)',
            border: 'none',
            borderRadius: '50%',
            width: isMobile ? '28px' : '32px',
            height: isMobile ? '28px' : '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: '#000'
          }}>
          <X size={isMobile ? 16 : 18} />
        </button>
        
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '15px'
        }}>
          <div>
            <p style={{
              margin: 0,
              fontSize: isMobile ? '11px' : '14px',
              color: '#0e7490',
              fontWeight: '600',
              marginBottom: isMobile ? '6px' : '8px'
            }}>Refer Rewards</p>
            <p style={{
              margin: 0,
              fontSize: isMobile ? '16px' : '22px',
              color: '#000',
              fontWeight: 'bold',
              lineHeight: '1.3'
            }}>Earn 50$ rewards on every<br />successful refers</p>
          </div>
          <div style={{
            fontSize: isMobile ? '50px' : '80px'
          }}>👍</div>
        </div>
      </div>

      {/* Market Statistics */}
      <h2 style={{
        fontSize: isMobile ? '18px' : '24px',
        fontWeight: '600',
        marginBottom: isMobile ? '15px' : '20px'
      }}>Market Statistics</h2>

      {/* Filter Tabs */}
      <div style={{
        display: 'flex',
        gap: isMobile ? '8px' : '12px',
        marginBottom: isMobile ? '20px' : '30px',
        overflowX: 'auto',
        paddingBottom: '5px'
      }}>
        {['24 hrs', 'Hot', 'Profit', 'Rising', 'Loss', 'Top Gain'].map((tab, i) => (
          <button key={tab} style={{
            background: i === 0 ? '#3b82f6' : '#1f2937',
            border: 'none',
            color: '#fff',
            padding: isMobile ? '10px 18px' : '12px 24px',
            borderRadius: isMobile ? '20px' : '24px',
            fontSize: isMobile ? '12px' : '14px',
            fontWeight: '500',
            cursor: 'pointer',
            whiteSpace: 'nowrap'
          }}>
            {tab}
          </button>
        ))}
      </div>

      {/* Crypto List with Live Prices */}
      <div style={{ marginBottom: '100px' }}>
        {[
          { name: 'Bitcoin', symbol: 'BTC', price: btcData.price, change: btcData.change24h, color: '#f59e0b', logo: '₿', route: '/bitcoin-detail', isLoading: btcData.isLoading },
          { name: 'Ethereum', symbol: 'ETH', price: ethData.price, change: ethData.change24h, color: '#3b82f6', logo: '◆', route: '/ethereum-detail', isLoading: ethData.isLoading },
          { name: 'Apple', symbol: 'AAPL', price: appleData.price, change: appleData.change24h, color: '#6b7280', logo: '', route: '/crypto-detail', isLoading: appleData.isLoading },
          { name: 'Tesla', symbol: 'TSLA', price: teslaData.price, change: teslaData.change24h, color: '#ef4444', logo: 'T', route: '/tesla-detail', isLoading: teslaData.isLoading }
        ].map((crypto) => (
          <div 
            key={crypto.name} 
            onClick={() => {
              console.log('Clicked:', crypto.name);
              navigate(crypto.route);
            }}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: isMobile ? '15px 0' : '20px 0',
              borderBottom: '1px solid #1f2937',
              cursor: 'pointer',
              transition: 'background 0.2s',
              gap: isMobile ? '10px' : '16px'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(34, 211, 238, 0.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? '12px' : '16px', flex: isMobile ? 'none' : 1 }}>
              <div style={{
                width: isMobile ? '44px' : '56px',
                height: isMobile ? '44px' : '56px',
                borderRadius: '50%',
                background: crypto.color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: isMobile ? '20px' : '24px',
                flexShrink: 0
              }}>{crypto.logo}</div>
              <div>
                <p style={{ margin: 0, fontSize: isMobile ? '15px' : '18px', fontWeight: '600' }}>{crypto.name}</p>
                <p style={{ margin: 0, fontSize: isMobile ? '12px' : '14px', color: '#9ca3af' }}>{crypto.symbol}</p>
              </div>
            </div>

            {/* Mini Chart - Hidden on mobile */}
            {!isMobile && (
              <svg width="150" height="50" style={{ flex: 1 }}>
                <path
                  d={crypto.change < 0 
                    ? "M 0,20 Q 40,35 80,25 T 150,35"
                    : "M 0,35 Q 40,20 80,25 T 150,10"
                  }
                  stroke={crypto.change < 0 ? '#ef4444' : crypto.color}
                  strokeWidth="3"
                  fill="none"
                />
              </svg>
            )}

            <div style={{ textAlign: 'right', flex: isMobile ? 'none' : 1 }}>
              <p style={{ margin: 0, fontSize: isMobile ? '15px' : '18px', fontWeight: '600' }}>
                {crypto.isLoading ? '...' : formatPrice(crypto.price)}
              </p>
              <p style={{
                margin: 0,
                fontSize: isMobile ? '12px' : '14px',
                color: crypto.change >= 0 ? '#22c55e' : '#ef4444'
              }}>
                {crypto.change >= 0 ? '▲' : '▼'} {Math.abs(crypto.change).toFixed(2)}%
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Navigation */}
      <nav style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        background: '#000',
        borderTop: '1px solid #1f2937',
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        padding: isMobile ? '12px 0' : '20px 0',
        zIndex: 10
      }}>
        {[
          { icon: Home, color: '#22d3ee', active: true },
          { icon: PieChart, color: '#9ca3af', active: false },
          { icon: ArrowLeftRight, color: '#22d3ee', active: false, special: true },
          { icon: BarChart3, color: '#9ca3af', active: false },
          { icon: Settings, color: '#9ca3af', active: false }
        ].map((item, i) => {
          const Icon = item.icon;
          return (
            <button
              key={i}
              aria-label={
                i === 0 ? 'Home' :
                i === 1 ? 'Portfolio' :
                i === 2 ? 'Exchange' :
                i === 3 ? 'Statistics' :
                'Settings'
              }
              style={{
                background: item.special ? 'linear-gradient(135deg, #22d3ee 0%, #06b6d4 100%)' : 'transparent',
                border: 'none',
                color: item.special ? '#000' : item.color,
                cursor: 'pointer',
                padding: item.special ? (isMobile ? '12px' : '16px') : (isMobile ? '8px' : '12px'),
                borderRadius: item.special ? (isMobile ? '12px' : '16px') : '0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'transform 0.2s'
              }}
            >
              <Icon size={isMobile ? 22 : 28} />
            </button>
          );
        })}
      </nav>
    </div>
  );
}