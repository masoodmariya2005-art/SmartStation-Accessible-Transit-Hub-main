/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  Bus, 
  Wifi, 
  Thermometer, 
  RefreshCw, 
  Volume2, 
  AlertTriangle, 
  Info, 
  Map as MapIcon, 
  Lightbulb, 
  UserCircle,
  ArrowLeft,
  CheckCircle2,
  Radio
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
type Screen = 'arrivals' | 'controls' | 'guide';

// --- Components ---

const ArrivalsDisplay = () => {
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const arrivals = [
    { route: '102', destination: 'Central Market', platform: 'A', info: 'Low Floor', mins: 5, delayed: false },
    { route: '205', destination: 'West End', platform: 'B', info: 'Accessible', mins: 12, delayed: false },
    { route: '44', destination: 'North Station', platform: 'A', info: 'Delayed', mins: 18, delayed: true },
    { route: '89', destination: 'East Port', platform: 'C', info: '', mins: 24, delayed: false, opacity: 'opacity-60' },
  ];

  return (
    <div className="flex h-full w-full flex-col bg-white p-6 text-black">
      <header className="flex items-center justify-between border-b-8 border-black pb-6 mb-8">
        <div className="flex items-center gap-4">
          <Bus size={48} strokeWidth={3} />
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter uppercase">Bus Arrivals</h1>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-xl font-bold uppercase tracking-widest">Stop ID</span>
          <span className="text-4xl md:text-5xl font-black">4902</span>
        </div>
      </header>

      <main className="flex-1 space-y-4 overflow-y-auto">
        {arrivals.map((bus, idx) => (
          <div 
            key={idx} 
            className={`flex items-center justify-between border-4 border-black p-6 ${bus.delayed ? 'bg-black text-white' : 'bg-white text-black'} ${bus.opacity || ''}`}
          >
            <div className="flex flex-col">
              <div className="flex items-baseline gap-4">
                <span className="text-5xl md:text-7xl font-black">{bus.route}</span>
                <span className="text-2xl md:text-4xl font-bold uppercase">{bus.destination}</span>
              </div>
              <span className="text-xl md:text-2xl font-medium mt-2">
                Platform {bus.platform} {bus.info && `• ${bus.info}`}
              </span>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-5xl md:text-7xl font-black">{bus.mins}</span>
              <span className="text-xl md:text-2xl font-bold uppercase">Mins</span>
            </div>
          </div>
        ))}
      </main>

      <footer className="mt-8 pt-6 border-t-8 border-black flex flex-wrap justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <RefreshCw size={32} strokeWidth={3} />
          <p className="text-xl md:text-3xl font-bold uppercase tracking-tight">Last Updated: {currentTime}</p>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Wifi size={32} strokeWidth={3} />
            <span className="text-xl md:text-2xl font-bold">LIVE</span>
          </div>
          <div className="flex items-center gap-2">
            <Thermometer size={32} strokeWidth={3} />
            <span className="text-xl md:text-2xl font-bold">22°C</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

const TactileControls = () => {
  return (
    <div className="flex h-full w-full flex-col bg-[#f8f8f5] overflow-y-auto pb-24">
      <div className="flex items-center p-4 pb-2 justify-between border-b border-slate-200">
        <div className="text-slate-900 flex size-12 shrink-0 items-center justify-center cursor-pointer">
          <ArrowLeft size={32} />
        </div>
        <h2 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-12">Bus Station Interface</h2>
      </div>

      <div className="px-6 py-8">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold leading-tight mb-4">Tactile Control Panel</h1>
          <p className="text-lg text-slate-600 max-w-sm mx-auto">
            Physical assistance interface. Braille is located directly above each interactive element.
          </p>
        </div>

        <div className="space-y-8">
          {/* Yellow Button: Audio Info */}
          <div className="group relative flex flex-col items-center bg-white p-8 rounded-xl shadow-sm border-2 border-bus-yellow/20">
            <div aria-hidden="true" className="mb-4 text-slate-500 text-2xl tracking-[0.3em] font-bold">
              ⠁⠥⠙⠊⠕
            </div>
            <button className="w-32 h-32 rounded-full bg-bus-yellow flex items-center justify-center shadow-lg mb-6 ring-8 ring-bus-yellow/10 active:scale-95 transition-transform">
              <Volume2 size={64} className="text-slate-900" />
            </button>
            <div className="text-center">
              <p className="text-2xl font-bold text-slate-900">Audio Info</p>
              <p className="text-slate-600 font-medium">Yellow Button</p>
            </div>
          </div>

          {/* Green Button: Request Stop */}
          <div className="group relative flex flex-col items-center bg-white p-8 rounded-xl shadow-sm border-2 border-bus-green/20">
            <div aria-hidden="true" className="mb-4 text-slate-500 text-2xl tracking-[0.3em] font-bold">
              ⠗⠑⠟⠥⠑⠓⠞
            </div>
            <button className="w-32 h-32 rounded-full bg-bus-green flex items-center justify-center shadow-lg mb-6 ring-8 ring-bus-green/10 active:scale-95 transition-transform">
              <Bus size={64} className="text-white" />
            </button>
            <div className="text-center">
              <p className="text-2xl font-bold text-slate-900">Request Stop</p>
              <p className="text-slate-600 font-medium">Green Button</p>
            </div>
          </div>

          {/* Red Button: Emergency */}
          <div className="group relative flex flex-col items-center bg-white p-8 rounded-xl shadow-sm border-2 border-bus-red/20">
            <div aria-hidden="true" className="mb-4 text-slate-500 text-2xl tracking-[0.3em] font-bold">
              ⠑⠍⠑⠗⠛
            </div>
            <button className="w-32 h-32 rounded-full bg-bus-red flex items-center justify-center shadow-lg mb-6 ring-8 ring-bus-red/10 active:scale-95 transition-transform">
              <AlertTriangle size={64} className="text-white" />
            </button>
            <div className="text-center">
              <p className="text-2xl font-bold text-slate-900">Emergency</p>
              <p className="text-slate-600 font-medium">Red Button</p>
            </div>
          </div>
        </div>

        <div className="mt-12 bg-slate-100 rounded-lg p-6 flex items-center gap-4">
          <div className="flex-shrink-0 w-16 h-16 rounded-lg bg-slate-200 overflow-hidden">
            <img 
              className="w-full h-full object-cover" 
              src="https://picsum.photos/seed/transit-map/200/200" 
              alt="Station map"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <h4 className="font-bold text-lg">Station Status</h4>
            <p className="text-sm text-slate-500">Next bus arriving in 4 minutes</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const BeaconGuide = () => {
  return (
    <div className="flex h-full w-full flex-col bg-[#f8f8f5] overflow-y-auto pb-24">
      <div className="sticky top-0 z-50 bg-[#f8f8f5]/80 backdrop-blur-md px-4 py-4 flex items-center border-b border-slate-200">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-bus-yellow/20 text-slate-900">
          <ArrowLeft size={24} />
        </div>
        <h1 className="text-xl font-bold flex-1 text-center pr-12">Light Guide</h1>
      </div>

      <main className="max-w-md mx-auto p-6 space-y-8">
        <header className="text-center space-y-2">
          <h2 className="text-3xl font-extrabold tracking-tight">Understanding the Lights</h2>
          <p className="text-slate-600 text-lg">Watch the beacon at the bus stop</p>
        </header>

        {/* Legend Card 1: Pulsing Blue */}
        <div className="bg-white rounded-xl overflow-hidden shadow-xl border border-slate-100">
          <div className="p-6 flex flex-col items-center text-center space-y-6">
            <div className="relative flex items-center justify-center w-full h-48 bg-slate-50 rounded-lg">
              <div className="pulsing-blue w-24 h-24 rounded-full flex items-center justify-center">
                <Radio size={48} className="text-white" />
              </div>
              <div className="absolute bottom-4 left-0 right-0 px-8 flex justify-between items-center text-slate-400">
                <Bus size={32} />
                <div className="flex-1 border-t-4 border-dotted border-slate-300 mx-4"></div>
                <MapIcon size={32} className="text-bus-yellow" />
              </div>
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-blue-600">Pulsing Blue</h3>
              <p className="text-xl font-medium">Bus is 2 minutes away</p>
              <p className="text-slate-500 text-sm">The bus is approaching the stop shortly.</p>
            </div>
          </div>
        </div>

        {/* Legend Card 2: Solid Green */}
        <div className="bg-white rounded-xl overflow-hidden shadow-xl border border-slate-100">
          <div className="p-6 flex flex-col items-center text-center space-y-6">
            <div className="relative flex items-center justify-center w-full h-48 bg-slate-50 rounded-lg">
              <div className="solid-green w-24 h-24 rounded-full flex items-center justify-center">
                <CheckCircle2 size={48} className="text-white" />
              </div>
              <div className="absolute bottom-4 left-0 right-0 px-8 flex justify-center items-center gap-2 text-green-500">
                <Bus size={32} />
                <MapIcon size={32} />
              </div>
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-green-600">Solid Green</h3>
              <p className="text-xl font-medium">Arriving now</p>
              <p className="text-slate-500 text-sm">The bus has arrived. Please prepare to board.</p>
            </div>
          </div>
        </div>

        <div className="p-6 bg-bus-yellow/10 rounded-xl space-y-4">
          <div className="flex items-center gap-4">
            <Info size={32} className="text-slate-800" />
            <p className="font-bold text-lg leading-tight">Look up at the beacon pole near the curb.</p>
          </div>
          <div className="w-full h-40 bg-slate-200 rounded-lg overflow-hidden relative">
            <img 
              className="w-full h-full object-cover opacity-80" 
              src="https://picsum.photos/seed/bus-stop/600/400" 
              alt="Bus stop beacon"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
              <span className="text-white text-xs font-medium uppercase tracking-wider">Station Beacon Example</span>
            </div>
          </div>
        </div>

        <button className="w-full bg-bus-yellow hover:bg-bus-yellow/90 text-slate-900 font-bold py-6 rounded-xl text-xl shadow-lg transition-transform active:scale-95">
          Got it, thanks!
        </button>
      </main>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [activeScreen, setActiveScreen] = useState<Screen>('arrivals');

  return (
    <div className="relative flex h-screen w-full flex-col overflow-hidden bg-white">
      {/* E-ink Texture Overlay */}
      <div className="e-ink-texture" />

      {/* Screen Content */}
      <div className="flex-1 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeScreen}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="h-full w-full"
          >
            {activeScreen === 'arrivals' && <ArrivalsDisplay />}
            {activeScreen === 'controls' && <TactileControls />}
            {activeScreen === 'guide' && <BeaconGuide />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex justify-around items-center py-3 pb-8 z-[60]">
        <button 
          onClick={() => setActiveScreen('arrivals')}
          className={`flex flex-col items-center gap-1 transition-colors ${activeScreen === 'arrivals' ? 'text-black font-bold' : 'text-slate-400'}`}
        >
          <Bus size={24} />
          <span className="text-xs">Arrivals</span>
        </button>
        <button 
          onClick={() => setActiveScreen('guide')}
          className={`flex flex-col items-center gap-1 transition-colors ${activeScreen === 'guide' ? 'text-black font-bold' : 'text-slate-400'}`}
        >
          <Lightbulb size={24} />
          <span className="text-xs">Guide</span>
        </button>
        <button 
          onClick={() => setActiveScreen('controls')}
          className={`flex flex-col items-center gap-1 transition-colors ${activeScreen === 'controls' ? 'text-black font-bold' : 'text-slate-400'}`}
        >
          <UserCircle size={24} />
          <span className="text-xs">Controls</span>
        </button>
      </nav>
    </div>
  );
}
