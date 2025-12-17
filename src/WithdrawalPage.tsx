import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useResponsive } from './hooks/useResponsive';

export default function WithdrawalPage() {
  const navigate = useNavigate();
  const { isMobile, isTablet } = useResponsive();
  const [walletAddress, setWalletAddress] = useState('');
  const [amount, setAmount] = useState('');
  const [selectedCrypto, setSelectedCrypto] = useState('Bitcoin');

  const handleWithdraw = () => {
    if (!walletAddress || !amount) {
      alert('Please fill in all fields');
      return;
    }
    console.log('Withdrawing:', { selectedCrypto, amount, walletAddress });
    alert(`Withdrawal request submitted!\n${amount} ${selectedCrypto} to ${walletAddress}`);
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
        alignItems: 'center',
        gap: isMobile ? '12px' : '20px',
        marginBottom: isMobile ? '30px' : '50px'
      }}>
        <button
          aria-label="Go back"
          onClick={() => navigate('/crypto-detail')}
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
        <h1 style={{
          fontSize: isMobile ? '24px' : isTablet ? '28px' : '32px',
          fontWeight: 'bold',
          margin: 0
        }}>Withdraw Funds</h1>
      </div>

      {/* Withdrawal Form */}
      <div style={{
        maxWidth: isMobile ? '100%' : '600px',
        margin: '0 auto',
        width: '100%'
      }}>
        {/* Select Cryptocurrency */}
        <div style={{ marginBottom: isMobile ? '25px' : '30px', width: '100%' }}>
          <label htmlFor="crypto-select" style={{
            display: 'block',
            fontSize: isMobile ? '12px' : '14px',
            color: '#9ca3af',
            marginBottom: '10px',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            fontWeight: '600',
            width: '100%'
          }}>
            Select Cryptocurrency
          </label>
          <select
            id="crypto-select"
            name="cryptocurrency"
            value={selectedCrypto}
            onChange={(e) => setSelectedCrypto(e.target.value)}
            style={{
              width: '100%',
              padding: isMobile ? '14px' : '16px',
              fontSize: isMobile ? '15px' : '16px',
              backgroundColor: '#1f2937',
              color: '#fff',
              border: '2px solid #374151',
              borderRadius: isMobile ? '10px' : '12px',
              cursor: 'pointer',
              outline: 'none',
              boxSizing: 'border-box'
            }}
          >
            <option value="Bitcoin">Bitcoin (BTC)</option>
            <option value="Ethereum">Ethereum (ETH)</option>
            <option value="Tether">Tether (USDT)</option>
            <option value="Tesla">Tesla (TSLA)</option>
          </select>
        </div>

        {/* Amount */}
        <div style={{ marginBottom: isMobile ? '25px' : '30px', width: '100%' }}>
          <label htmlFor="amount-input" style={{
            display: 'block',
            fontSize: isMobile ? '12px' : '14px',
            color: '#9ca3af',
            marginBottom: '10px',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            fontWeight: '600',
            width: '100%'
          }}>
            Amount
          </label>
          <div style={{ position: 'relative', width: '100%' }}>
            <input
              id="amount-input"
              type="number"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              style={{
                width: '100%',
                padding: isMobile ? '14px' : '16px',
                paddingRight: isMobile ? '70px' : '80px',
                fontSize: isMobile ? '18px' : '20px',
                fontWeight: '600',
                backgroundColor: '#1f2937',
                color: '#fff',
                border: '2px solid #374151',
                borderRadius: isMobile ? '10px' : '12px',
                outline: 'none',
                transition: 'border-color 0.2s',
                boxSizing: 'border-box'
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = '#22d3ee';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = '#374151';
              }}
            />
            <span style={{
              position: 'absolute',
              right: '16px',
              top: '50%',
              transform: 'translateY(-50%)',
              fontSize: isMobile ? '14px' : '16px',
              color: '#9ca3af',
              fontWeight: '600'
            }}>
              {selectedCrypto === 'Bitcoin' ? 'BTC' : 
               selectedCrypto === 'Ethereum' ? 'ETH' : 
               selectedCrypto === 'Tether' ? 'USDT' : 'TSLA'}
            </span>
          </div>
          <p style={{
            fontSize: isMobile ? '12px' : '14px',
            color: '#6b7280',
            marginTop: '8px',
            width: '100%',
            wordBreak: 'break-word'
          }}>
            Available: 0.5 {selectedCrypto === 'Bitcoin' ? 'BTC' : 
                             selectedCrypto === 'Ethereum' ? 'ETH' : 
                             selectedCrypto === 'Tether' ? 'USDT' : 'TSLA'}
          </p>
        </div>

        {/* Wallet Address */}
        <div style={{ marginBottom: isMobile ? '25px' : '30px', width: '100%' }}>
          <label htmlFor="wallet-address" style={{
            display: 'block',
            fontSize: isMobile ? '12px' : '14px',
            color: '#9ca3af',
            marginBottom: '10px',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            fontWeight: '600',
            width: '100%'
          }}>
            Recipient Wallet Address
          </label>
          <textarea
            id="wallet-address"
            placeholder="Paste wallet address here..."
            value={walletAddress}
            onChange={(e) => setWalletAddress(e.target.value)}
            rows={isMobile ? 2 : 3}
            style={{
              width: '100%',
              padding: isMobile ? '14px' : '16px',
              fontSize: isMobile ? '14px' : '16px',
              backgroundColor: '#1f2937',
              color: '#fff',
              border: '2px solid #374151',
              borderRadius: isMobile ? '10px' : '12px',
              outline: 'none',
              resize: 'vertical',
              fontFamily: 'monospace',
              transition: 'border-color 0.2s',
              boxSizing: 'border-box'
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = '#22d3ee';
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = '#374151';
            }}
          />
          <p style={{
            fontSize: isMobile ? '12px' : '14px',
            color: '#6b7280',
            marginTop: '8px',
            width: '100%',
            wordBreak: 'break-word'
          }}>
            Please ensure the address is correct. Transactions cannot be reversed.
          </p>
        </div>

        {/* Transaction Summary */}
        <div style={{
          backgroundColor: '#1f2937',
          borderRadius: isMobile ? '12px' : '16px',
          padding: isMobile ? '18px' : '24px',
          marginBottom: isMobile ? '25px' : '30px',
          border: '1px solid #374151'
        }}>
          <h3 style={{
            fontSize: isMobile ? '15px' : '16px',
            fontWeight: '600',
            marginBottom: isMobile ? '14px' : '16px',
            color: '#fff'
          }}>Transaction Summary</h3>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '12px'
          }}>
            <span style={{ color: '#9ca3af', fontSize: isMobile ? '13px' : '14px' }}>Amount:</span>
            <span style={{ color: '#fff', fontSize: isMobile ? '13px' : '14px', fontWeight: '600' }}>
              {amount || '0.00'} {selectedCrypto === 'Bitcoin' ? 'BTC' : 
                                   selectedCrypto === 'Ethereum' ? 'ETH' : 
                                   selectedCrypto === 'Tether' ? 'USDT' : 'TSLA'}
            </span>
          </div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '12px'
          }}>
            <span style={{ color: '#9ca3af', fontSize: isMobile ? '13px' : '14px' }}>Network Fee:</span>
            <span style={{ color: '#fff', fontSize: isMobile ? '13px' : '14px', fontWeight: '600' }}>0.0001 BTC</span>
          </div>
          <div style={{
            height: '1px',
            backgroundColor: '#374151',
            margin: isMobile ? '14px 0' : '16px 0'
          }} />
          <div style={{
            display: 'flex',
            justifyContent: 'space-between'
          }}>
            <span style={{ color: '#fff', fontSize: isMobile ? '15px' : '16px', fontWeight: '600' }}>Total:</span>
            <span style={{ color: '#22d3ee', fontSize: isMobile ? '15px' : '16px', fontWeight: '700' }}>
              {amount ? (parseFloat(amount) + 0.0001).toFixed(4) : '0.0001'} {selectedCrypto === 'Bitcoin' ? 'BTC' : 
                                                                                selectedCrypto === 'Ethereum' ? 'ETH' : 
                                                                                selectedCrypto === 'Tether' ? 'USDT' : 'TSLA'}
            </span>
          </div>
        </div>

        {/* Withdraw Button */}
        <button
          onClick={handleWithdraw}
          style={{
            width: '100%',
            padding: isMobile ? '16px' : '18px',
            background: 'linear-gradient(135deg, #22d3ee 0%, #06b6d4 100%)',
            color: '#000',
            fontSize: isMobile ? '16px' : '18px',
            fontWeight: '700',
            border: 'none',
            borderRadius: isMobile ? '12px' : '16px',
            cursor: 'pointer',
            transition: 'transform 0.2s, box-shadow 0.2s',
            boxShadow: '0 4px 20px rgba(34, 211, 238, 0.3)',
            letterSpacing: '0.5px'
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
          Confirm Withdrawal
        </button>

        {/* Security Notice */}
        <div style={{
          marginTop: isMobile ? '25px' : '30px',
          padding: isMobile ? '14px' : '16px',
          backgroundColor: 'rgba(239, 68, 68, 0.1)',
          border: '1px solid rgba(239, 68, 68, 0.3)',
          borderRadius: isMobile ? '10px' : '12px'
        }}>
          <p style={{
            margin: 0,
            fontSize: isMobile ? '12px' : '14px',
            color: '#fca5a5',
            lineHeight: '1.6'
          }}>
            ⚠️ <strong>Security Notice:</strong> Always double-check the recipient address before confirming. Cryptocurrency transactions are irreversible.
          </p>
        </div>
      </div>
    </div>
  );
}