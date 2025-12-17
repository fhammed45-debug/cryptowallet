import { Routes, Route, Navigate } from 'react-router-dom';
import CryptoWalletOnboarding from './CryptoWalletOnboarding';
import CryptoPortfolioDashboard from './CryptoPortfolioDashboard';
import CryptoDetailPage from './CryptoDetailPage';
import BitcoinDetailPage from './BitcoinDetailPage';
import EthereumDetailPage from './EthereumDetailPage';
import TeslaDetailPage from './TeslaDetailPage';
import WithdrawalPage from './WithdrawalPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/onboarding" replace />} />
      <Route path="/onboarding" element={<CryptoWalletOnboarding />} />
      <Route path="/portfolio" element={<CryptoPortfolioDashboard />} />
      <Route path="/crypto-detail" element={<CryptoDetailPage />} />
      <Route path="/bitcoin-detail" element={<BitcoinDetailPage />} />
      <Route path="/ethereum-detail" element={<EthereumDetailPage />} />
      <Route path="/tesla-detail" element={<TeslaDetailPage />} />
      <Route path="/withdrawal" element={<WithdrawalPage />} />
      <Route path="/withdrawal-btc" element={<WithdrawalPage />} />
      <Route path="/withdrawal-eth" element={<WithdrawalPage />} />
      <Route path="/withdrawal-tesla" element={<WithdrawalPage />} />
    </Routes>
  );
}

export default App;