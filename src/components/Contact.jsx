import { Phone, MapPin, Clock } from 'lucide-react';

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
            <div className="bg-white p-8 rounded-xl shadow-lg border-2 border-yellow-200">
              <Phone className="w-12 h-12 text-yellow-500 mb-4" />
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Telepon</h3>
              <a 
                href="tel:087879053719" 
                className="text-2xl font-bold text-yellow-600 hover:text-yellow-700 transition"
              >
                0878-7905-3719
              </a>
              <p className="text-gray-600 mt-4">
                Hubungi kami untuk konsultasi dan membuat janji
              </p>
            </div>

            {/* Address */}
            <div className="bg-white p-8 rounded-xl shadow-lg border-2 border-yellow-200">
              <MapPin className="w-12 h-12 text-yellow-500 mb-4" />
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Alamat</h3>
              <p className="text-lg text-gray-700 font-semibold mb-2">
                Jl. Mastrip, RT.4/RW.3, Warugunung,  
              </p>
              <p className="text-lg text-gray-700 font-semibold">
                GG IX B, No 20, Kec. Karangpilang, Surabaya
              </p>
            </div>
          </div>

          {/* Operating Hours */}
          <div className="mt-12 bg-white p-8 rounded-xl shadow-lg max-w-4xl mx-auto border-2 border-yellow-200">
            <div className="flex items-start space-x-4">
              <Clock className="w-8 h-8 text-yellow-500 flex-shrink-0 mt-1" />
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
            href="tel:087879053719"
            className="inline-block bg-white text-yellow-600 px-10 py-4 rounded-lg hover:bg-gray-100 transition font-bold text-lg shadow-xl"
          >
            Hubungi Sekarang: 0878-7905-3719
          </a>
        </div>
      </section>
    </>
  );
};

export default Contact;