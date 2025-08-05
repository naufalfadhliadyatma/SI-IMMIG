"use client";
import React, { useState, useEffect } from "react";
import {
  Search,
  Users,
  Crown,
  UserCheck,
  FileText,
  DollarSign,
  Camera,
  Star,
  Megaphone,
  Wrench,
  Briefcase,
  Shield,
  Trophy,
  Heart,
  Mosque,
} from "lucide-react";

const anggota = [
  // Core Leadership
  {
    nama: "Fauzi",
    jabatan: "Ketua",
    divisi: "Ketua",
    icon: "Crown",
    level: "ketua",
  },
  {
    nama: "Rifki",
    jabatan: "Wakil Ketua",
    divisi: "Wakil Ketua",
    icon: "UserCheck",
    level: "wakil",
  },

  // Bendahara (Treasurer)
  {
    nama: "Nala",
    jabatan: "Bendahara I",
    divisi: "Bendahara",
    icon: "DollarSign",
    level: "koordinator",
  },
  {
    nama: "Ria",
    jabatan: "Bendahara II",
    divisi: "Bendahara",
    icon: "DollarSign",
    level: "koordinator",
  },

  // Sekretaris (Secretary)
  {
    nama: "Fadila",
    jabatan: "Sekretaris I",
    divisi: "Sekretaris",
    icon: "FileText",
    level: "koordinator",
  },
  {
    nama: "Safira",
    jabatan: "Sekretaris II",
    divisi: "Sekretaris",
    icon: "FileText",
    level: "koordinator",
  },

  // Sie Agama (Religious Affairs)
  {
    nama: "Iguh",
    jabatan: "Koordinator Sie Agama",
    divisi: "Sie Agama",
    icon: "Mosque",
    level: "koordinator",
  },
  {
    nama: "Lisa",
    jabatan: "Anggota Sie Agama",
    divisi: "Sie Agama",
    icon: "Mosque",
    level: "anggota",
  },
  {
    nama: "Rifi",
    jabatan: "Anggota Sie Agama",
    divisi: "Sie Agama",
    icon: "Mosque",
    level: "anggota",
  },
  {
    nama: "Fitri",
    jabatan: "Anggota Sie Agama",
    divisi: "Sie Agama",
    icon: "Mosque",
    level: "anggota",
  },

  // Sie Kebudayaan dan Olahraga (Culture and Sports)
  {
    nama: "Tegar",
    jabatan: "Koordinator Kebudayaan & Olahraga",
    divisi: "Sie Kebudayaan dan Olahraga",
    icon: "Trophy",
    level: "koordinator",
  },
  {
    nama: "Dira",
    jabatan: "Anggota Kebudayaan & Olahraga",
    divisi: "Sie Kebudayaan dan Olahraga",
    icon: "Trophy",
    level: "anggota",
  },
  {
    nama: "Nopi",
    jabatan: "Anggota Kebudayaan & Olahraga",
    divisi: "Sie Kebudayaan dan Olahraga",
    icon: "Trophy",
    level: "anggota",
  },
  {
    nama: "Nabila",
    jabatan: "Anggota Kebudayaan & Olahraga",
    divisi: "Sie Kebudayaan dan Olahraga",
    icon: "Trophy",
    level: "anggota",
  },
  {
    nama: "Akbar",
    jabatan: "Anggota Kebudayaan & Olahraga",
    divisi: "Sie Kebudayaan dan Olahraga",
    icon: "Trophy",
    level: "anggota",
  },

  // Sie Dana dan Usaha (Business Funds)
  {
    nama: "Yoga",
    jabatan: "Koordinator Dana & Usaha",
    divisi: "Sie Dana dan Usaha",
    icon: "Briefcase",
    level: "koordinator",
  },
  {
    nama: "Ninis",
    jabatan: "Anggota Dana & Usaha",
    divisi: "Sie Dana dan Usaha",
    icon: "Briefcase",
    level: "anggota",
  },
  {
    nama: "Nanda",
    jabatan: "Anggota Dana & Usaha",
    divisi: "Sie Dana dan Usaha",
    icon: "Briefcase",
    level: "anggota",
  },
  {
    nama: "Ida",
    jabatan: "Anggota Dana & Usaha",
    divisi: "Sie Dana dan Usaha",
    icon: "Briefcase",
    level: "anggota",
  },
  {
    nama: "Dian",
    jabatan: "Anggota Dana & Usaha",
    divisi: "Sie Dana dan Usaha",
    icon: "Briefcase",
    level: "anggota",
  },
  {
    nama: "Dafa",
    jabatan: "Anggota Dana & Usaha",
    divisi: "Sie Dana dan Usaha",
    icon: "Briefcase",
    level: "anggota",
  },

  // Sie Humas (Public Relations)
  {
    nama: "Arga",
    jabatan: "Koordinator Humas",
    divisi: "Sie Humas",
    icon: "Megaphone",
    level: "koordinator",
  },
  {
    nama: "Edi",
    jabatan: "Anggota Humas",
    divisi: "Sie Humas",
    icon: "Megaphone",
    level: "anggota",
  },
  {
    nama: "Indah",
    jabatan: "Anggota Humas",
    divisi: "Sie Humas",
    icon: "Megaphone",
    level: "anggota",
  },
  {
    nama: "Firza",
    jabatan: "Anggota Humas",
    divisi: "Sie Humas",
    icon: "Megaphone",
    level: "anggota",
  },
  {
    nama: "Asrof",
    jabatan: "Anggota Humas",
    divisi: "Sie Humas",
    icon: "Megaphone",
    level: "anggota",
  },
  {
    nama: "Rehan",
    jabatan: "Anggota Humas",
    divisi: "Sie Humas",
    icon: "Megaphone",
    level: "anggota",
  },
  {
    nama: "Fahri",
    jabatan: "Anggota Humas",
    divisi: "Sie Humas",
    icon: "Megaphone",
    level: "anggota",
  },
  {
    nama: "Riska",
    jabatan: "Anggota Humas",
    divisi: "Sie Humas",
    icon: "Megaphone",
    level: "anggota",
  },

  // Sie Sosial (Social Services)
  {
    nama: "Rizal",
    jabatan: "Koordinator Sosial",
    divisi: "Sie Sosial",
    icon: "Heart",
    level: "koordinator",
  },
  {
    nama: "Ekha",
    jabatan: "Anggota Sosial",
    divisi: "Sie Sosial",
    icon: "Heart",
    level: "anggota",
  },
  {
    nama: "Erna",
    jabatan: "Anggota Sosial",
    divisi: "Sie Sosial",
    icon: "Heart",
    level: "anggota",
  },
  {
    nama: "Inka",
    jabatan: "Anggota Sosial",
    divisi: "Sie Sosial",
    icon: "Heart",
    level: "anggota",
  },
  {
    nama: "Lathifah",
    jabatan: "Anggota Sosial",
    divisi: "Sie Sosial",
    icon: "Heart",
    level: "anggota",
  },

  // Sie Media dan Informasi (Media and Information)
  {
    nama: "Kapi",
    jabatan: "Koordinator Media & Informasi",
    divisi: "Sie Media dan Informasi",
    icon: "Camera",
    level: "koordinator",
  },
  {
    nama: "Fadhli",
    jabatan: "Anggota Media & Informasi",
    divisi: "Sie Media dan Informasi",
    icon: "Camera",
    level: "anggota",
  },
  {
    nama: "Bagus",
    jabatan: "Anggota Media & Informasi",
    divisi: "Sie Media dan Informasi",
    icon: "Camera",
    level: "anggota",
  },
  {
    nama: "Nisa",
    jabatan: "Anggota Media & Informasi",
    divisi: "Sie Media dan Informasi",
    icon: "Camera",
    level: "anggota",
  },
  {
    nama: "Syifa",
    jabatan: "Anggota Media & Informasi",
    divisi: "Sie Media dan Informasi",
    icon: "Camera",
    level: "anggota",
  },

  // Sie Keamanan dan Kedisiplinan (Security and Discipline)
  {
    nama: "Alfian",
    jabatan: "Koordinator Keamanan & Kedisiplinan",
    divisi: "Sie Keamanan dan Kedisiplinan",
    icon: "Shield",
    level: "koordinator",
  },
  {
    nama: "Satria",
    jabatan: "Anggota Keamanan & Kedisiplinan",
    divisi: "Sie Keamanan dan Kedisiplinan",
    icon: "Shield",
    level: "anggota",
  },
  {
    nama: "Fikri",
    jabatan: "Anggota Keamanan & Kedisiplinan",
    divisi: "Sie Keamanan dan Kedisiplinan",
    icon: "Shield",
    level: "anggota",
  },

  // Sie Perkap (Equipment)
  {
    nama: "Ilham",
    jabatan: "Koordinator Perlengkapan",
    divisi: "Sie Perlengkapan",
    icon: "Wrench",
    level: "koordinator",
  },
  {
    nama: "Ridwan",
    jabatan: "Anggota Perlengkapan",
    divisi: "Sie Perlengkapan",
    icon: "Wrench",
    level: "anggota",
  },
];

const iconComponents = {
  Crown,
  UserCheck,
  FileText,
  DollarSign,
  Camera,
  Star,
  Megaphone,
  Wrench,
  Briefcase,
  Shield,
  Trophy,
  Heart,
  Users,
  Mosque,
};

const divisiColors = {
  Ketua: "from-yellow-400 to-orange-500",
  "Wakil Ketua": "from-orange-400 to-red-500",
  Bendahara: "from-green-400 to-emerald-500",
  Sekretaris: "from-blue-400 to-indigo-500",
  "Sie Agama": "from-emerald-400 to-teal-500",
  "Sie Kebudayaan dan Olahraga": "from-amber-400 to-yellow-500",
  "Sie Dana dan Usaha": "from-purple-400 to-violet-500",
  "Sie Humas": "from-pink-400 to-rose-500",
  "Sie Sosial": "from-rose-400 to-pink-500",
  "Sie Media dan Informasi": "from-cyan-400 to-blue-500",
  "Sie Keamanan dan Kedisiplinan": "from-red-400 to-orange-500",
  "Sie Perlengkapan": "from-gray-400 to-slate-500",
};

const levelBadge = {
  ketua:
    "bg-gradient-to-r from-yellow-100 to-yellow-200 text-yellow-800 border-yellow-300",
  wakil:
    "bg-gradient-to-r from-orange-100 to-orange-200 text-orange-800 border-orange-300",
  koordinator:
    "bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800 border-blue-300",
  anggota:
    "bg-gradient-to-r from-gray-100 to-gray-200 text-gray-800 border-gray-300",
};

export default function MembersPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDivisi, setSelectedDivisi] = useState("Semua");
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const divisiList = ["Semua", ...new Set(anggota.map((a) => a.divisi))];

  const filteredAnggota = anggota.filter((a) => {
    const matchesSearch =
      a.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.jabatan.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.divisi.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDivisi =
      selectedDivisi === "Semua" || a.divisi === selectedDivisi;
    return matchesSearch && matchesDivisi;
  });

  // Group members by division with specific order
  const divisionOrder = [
    "Ketua",
    "Wakil Ketua",
    "Bendahara",
    "Sekretaris",
    "Sie Agama",
    "Sie Kebudayaan dan Olahraga",
    "Sie Dana dan Usaha",
    "Sie Humas",
    "Sie Sosial",
    "Sie Media dan Informasi",
    "Sie Keamanan dan Kedisiplinan",
    "Sie Perlengkapan",
  ];

  const groupedAnggota = divisionOrder.reduce((acc, divisi) => {
    const members = filteredAnggota.filter(
      (member) => member.divisi === divisi
    );
    if (members.length > 0) {
      acc[divisi] = members;
    }
    return acc;
  }, {});

  if (!isLoaded) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ backgroundColor: "#EEF4F9" }}
      >
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat data anggota...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#EEF4F9" }}>
      {/* Header Section */}
      <div
        className="relative overflow-hidden"
        style={{ backgroundColor: "#335975" }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-transparent"></div>
        <div className="relative px-6 py-16">
          <div className="max-w-7xl mx-auto text-center">
            <div className="flex items-center justify-center mb-6">
              <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/20">
                <Users className="w-10 h-10 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Struktur Organisasi IMMIG
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Daftar lengkap anggota IMMIG dengan {anggota.length} anggota yang
              terbagi dalam {Object.keys(divisiColors).length} divisi dan seksi
            </p>
          </div>
        </div>
      </div>

      {/* Controls Section */}
      <div className="max-w-7xl mx-auto px-6 -mt-8 relative z-10">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-4 items-center flex-1">
              {/* Search Bar */}
              <div className="relative max-w-md w-full">
                <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Cari nama, jabatan, atau divisi..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 outline-none"
                />
              </div>

              {/* Division Filter */}
              <select
                value={selectedDivisi}
                onChange={(e) => setSelectedDivisi(e.target.value)}
                className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 outline-none bg-white min-w-48"
              >
                {divisiList.map((divisi) => (
                  <option key={divisi} value={divisi}>
                    {divisi}
                  </option>
                ))}
              </select>
            </div>

            {/* Stats */}
            <div className="text-right">
              <p className="text-sm text-gray-500 mb-1">Total Anggota</p>
              <p className="text-2xl font-bold" style={{ color: "#335975" }}>
                {filteredAnggota.length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Members Table */}
      <div className="max-w-7xl mx-auto px-6 pb-16">
        {Object.entries(groupedAnggota).map(([divisi, members]) => (
          <div key={divisi} className="mb-12">
            {/* Division Header */}
            <div className="flex items-center mb-6">
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${divisiColors[divisi]} flex items-center justify-center mr-4 shadow-lg`}
              >
                {React.createElement(
                  iconComponents[members[0]?.icon] || Users,
                  {
                    className: "w-6 h-6 text-white",
                  }
                )}
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">{divisi}</h2>
                <p className="text-gray-600">{members.length} anggota</p>
              </div>
            </div>

            {/* Members Table */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead style={{ backgroundColor: "#335975" }}>
                    <tr>
                      <th className="px-6 py-4 text-left text-white font-semibold">
                        No
                      </th>
                      <th className="px-6 py-4 text-left text-white font-semibold">
                        Nama
                      </th>
                      <th className="px-6 py-4 text-left text-white font-semibold">
                        Jabatan
                      </th>
                      <th className="px-6 py-4 text-left text-white font-semibold">
                        Level
                      </th>
                      <th className="px-6 py-4 text-left text-white font-semibold">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {members.map((member, index) => {
                      const IconComponent =
                        iconComponents[member.icon] || Users;
                      return (
                        <tr
                          key={index}
                          className="border-b border-gray-100 hover:bg-gray-50 transition-colors duration-200"
                        >
                          <td className="px-6 py-4 text-gray-600 font-medium">
                            {index + 1}
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center">
                              <div
                                className={`w-10 h-10 rounded-full bg-gradient-to-br ${divisiColors[divisi]} flex items-center justify-center mr-3 shadow-md`}
                              >
                                <span className="text-white font-semibold text-sm">
                                  {member.nama.charAt(0).toUpperCase()}
                                </span>
                              </div>
                              <div>
                                <p className="font-semibold text-gray-800">
                                  {member.nama}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center">
                              <IconComponent className="w-5 h-5 text-gray-400 mr-2" />
                              <span className="text-gray-700 font-medium">
                                {member.jabatan}
                              </span>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span
                              className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${
                                levelBadge[member.level]
                              }`}
                            >
                              {member.level.charAt(0).toUpperCase() +
                                member.level.slice(1)}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 border border-green-300">
                              Aktif
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ))}

        {/* No Results */}
        {filteredAnggota.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Tidak ada hasil ditemukan
            </h3>
            <p className="text-gray-600">
              Coba ubah kata kunci pencarian atau filter divisi
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
