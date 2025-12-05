import React, { useState } from 'react';
import { SceneCanvas } from './components/SceneCanvas';

const App: React.FC = () => {
  const [autoRotate, setAutoRotate] = useState(true);
  const [rotationSpeed, setRotationSpeed] = useState(1);
  const [resetSignal, setResetSignal] = useState(0);

  const handleReset = () => {
    setResetSignal((prev) => prev + 1);
  };

  return (
    <div className="app-root">
      <div className="control-panel">
        <h2 className="panel-title">Cube Controls</h2>

        <button className="panel-button" onClick={handleReset}>
          Reset rotation
        </button>

        <div className="panel-group">
          <label className="panel-label">
            Rotation speed
            <input
              type="range"
              min={0}
              max={2}
              step={0.1}
              value={rotationSpeed}
              onChange={(event) => setRotationSpeed(Number(event.target.value))}
            />
            <span className="panel-value">{rotationSpeed.toFixed(1)}x</span>
          </label>
        </div>

        <div className="panel-group">
          <label className="panel-checkbox">
            <input
              type="checkbox"
              checked={autoRotate}
              onChange={(event) => setAutoRotate(event.target.checked)}
            />
            Auto-rotation
          </label>
        </div>
      </div>

      <div className="canvas-wrapper">
        <SceneCanvas
          autoRotate={autoRotate}
          rotationSpeed={rotationSpeed}
          resetSignal={resetSignal}
        />
      </div>
    </div>
  );
};

export default App;
