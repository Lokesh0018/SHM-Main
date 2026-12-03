import { LazyMotion } from 'framer-motion';
import { AppRouter } from './router/AppRouter';

// Animation features load asynchronously; components use the lightweight `m.*` elements.
const loadMotionFeatures = () => import('./lib/motionFeatures').then((mod) => mod.default);

/**
 * App component serves as the application root, mounting the router schema.
 */
function App() {
  return (
    <LazyMotion features={loadMotionFeatures}>
      <AppRouter />
    </LazyMotion>
  );
}

export default App;
