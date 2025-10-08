import { Zap, Target, Activity, Heart } from 'lucide-react';

const Method = () => {
  const features = [
    {
      icon: <Zap className="w-12 h-12" />,
      title: "Yanmu Method",
      description: "Metode terapi tradisional yang telah terbukti efektif menangani berbagai keluhan kesehatan."
    },
    {
      icon: <Target className="w-12 h-12" />,
      title: "Totok Saraf",
      description: "Teknik pemijatan pada titik-titik saraf untuk meredakan nyeri dan memperbaiki fungsi tubuh."
    },
    {
      icon: <Activity className="w-12 h-12" />,
      title: "Sangkal Putung",
      description: "pengobatan patah tulang tradisional yang menggunakan teknik pijat untuk menyambungkan tulang yang patah tanpa melalui pembedahan."
    },
    {
      icon: <Heart className="w-12 h-12" />,
      title: "Terapis Berpengalaman",
      description: "Ditangani oleh terapis profesional yang berpengalaman dan terlatih."
    }
  ];

  return (
    <section id="metode" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-gray-800 mb-4">
            Metode Terapi Kami
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Menggunakan Yanmu Method - Traditional Medical Hacking untuk penyembuhan holistik
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-yellow-50 to-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition border-2 border-yellow-200 hover:border-yellow-400"
            >
              <div className="text-yellow-500 mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Method;