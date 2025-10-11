import { useState, useEffect } from 'react';
import { CheckCircle } from 'lucide-react';

const Services = () => {
  const [showAll, setShowAll] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const conditions = [
    "Stroke",
    "Asma", 
    "Asam Lambung",
    "Kecetit",
    "Refleksi / Capek-Capek",
    "Vertigo",
    "Migren",
    "Sakit Pinggang",
    "Cidera Engkel",
    "Sinusitis",
    "Saraf Kejepit",
    "Dislokasi Tulang",
    "Frozen Shoulder",
    "Patah Tulang",
    "DLL"
  ];

  // Cek apakah user sedang di layar kecil
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768); // <768px = mobile
    };
    handleResize(); // jalankan saat awal
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Logic: kalau di mobile dan belum showAll → tampil 5 item saja
  const visibleConditions = isMobile && !showAll
    ? conditions.slice(0, 5)
    : conditions;

  return (
    <section id="layanan" className="py-20 bg-gradient-to-br from-gray-50 to-yellow-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-gray-800 mb-4">
            Totok Saraf dan Sangkal Putung
          </h2>
          <p className="text-2xl font-bold text-gray-700 mb-8">Juga melayani:</p>
        </div>

        {/* Conditions Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto transition-all duration-500">
          {visibleConditions.map((condition, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition border-l-4 border-yellow-500 flex items-center space-x-4"
            >
              <CheckCircle className="w-6 h-6 text-yellow-500 flex-shrink-0" />
              <span className="text-lg font-semibold text-gray-800">
                {condition}
              </span>
            </div>
          ))}
        </div>

        {/* Tombol hanya muncul di layar kecil */}
        {isMobile && (
          <div className="mt-10 text-center">
            <button
              onClick={() => setShowAll(!showAll)}
              className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold px-8 py-3 rounded-lg transition shadow-md"
            >
              {showAll ? 'Tampilkan Lebih Sedikit' : 'Tampilkan Lebih Banyak'}
            </button>
          </div>
        )}

        {/* Footer Text */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 text-lg">
            Dan masih banyak keluhan kesehatan lainnya yang dapat kami tangani
          </p>
        </div>
      </div>
    </section>
  );
};

export default Services;
