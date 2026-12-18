import { Home, SidePage } from '@/pages';
import '@/styles/index.css';
import {
  Navigate,
  Route,
  HashRouter as Router,
  Routes,
} from 'react-router-dom';

// HashRouter keeps sub-pages working on GitHub Pages (no server-side rewrites).
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dev" element={<SidePage side="dev" />} />
        <Route path="/design" element={<SidePage side="design" />} />
        <Route path="/projects" element={<Navigate to="/dev" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
