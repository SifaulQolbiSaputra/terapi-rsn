const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Footer Content */}
        <div className="grid md:grid-cols-3 gap-8 mb-8 text-center md:text-left">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start">
            <div className="text-2xl font-black mb-4">
              <span className="text-white">TERAPI </span>
              <span className="text-yellow-500">RSN</span>
            </div>
            <p className="text-gray-400">
              Yanmu Method - Traditional Medical Hacking
            </p>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="font-bold text-lg mb-4">Kontak</h4>
            <p className="text-gray-400 mb-2">📞 0878-7905-3719</p>
            <p className="text-gray-400">📍 Warugunung, Karangpilang, Surabaya</p>
          </div>

          {/* Operating Hours */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="font-bold text-lg mb-4">Jam Operasional</h4>
            <p className="text-gray-400">Senin - Minggu: 08.00 - 21.00</p>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400">
            © 2025 Terapi RSN. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
