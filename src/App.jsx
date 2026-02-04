import Hero from './components/Hero';
import Message from './components/Message';
import Traits from './components/Traits';
import Archives from './components/Archives';
import Covenant from './components/Covenant';
import Playlist from './components/Playlist';
import Menace from './components/Menace';
import Footer from './components/Footer';

function App() {
  return (
    <main className="relative">
      <div className="grain-overlay" />

      <div className="relative" style={{ zIndex: 10 }}>
        <Hero />

        <div className="container" style={{ maxWidth: '700px' }}>
          <Message />
          <Traits />
          <Covenant />
          <Menace />
        </div>

        <Footer />
      </div>

      {/* Subtle ambient glows */}
      <div className="fixed" style={{ top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0, overflow: 'hidden' }}>
        <div className="glow" style={{ top: '-20%', right: '-20%', width: '60%', height: '60%', backgroundColor: 'var(--withered-rose)', opacity: 0.15 }} />
        <div className="glow" style={{ bottom: '-15%', left: '-15%', width: '50%', height: '50%', backgroundColor: 'var(--dusky-plum)', opacity: 0.2 }} />
      </div>
    </main>
  );
}

export default App;
