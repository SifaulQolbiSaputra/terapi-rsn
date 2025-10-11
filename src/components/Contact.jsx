import { Phone, MapPin, Clock, ExternalLink } from 'lucide-react';

const Contact = () => {
  return (
    <>
      {/* Contact Section */}
      <section id="kontak" className="py-20 bg-gradient-to-br from-yellow-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-800 mb-4">
              Hubungi Kami
            </h2>
            <p className="text-lg text-gray-600">
              Segera konsultasikan keluhan kesehatan Anda
            </p>
          </div>

          {/* Contact Cards */}
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Phone */}
            <a
              href="https://wa.me/6287879053719"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white p-8 rounded-xl shadow-lg border-2 border-yellow-200 hover:border-yellow-400 hover:shadow-xl transition transform hover:-translate-y-1 cursor-pointer block"
            >
              <Phone className="w-12 h-12 text-yellow-500 mb-4" />
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Telepon / WhatsApp</h3>
              <p className="text-2xl font-bold text-yellow-600 mb-2">
                0878-7905-3719
              </p>
              <p className="text-gray-600">
                Klik untuk membuka WhatsApp dan langsung chat dengan kami 
              </p>
            </a>

            {/* Address */}
            <a
              href="https://maps.app.goo.gl/isK7bQCuYULoeVPi7"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white p-8 rounded-xl shadow-lg border-2 border-yellow-200 hover:border-yellow-400 hover:shadow-xl transition transform hover:-translate-y-1 cursor-pointer block"
            >
              <MapPin className="w-12 h-12 text-yellow-500 mb-4" />
              <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                Alamat <ExternalLink className="w-5 h-5 text-yellow-500" />
              </h3>
              <p className="text-lg text-gray-700 font-semibold mb-2">
                Jl. Mastrip, RT.4/RW.3, Warugunung, GG IX B, No 20, Kec. Karangpilang, Surabaya
              </p>
              <p className="text-gray-600">
                Klik untuk membuka lokasi di Google Maps 
              </p>
            </a>
          </div>

          {/* Operating Hours */}
          <div className="mt-12 bg-white p-8 rounded-xl shadow-lg max-w-4xl mx-auto border-2 border-yellow-200">
            <div className="flex flex-col md:flex-row items-start md:space-x-4 space-y-4 md:space-y-0">
              <Clock className="w-12 h-12 text-yellow-500 flex-shrink-0" />
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  Jam Operasional
                </h3>
                <div className="space-y-2 text-gray-700 text-lg">
                  <p><strong>Senin - Minggu:</strong> 08.00 - 21.00 WIB</p>
                </div>
                <div className="mt-4 bg-yellow-50 p-4 rounded-lg">
                  <p className="text-gray-700 font-semibold">
                    💡 Disarankan membuat janji terlebih dahulu
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-yellow-500 to-yellow-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
            Siap Untuk Memulai Terapi?
          </h2>
          <p className="text-xl text-white mb-8">
            Jangan biarkan keluhan kesehatan mengganggu aktivitas Anda
          </p>
          <a
            href="https://wa.me/6287879053719"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-col md:flex-row items-center justify-center bg-white text-yellow-600 px-10 py-4 rounded-lg hover:bg-gray-100 transition font-bold text-lg shadow-xl"
          >
            <span>Hubungi Sekarang:</span>
            <span className="md:ml-2 mt-1 md:mt-0">0878-7905-3719</span>
          </a>
        </div>
      </section>
    </>
  );
};

export default Contact;
