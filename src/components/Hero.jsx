// src/components/Hero.jsx
import HeroBg from '../assets/Background-Hero.jpg';

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative pt-16 overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${HeroBg})` }}
    >
      {/* Overlay tipis untuk meningkatkan kontras teks */}
      <div className="absolute inset-0 bg-black/30"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 relative z-10">
        <div className="text-center md:text-left">
          {/* Branding */}
          <div className="mb-6">
            <h1 className="text-5xl md:text-6xl font-black mb-2 text-white drop-shadow-lg">
              TERAPI <span className="text-yellow-400">RSN</span>
            </h1>
            <div className="text-xl font-bold text-red-400 mb-1 drop-shadow-lg">
              YANMU METHOD
            </div>
            <div className="text-sm font-semibold text-white/90 tracking-wider drop-shadow">
              TRADITIONAL MEDICAL HACKING
            </div>
          </div>

          {/* Headline */}
          <h2 className="text-3xl font-bold text-white drop-shadow-lg mb-4">
            Totok Saraf dan Sangkal Putung
          </h2>
          <p className="text-lg text-white/90 drop-shadow mb-8">
            Solusi terapi tradisional untuk berbagai keluhan kesehatan dengan
            metode yang telah terbukti efektif dan aman.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <button
              onClick={() => scrollToSection('kontak')}
              className="bg-yellow-500 text-white px-8 py-3 rounded-lg hover:bg-yellow-600 transition font-bold shadow-lg"
            >
              Hubungi Kami
            </button>
            <button
              onClick={() => scrollToSection('layanan')}
              className="bg-white text-yellow-600 px-8 py-3 rounded-lg hover:bg-gray-50 transition font-bold border-2 border-yellow-500"
            >
              Lihat Layanan
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
