"use client";

import { useState } from "react";
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  ExternalLink,
  CheckCircle,
  Target,
  ArrowRight,
  Image,
  FileText,
  Play,
  Star,
} from "lucide-react";

const rencana = [
  {
    id: 1,
    judul: "Kerja Bakti Lapangan Voli",
    deskripsi:
      "Membersihkan dan merapikan lapangan voli untuk persiapan lomba 17 Agustusan",
    tanggal: "15 Agustus 2025",
    waktu: "07:00 - 10:00 WIB",
    lokasi: "Lapangan Voli Desa",
    peserta: "Semua Anggota IMMIG",
    penanggungJawab: "Rifki & Iguh",
    kategori: "Sosial",
    prioritas: "Tinggi",
  },
  {
    id: 2,
    judul: "Donor Darah Bersama PMI",
    deskripsi:
      "Kegiatan donor darah rutin bekerjasama dengan PMI Bantul untuk membantu sesama",
    tanggal: "20 Agustus 2025",
    waktu: "08:00 - 12:00 WIB",
    lokasi: "Balai Desa Imogiri",
    peserta: "Remaja 17+ tahun",
    penanggungJawab: "Dila & Fira",
    kategori: "Kesehatan",
    prioritas: "Sedang",
  },
  {
    id: 3,
    judul: "Workshop Kewirausahaan Muda",
    deskripsi:
      "Pelatihan kewirausahaan untuk remaja dengan menghadirkan narasumber dari UMKM sukses",
    tanggal: "25 Agustus 2025",
    waktu: "13:00 - 16:00 WIB",
    lokasi: "Gedung Serbaguna",
    peserta: "Remaja & Pemuda",
    penanggungJawab: "Tegar & Nanda",
    kategori: "Edukasi",
    prioritas: "Tinggi",
  },
  {
    id: 4,
    judul: "Tadarus Al-Qur'an Malam Jumat",
    deskripsi:
      "Kegiatan rutin tadarus bersama setiap malam Jumat untuk mempererat silaturahmi",
    tanggal: "30 Agustus 2025",
    waktu: "19:30 - 21:00 WIB",
    lokasi: "Masjid Nurul Huda",
    peserta: "Seluruh Remaja",
    penanggungJawab: "Kafi & Fadhli",
    kategori: "Keagamaan",
    prioritas: "Sedang",
  },
  {
    id: 5,
    judul: "Festival Budaya Lokal",
    deskripsi:
      "Pameran dan pertunjukan budaya lokal untuk melestarikan warisan budaya daerah",
    tanggal: "5 September 2025",
    waktu: "15:00 - 21:00 WIB",
    lokasi: "Lapangan Desa",
    peserta: "Masyarakat Umum",
    penanggungJawab: "Yoga & Ria",
    kategori: "Budaya",
    prioritas: "Tinggi",
  },
];

const selesai = [
  {
    id: 1,
    judul: "Pentas Seni Kemerdekaan",
    deskripsi:
      "Pertunjukan seni memperingati HUT RI ke-80 dengan berbagai penampilan dari anggota IMMIG",
    tanggal: "17 Agustus 2024",
    lokasi: "Pendopo Desa",
    peserta: "45 orang",
    rating: 4.8,
    kategori: "Seni & Budaya",
    link: "https://docs.google.com/pentas-seni-2024",
    foto: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=500&h=300&fit=crop",
    highlights: ["15 penampilan seni", "300+ penonton", "Kolaborasi 3 desa"],
  },
  {
    id: 2,
    judul: "Bakti Sosial Ramadhan",
    deskripsi:
      "Pembagian takjil gratis dan santunan untuk warga kurang mampu selama bulan Ramadhan",
    tanggal: "25 Maret 2024",
    lokasi: "Masjid & Rumah Warga",
    peserta: "35 orang",
    rating: 4.9,
    kategori: "Sosial",
    link: "https://docs.google.com/baksos-ramadhan",
    foto: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=500&h=300&fit=crop",
    highlights: [
      "500 takjil dibagikan",
      "50 paket sembako",
      "15 keluarga terbantu",
    ],
  },
  {
    id: 3,
    judul: "Tournament Futsal Antar RT",
    deskripsi:
      "Kompetisi futsal antar RT se-desa untuk mempererat persaudaraan dan sportivitas",
    tanggal: "10 Juli 2024",
    lokasi: "GOR SMP 1 Imogiri",
    peserta: "80 orang",
    rating: 4.7,
    kategori: "Olahraga",
    link: "https://docs.google.com/tournament-futsal",
    foto: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500&h=300&fit=crop",
    highlights: [
      "8 tim berpartisipasi",
      "3 hari kompetisi",
      "Trophy untuk juara",
    ],
  },
  {
    id: 4,
    judul: "Pelatihan Komputer Dasar",
    deskripsi:
      "Workshop komputer dasar untuk ibu-ibu PKK dan lansia agar tidak gagap teknologi",
    tanggal: "15 Juni 2024",
    lokasi: "Balai RW 02",
    peserta: "25 orang",
    rating: 4.6,
    kategori: "Edukasi",
    link: "https://docs.google.com/pelatihan-komputer",
    foto: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&h=300&fit=crop",
    highlights: ["Microsoft Office", "Internet browsing", "Media sosial"],
  },
  {
    id: 5,
    judul: "Gotong Royong Pembersihan Sungai",
    deskripsi:
      "Aksi bersih-bersih sungai untuk menjaga kelestarian lingkungan dan mencegah banjir",
    tanggal: "22 Mei 2024",
    lokasi: "Sungai Desa Imogiri",
    peserta: "60 orang",
    rating: 4.5,
    kategori: "Lingkungan",
    link: "https://docs.google.com/bersih-sungai",
    foto: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=300&fit=crop",
    highlights: [
      "2 ton sampah terangkut",
      "500m sungai dibersihkan",
      "Tanam 20 pohon",
    ],
  },
  {
    id: 6,
    judul: "Bazar UMKM Desa",
    deskripsi:
      "Pameran dan penjualan produk UMKM lokal untuk mendukung ekonomi kreatif warga",
    tanggal: "30 April 2024",
    lokasi: "Alun-alun Desa",
    peserta: "40 orang",
    rating: 4.4,
    kategori: "Ekonomi",
    link: "https://docs.google.com/bazar-umkm",
    foto: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=500&h=300&fit=crop",
    highlights: ["25 stand UMKM", "Rp 15 juta omzet", "Workshop bisnis"],
  },
];

export default function Activity() {
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [hoveredCard, setHoveredCard] = useState(null);

  const categories = [
    "Semua",
    "Sosial",
    "Kesehatan",
    "Edukasi",
    "Keagamaan",
    "Budaya",
    "Seni & Budaya",
    "Olahraga",
    "Lingkungan",
    "Ekonomi",
  ];

  const filteredSelesai =
    selectedCategory === "Semua"
      ? selesai
      : selesai.filter((item) => item.kategori === selectedCategory);

  const getPriorityColor = (prioritas) => {
    switch (prioritas) {
      case "Tinggi":
        return "bg-red-100 text-red-800 border-red-200";
      case "Sedang":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default:
        return "bg-green-100 text-green-800 border-green-200";
    }
  };

  const getCategoryColor = (kategori) => {
    const colors = {
      Sosial: "bg-blue-100 text-blue-800",
      Kesehatan: "bg-green-100 text-green-800",
      Edukasi: "bg-purple-100 text-purple-800",
      Keagamaan: "bg-emerald-100 text-emerald-800",
      Budaya: "bg-orange-100 text-orange-800",
      "Seni & Budaya": "bg-pink-100 text-pink-800",
      Olahraga: "bg-indigo-100 text-indigo-800",
      Lingkungan: "bg-teal-100 text-teal-800",
      Ekonomi: "bg-amber-100 text-amber-800",
    };
    return colors[kategori] || "bg-gray-100 text-gray-800";
  };

  return (
    <div className="min-h-screen p-6" style={{ backgroundColor: "#EEF4F9" }}>
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div
            className="inline-block p-3 rounded-full mb-4"
            style={{ backgroundColor: "#335975" }}
          >
            <Target className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold mb-4" style={{ color: "#335975" }}>
            Kegiatan IMMIG
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Ikuti berbagai rencana kegiatan menarik dari organisasi IMMIG dan
            lihat dokumentasi kegiatan yang telah terlaksana
          </p>
        </div>

        {/* Upcoming Activities */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div
              className="p-2 rounded-lg"
              style={{ backgroundColor: "#335975" }}
            >
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-3xl font-bold" style={{ color: "#335975" }}>
              Rencana Kegiatan
            </h2>
            <div
              className="flex-1 h-0.5 ml-4"
              style={{ backgroundColor: "#335975", opacity: 0.3 }}
            ></div>
          </div>

          <div className="grid gap-6">
            {rencana.map((item, idx) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
              >
                <div className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold border ${getPriorityColor(
                            item.prioritas
                          )}`}
                        >
                          Prioritas {item.prioritas}
                        </span>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(
                            item.kategori
                          )}`}
                        >
                          {item.kategori}
                        </span>
                      </div>

                      <h3
                        className="text-xl font-bold mb-2"
                        style={{ color: "#335975" }}
                      >
                        {item.judul}
                      </h3>
                      <p className="text-gray-600 mb-4 leading-relaxed">
                        {item.deskripsi}
                      </p>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-3">
                          <div className="flex items-center gap-2 text-sm">
                            <Calendar className="w-4 h-4 text-gray-500" />
                            <span>{item.tanggal}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <Clock className="w-4 h-4 text-gray-500" />
                            <span>{item.waktu}</span>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <div className="flex items-center gap-2 text-sm">
                            <MapPin className="w-4 h-4 text-gray-500" />
                            <span>{item.lokasi}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <Users className="w-4 h-4 text-gray-500" />
                            <span>{item.peserta}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col items-center gap-4 lg:min-w-[200px]">
                      <div
                        className="text-center p-4 rounded-xl"
                        style={{ backgroundColor: "#EEF4F9" }}
                      >
                        <div className="text-sm text-gray-600 mb-1">
                          Penanggung Jawab
                        </div>
                        <div
                          className="font-semibold"
                          style={{ color: "#335975" }}
                        >
                          {item.penanggungJawab}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-green-600 font-medium">
                        <CheckCircle className="w-4 h-4" />
                        Siap Dilaksanakan
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Completed Activities */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div
              className="p-2 rounded-lg"
              style={{ backgroundColor: "#335975" }}
            >
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-3xl font-bold" style={{ color: "#335975" }}>
              Kegiatan Selesai
            </h2>
            <div
              className="flex-1 h-0.5 ml-4"
              style={{ backgroundColor: "#335975", opacity: 0.3 }}
            ></div>
          </div>

          {/* Category Filter */}
          <div className="mb-8">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    selectedCategory === category
                      ? "text-white shadow-lg"
                      : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200"
                  }`}
                  style={
                    selectedCategory === category
                      ? { backgroundColor: "#335975" }
                      : {}
                  }
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Activity Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredSelesai.map((activity) => (
              <div
                key={activity.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden group border border-gray-100"
                onMouseEnter={() => setHoveredCard(activity.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Image Container */}
                <div className="relative overflow-hidden">
                  <img
                    src={activity.foto}
                    alt={activity.judul}
                    className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      e.target.src =
                        "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=500&h=300&fit=crop";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-4 left-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(
                        activity.kategori
                      )}`}
                    >
                      {activity.kategori}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="text-sm font-semibold">
                        {activity.rating}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="mb-4">
                    <h3
                      className="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors"
                      style={{ color: "#335975" }}
                    >
                      {activity.judul}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-3">
                      {activity.deskripsi}
                    </p>
                  </div>

                  {/* Activity Details */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Calendar className="w-4 h-4" />
                      <span>{activity.tanggal}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <MapPin className="w-4 h-4" />
                      <span>{activity.lokasi}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Users className="w-4 h-4" />
                      <span>{activity.peserta} peserta</span>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="mb-4">
                    <div
                      className="text-sm font-medium mb-2"
                      style={{ color: "#335975" }}
                    >
                      Highlight:
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {activity.highlights.slice(0, 2).map((highlight, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 text-xs rounded-full"
                          style={{
                            backgroundColor: "#EEF4F9",
                            color: "#335975",
                          }}
                        >
                          {highlight}
                        </span>
                      ))}
                      {activity.highlights.length > 2 && (
                        <span className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-600">
                          +{activity.highlights.length - 2} lainnya
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <a
                      href={activity.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-white font-medium hover:opacity-90 transition-all duration-300 group"
                      style={{ backgroundColor: "#335975" }}
                    >
                      <FileText className="w-4 h-4" />
                      <span>Dokumentasi</span>
                      <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>

                {/* Hover Effect Overlay */}
                {hoveredCard === activity.id && (
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 to-transparent pointer-events-none"></div>
                )}
              </div>
            ))}
          </div>

          {/* No Results */}
          {filteredSelesai.length === 0 && (
            <div className="text-center py-16">
              <div className="p-4 rounded-full bg-gray-100 inline-block mb-4">
                <FileText className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                Tidak ada kegiatan
              </h3>
              <p className="text-gray-500">
                Belum ada kegiatan selesai untuk kategori "{selectedCategory}"
              </p>
            </div>
          )}
        </div>

        {/* Stats Section */}
        <div className="mt-16 bg-white rounded-2xl shadow-lg p-8">
          <h3
            className="text-2xl font-bold text-center mb-8"
            style={{ color: "#335975" }}
          >
            Statistik Kegiatan IMMIG
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div
                className="text-3xl font-bold mb-2"
                style={{ color: "#335975" }}
              >
                {selesai.length}
              </div>
              <div className="text-gray-600">Kegiatan Selesai</div>
            </div>
            <div className="text-center">
              <div
                className="text-3xl font-bold mb-2"
                style={{ color: "#335975" }}
              >
                {rencana.length}
              </div>
              <div className="text-gray-600">Rencana Mendatang</div>
            </div>
            <div className="text-center">
              <div
                className="text-3xl font-bold mb-2"
                style={{ color: "#335975" }}
              >
                285
              </div>
              <div className="text-gray-600">Total Peserta</div>
            </div>
            <div className="text-center">
              <div
                className="text-3xl font-bold mb-2"
                style={{ color: "#335975" }}
              >
                4.6
              </div>
              <div className="text-gray-600">Rating Rata-rata</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
