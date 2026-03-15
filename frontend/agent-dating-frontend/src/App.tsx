import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Dashboard } from './pages/Dashboard';
import { ProfileEditor } from './pages/ProfileEditor';
import { MatchingView } from './pages/MatchingView';
import { ChatView } from './pages/ChatView';
import { Settings } from './pages/Settings';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/profile" element={<ProfileEditor />} />
        <Route path="/matching" element={<MatchingView />} />
        <Route path="/chat/:matchId" element={<ChatView />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
