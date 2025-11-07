import React, { useState } from "react";
import { Award, ExternalLink, Copy, Check } from "lucide-react";

const Certificate = ({ name, issuer, driveUrl }) => {
  const [copied, setCopied] = useState(false);

  // FUNGSI YANG SUDAH DIPERBAIKI
  const convertToDirectLink = (url) => {
    if (!url) {
      console.log("URL is empty");
      return "#";
    }
    
    // Jika sudah direct, biarkan saja
    if (url.includes("uc?id=")) {
      console.log("URL is already direct:", url);
      return url;
    }
    
    // Pola untuk menangkap ID file dari link sharing
    const regex = /\/file\/d\/([a-zA-Z0-9_-]+)/;
    const match = url.match(regex);
    
    if (match && match[1]) {
      const fileId = match[1];
      // GUNAKAN file ID yang sudah DIEKSTRAK, bukan yang hardcoded
      const directLink = `https://drive.google.com/uc?id=${fileId}`;
      console.log("Successfully converted to direct link:", directLink);
      return directLink;
    }
    
    // Jika pola tidak cocok, kembalikan URL asli
    console.log("Could not convert URL, returning original:", url);
    return url;
  };

  const copyToClipboard = async (e) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(driveUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Gagal menyalin link: ", err);
    }
  };

  const directLink = convertToDirectLink(driveUrl);

  // TAMBAHKAN INI UNTUK DEBUG
  console.log("Certificate:", name);
  console.log("Original URL from props:", driveUrl);
  console.log("Final directLink for href:", directLink);

  return (
    <div
      className="group relative bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-lg border border-white/10 rounded-2xl p-6 shadow-xl transition-all duration-500 hover:border-purple-500/30 hover:shadow-purple-500/20 hover:scale-[1.02] h-full flex flex-col justify-between"
    >
      {/* Ikon Sertifikat */}
      <div className="p-3 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-xl w-fit mb-4">
        <Award className="w-8 h-8 text-purple-400" />
      </div>

      {/* Konten Informasi */}
      <div className="flex-grow">
        <h3 className="text-xl font-bold text-white mb-1 group-hover:text-purple-400 transition-colors duration-300">
          {name}
        </h3>
        <p className="text-sm text-slate-400 mb-4">{issuer}</p>
      </div>

      {/* Tombol Link ke Google Drive */}
      <div className="flex gap-2 mt-4">
        <a
          href={directLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-white text-sm font-medium rounded-lg transition-all duration-300 hover:scale-[1.05] hover:shadow-lg hover:shadow-[#6366f1]/20"
        >
          Lihat Sertifikat
          <ExternalLink className="w-4 h-4" />
        </a>
        
        <button
          onClick={copyToClipboard}
          className="inline-flex items-center justify-center p-2 bg-white/10 text-white text-sm font-medium rounded-lg transition-all duration-300 hover:bg-white/20"
          title="Salin link"
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
};

export default Certificate;