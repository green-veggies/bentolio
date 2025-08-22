import Header from '../components/Header';
import Hero from '../components/Hero';
import Portrait from '../components/Portrait';
import Work from '../components/Work';
import About from '../components/About';
import Contact from '../components/Contact';
import Social from '../components/Social';

export default function Index() {
  return (
    <div className="min-h-screen bg-julia-pink p-6">
      <div className="max-w-[1440px] mx-auto">
        {/* Header */}
        <Header />
        
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Left Column - Hero and About */}
          <div className="lg:col-span-1 space-y-6">
            <Hero />
            <About />
          </div>
          
          {/* Middle Column - Portrait */}
          <div className="lg:col-span-1 flex justify-center">
            <Portrait />
          </div>
          
          {/* Right Column - Work */}
          <div className="lg:col-span-1">
            <Work />
          </div>
        </div>
        
        {/* Bottom Row - Contact and Social */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Contact />
          <Social />
        </div>
      </div>
    </div>
  );
}
