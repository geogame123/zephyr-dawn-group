import { Routes, Route } from 'react-router-dom';
import AnalysisLoading from './pages/AnalysisLoading';
import ShareResults from './pages/ShareResults';
import Home from './pages/Home';
import ConnectAccounts from './pages/ConnectAccounts';
import ResultsDashboard from './pages/ResultsDashboard';
import ProfileHistory from './pages/ProfileHistory';

function App() {
  return (
      <Routes>
        <Route path="/analyzing" element={<AnalysisLoading />} />
        <Route path="/share" element={<ShareResults />} />
        <Route path="/" element={<Home />} />
        <Route path="/connect" element={<ConnectAccounts />} />
        <Route path="/dashboard" element={<ResultsDashboard />} />
        <Route path="/profile" element={<ProfileHistory />} />
      </Routes>
  );
}

export default App;
