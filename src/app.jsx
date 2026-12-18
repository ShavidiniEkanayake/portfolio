import { SmoothScroll } from '@/components/motion';
import { Home, SidePage } from '@/pages';
import '@/styles/index.css';
import { MotionConfig } from 'framer-motion';
import {
  Navigate,
  Route,
  HashRouter as Router,
  Routes,
} from 'react-router-dom';

// HashRouter keeps sub-pages working on GitHub Pages (no server-side rewrites).
function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <SmoothScroll />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dev" element={<SidePage side="dev" />} />
          <Route path="/creator" element={<SidePage side="creator" />} />
          <Route path="/design" element={<Navigate to="/creator" replace />} />
          <Route path="/projects" element={<Navigate to="/dev" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </MotionConfig>
  );
}

export default App;
