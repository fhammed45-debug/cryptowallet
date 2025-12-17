import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useResponsive } from './hooks/useResponsive';

export default function CryptoWalletOnboarding() {
  const navigate = useNavigate();
  const { isMobile, isTablet } = useResponsive();

  return (
    <div style={{
      backgroundColor: '#000',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: isMobile ? '20px' : '40px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <div style={{
        maxWidth: '400px',
        width: '100%',
        textAlign: 'center'
      }}>
        {/* 3D Phone Illustration */}
        <div style={{
          position: 'relative',
          marginBottom: isMobile ? '40px' : '60px',
          height: isMobile ? '300px' : isTablet ? '340px' : '380px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          {/* Phone */}
          <div style={{
            position: 'relative',
            width: isMobile ? '160px' : isTablet ? '180px' : '200px',
            height: isMobile ? '280px' : isTablet ? '320px' : '360px',
            background: 'linear-gradient(135deg, #4a9eff 0%, #2563eb 100%)',
            borderRadius: isMobile ? '28px' : '35px',
            padding: isMobile ? '10px' : '12px',
            boxShadow: '0 30px 60px rgba(37, 99, 235, 0.3)',
            transform: 'perspective(1000px) rotateY(-8deg) rotateX(3deg)',
            zIndex: 2
          }}>
            {/* Screen */}
            <div style={{
              width: '100%',
              height: '100%',
              backgroundColor: '#fff',
              borderRadius: isMobile ? '20px' : '25px',
              overflow: 'hidden',
              position: 'relative'
            }}>
              {/* App Content */}
              <div style={{
                padding: isMobile ? '20px 15px' : '30px 20px',
                background: 'linear-gradient(180deg, #e0f2fe 0%, #bae6fd 100%)',
                height: '70%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: isMobile ? '12px' : '15px',
                position: 'relative'
              }}>
                {/* SpaceX Logo */}
                <div style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  fontSize: isMobile ? '18px' : '24px',
                  fontWeight: 'bold',
                  color: '#1e293b',
                  letterSpacing: '2px',
                  opacity: 0.15,
                  fontFamily: 'Arial, sans-serif'
                }}>
                  SPACEX
                </div>

                {/* Alert Icon */}
                <div style={{
                  width: isMobile ? '40px' : '50px',
                  height: isMobile ? '40px' : '50px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #fb923c 0%, #f97316 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 8px 16px rgba(249, 115, 22, 0.3)',
                  marginBottom: isMobile ? '8px' : '10px',
                  zIndex: 1
                }}>
                  <span style={{
                    color: '#fff',
                    fontSize: isMobile ? '22px' : '28px',
                    fontWeight: 'bold'
                  }}>!</span>
                </div>

                {/* Content Lines */}
                {[1, 2, 3].map((i) => (
                  <div key={i} style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    gap: isMobile ? '8px' : '10px',
                    zIndex: 1
                  }}>
                    <div style={{
                      width: i === 1 ? '60%' : i === 2 ? '70%' : '50%',
                      height: isMobile ? '6px' : '8px',
                      backgroundColor: 'rgba(255, 255, 255, 0.9)',
                      borderRadius: '4px'
                    }} />
                    <div style={{
                      width: isMobile ? '16px' : '20px',
                      height: isMobile ? '16px' : '20px',
                      backgroundColor: 'rgba(59, 130, 246, 0.6)',
                      borderRadius: '4px'
                    }} />
                  </div>
                ))}
              </div>

              {/* Bottom Bar */}
              <div style={{
                position: 'absolute',
                bottom: isMobile ? '10px' : '12px',
                left: isMobile ? '10px' : '12px',
                right: isMobile ? '10px' : '12px',
                height: isMobile ? '38px' : '45px',
                background: 'linear-gradient(135deg, #22d3ee 0%, #06b6d4 100%)',
                borderRadius: isMobile ? '12px' : '15px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                padding: isMobile ? '0 12px' : '0 15px',
                boxShadow: '0 4px 12px rgba(6, 182, 212, 0.3)'
              }}>
                <div style={{
                  width: isMobile ? '20px' : '24px',
                  height: isMobile ? '20px' : '24px',
                  borderRadius: '50%',
                  border: '2.5px solid rgba(255, 255, 255, 0.9)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <div style={{
                    width: isMobile ? '5px' : '6px',
                    height: isMobile ? '8px' : '10px',
                    borderBottom: '2.5px solid rgba(255, 255, 255, 0.9)',
                    borderRight: '2.5px solid rgba(255, 255, 255, 0.9)',
                    transform: 'rotate(45deg) translateY(-2px)'
                  }} />
                </div>
              </div>
            </div>
          </div>

          {/* Left Card (Gray) - Hidden on mobile */}
          {!isMobile && (
            <div style={{
              position: 'absolute',
              left: '15%',
              width: isTablet ? '120px' : '140px',
              height: isTablet ? '75px' : '90px',
              background: 'linear-gradient(135deg, #6b7280 0%, #4b5563 100%)',
              borderRadius: '12px',
              transform: 'perspective(1000px) rotateY(25deg)',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
              zIndex: 1
            }} />
          )}

          {/* Right Card (Dark) - Hidden on mobile */}
          {!isMobile && (
            <div style={{
              position: 'absolute',
              right: '15%',
              width: isTablet ? '120px' : '140px',
              height: isTablet ? '75px' : '90px',
              background: 'linear-gradient(135deg, #374151 0%, #1f2937 100%)',
              borderRadius: '12px',
              transform: 'perspective(1000px) rotateY(-25deg)',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
              zIndex: 1,
              padding: '12px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px'
            }}>
              {[1, 2, 3].map((i) => (
                <div key={i} style={{
                  width: i === 1 ? '70%' : i === 2 ? '85%' : '60%',
                  height: '6px',
                  backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  borderRadius: '3px'
                }} />
              ))}
            </div>
          )}

          {/* Floating Paper Plane */}
          <div style={{
            position: 'absolute',
            top: '25%',
            right: isMobile ? '5%' : '10%',
            width: isMobile ? '40px' : '50px',
            height: isMobile ? '40px' : '50px',
            transform: 'rotate(-15deg)',
            animation: 'float 3s ease-in-out infinite',
            zIndex: 3
          }}>
            <div style={{
              width: '0',
              height: '0',
              borderLeft: isMobile ? '20px solid transparent' : '25px solid transparent',
              borderRight: isMobile ? '20px solid transparent' : '25px solid transparent',
              borderBottom: isMobile ? '40px solid #22d3ee' : '50px solid #22d3ee',
              transform: 'rotate(45deg)',
              filter: 'drop-shadow(0 4px 8px rgba(34, 211, 238, 0.4))'
            }} />
          </div>
        </div>

        {/* Text Content */}
        <h1 style={{
          color: '#fff',
          fontSize: isMobile ? '26px' : isTablet ? '28px' : '32px',
          fontWeight: '700',
          marginBottom: isMobile ? '12px' : '16px',
          lineHeight: '1.2'
        }}>
          Your personal crypto<br />wallet
        </h1>

        <p style={{
          color: '#9ca3af',
          fontSize: isMobile ? '14px' : '16px',
          lineHeight: '1.6',
          marginBottom: isMobile ? '30px' : '40px'
        }}>
          Its secure and support near about hundred<br />
          crypto currencies
        </p>

        {/* Get Started Button */}
        <button
          onClick={() => navigate('/portfolio')}
          style={{
            width: '100%',
            padding: isMobile ? '16px' : '18px',
            background: 'linear-gradient(135deg, #22d3ee 0%, #06b6d4 100%)',
            color: '#000',
            fontSize: isMobile ? '15px' : '16px',
            fontWeight: '600',
            border: 'none',
            borderRadius: '12px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            transition: 'transform 0.2s, box-shadow 0.2s',
            boxShadow: '0 4px 20px rgba(34, 211, 238, 0.3)'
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
          Get Started
          <ArrowRight size={isMobile ? 18 : 20} />
        </button>

        {/* Footer */}
        <footer style={{
          marginTop: isMobile ? '30px' : '40px',
          paddingTop: isMobile ? '15px' : '20px',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          color: '#6b7280',
          fontSize: isMobile ? '12px' : '14px',
          textAlign: 'center'
        }}>
          @2025 space x
        </footer>

        <style>{`
          @keyframes float {
            0%, 100% {
              transform: rotate(-15deg) translateY(0px);
            }
            50% {
              transform: rotate(-15deg) translateY(-15px);
            }
          }
        `}</style>
      </div>
    </div>
  );
}