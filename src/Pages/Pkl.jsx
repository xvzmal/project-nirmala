import React from "react";
import { Briefcase, Network, Monitor, Users, Calendar, MapPin } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

// Inisialisasi AOS
AOS.init({
  once: true,
  duration: 1200,
});

const PklSection = () => {
  const experience = {
    company: "Perumdam Tirta Wijaya Cilacap",
    position: "IT Support",
    duration: "2024",
    location: "Cilacap, Indonesia",
    summary: "Bertanggung jawab atas pemeliharaan infrastruktur TI, dukungan teknis, dan stabilitas jaringan.",
    responsibilities: [
      {
        icon: <Network className="w-5 h-5" />,
        title: "Konfigurasi Jaringan",
        description: "Mengatur dan memecahkan masalah jaringan untuk konektivitas yang stabil.",
      },
      {
        icon: <Monitor className="w-5 h-5" />,
        title: "Pemeliharaan Hardware & Software",
        description: "Menginstal dan merawat perangkat keras serta lunak komputer.",
      },
      {
        icon: <Users className="w-5 h-5" />,
        title: "Dukungan Teknis Internal",
        description: "Memberikan bantuan teknis kepada pengguna internal.",
      },
      {
        icon: <Network className="w-5 h-5" />,
        title: "Manajemen Infrastruktur",
        description: "Membantu mengelola dan memantau server serta infrastruktur TI.",
      },
    ],
  };

  return (
    <section className="relative w-full py-20 bg-[#030014] overflow-hidden" id="PklExperience">
      {/* Subtle Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 via-transparent to-blue-900/10 pointer-events-none"></div>
      
      <div className="relative z-10 max-w-4xl mx-auto md:px-[10%] px-[5%]">
        {/* Section Header */}
        <div className="text-center pb-12" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Personal Experience
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Main Experience Card */}
        <div
          className="group relative bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-lg border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl transition-all duration-500 hover:border-purple-500/30 hover:shadow-purple-500/20"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          {/* Accent Gradient Bar */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 via-blue-500 to-purple-500 rounded-t-3xl"></div>
          
          {/* Card Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:text-purple-400 transition-colors duration-300">
                {experience.position}
              </h3>
              <p className="text-lg md:text-xl text-slate-300 mt-1">{experience.company}</p>
              <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-slate-400">
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {experience.duration}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {experience.location}
                </span>
              </div>
            </div>
            <div className="mt-4 md:mt-0 p-4 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-2xl border border-white/10">
              <Briefcase className="w-8 h-8 text-purple-400" />
            </div>
          </div>

          {/* Summary */}
          <p className="text-slate-300 leading-relaxed mb-8 border-t border-white/5 pt-6">
            {experience.summary}
          </p>

          {/* Responsibilities Grid */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Tanggung Jawab Utama</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {experience.responsibilities.map((resp, index) => (
                <div
                  key={index}
                  className="flex gap-3 p-4 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors duration-300"
                >
                  <div className="flex-shrink-0 p-2 bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-lg text-purple-400">
                    {resp.icon}
                  </div>
                  <div>
                    <p className="font-medium text-white text-sm">{resp.title}</p>
                    <p className="text-slate-400 text-xs mt-1">{resp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PklSection;