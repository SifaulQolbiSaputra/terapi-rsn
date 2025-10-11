import TerapiImg from '../assets/Hero.jpg';

const About = () => {
  return (
    <section id="tentang" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Illustration */}
          <div className="flex items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-yellow-100 to-yellow-200">
            <img
              src={TerapiImg}
              alt="Ilustrasi Terapi RSN"
              className="w-full h-auto rounded-3xl object-cover md:h-[450px]"
            />
          </div>

          {/* Content */}
          <div>
            <h2 className="text-4xl font-black text-gray-800 mb-6">
              Tentang Terapi RSN – Rumah Sehat Nusantara
            </h2>
            <p className="text-lg text-gray-600 mb-4">
              Terapi RSN menggunakan <strong>Yanmu Method</strong> — sebuah pendekatan Traditional Medical Hacking
              yang menggabungkan teknik totok saraf dan sangkal putung untuk mengatasi berbagai keluhan kesehatan.
            </p>
            <p className="text-lg text-gray-600 mb-6">
              Dengan pengalaman bertahun-tahun, kami telah membantu ratusan pasien mengatasi berbagai masalah kesehatan
              mulai dari stroke, saraf kejepit, asam lambung, patah tulang, hingga berbagai keluhan lainnya. Layanan kami
              diberikan dengan <strong>biaya seikhlasnya</strong>, agar semua orang dapat merasakan manfaat kesehatan.
            </p>

            {/* Quote Box */}
            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-lg">
              <p className="text-gray-700 font-semibold">
                "Kesehatan adalah harta yang paling berharga. Percayakan pemulihan Anda kepada ahlinya."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
