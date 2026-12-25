import { Component, Suspense, useRef } from 'react';

import useInView from '../hooks/useInView.js';
import supportsWebGL from '../scenes/supportsWebGL.js';

// Catches what try/catch cannot: errors thrown while a scene loads or renders
class SceneBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

// Shows a lazy 3D scene, or the fallback while it loads and where 3D is unavailable
const Scene = ({ scene: View, fallback = null, className, ...props }) => {
  const ref = useRef(null);
  const inView = useInView(ref);
  return (
    <div ref={ref} className={className} aria-hidden="true">
      {supportsWebGL ? (
        <SceneBoundary fallback={fallback}>
          <Suspense fallback={fallback}>
            <View {...props} running={inView} />
          </Suspense>
        </SceneBoundary>
      ) : (
        fallback
      )}
    </div>
  );
};

export default Scene;
