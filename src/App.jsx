import React, { useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Soundtrack from './components/Soundtrack';
import Gallery from './components/Gallery';
import Footer from './components/Footer';
import UIControls from './components/UIControls';
import MusicPlayer from './components/MusicPlayer';
import ThreeBackground from './components/ThreeBackground';
import CameraModal from './components/CameraModal';

function App() {
  const [shape, setShape] = useState('sphere');
  const [color, setColor] = useState('#64B5F6');
  const [handStatus, setHandStatus] = useState('');

  // Callback storage to trigger camera from Modal
  const [startCameraFunc, setStartCameraFunc] = useState(null);

  const registerCameraCallback = useCallback((func) => {
    // Need to wrap in another function: setStartCameraFunc(() => func)
    setStartCameraFunc(() => func);
  }, []);

  const handleEnableCamera = () => {
    if (startCameraFunc) {
      return startCameraFunc();
    }
    return Promise.reject("Camera init not ready");
  };

  return (
    <>
      <ThreeBackground
        shape={shape}
        color={color}
        setHandStatus={setHandStatus}
        registerCameraCallback={registerCameraCallback}
      />

      <Navbar />

      <main>
        <Hero />
        <Soundtrack />
        <Gallery />
        <Footer />
      </main>

      <MusicPlayer />

      <UIControls
        currentShape={shape}
        onShapeChange={setShape}
        currentColor={color}
        onColorChange={setColor}
        handStatus={handStatus}
      />

      <CameraModal onEnable={handleEnableCamera} />
    </>
  );
}

export default App;
