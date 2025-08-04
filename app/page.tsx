"use client";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";
import Image from "next/image";
import { TrendingUp, Users, Heart, Calendar } from "lucide-react";

// Data keuangan yang lebih komprehensif
const dataKeuangan = [
  { name: "Pemasukan", value: 3000000 },
  { name: "Pengeluaran", value: 1500000 },
  { name: "Saldo", value: 1500000 },
];

const dataPieChart = [
  { name: "Dana Kegiatan", value: 40, color: "#335975" },
  { name: "Operasional", value: 30, color: "#4A90E2" },
  { name: "Cadangan", value: 20, color: "#7BB3F0" },
  { name: "Sosial", value: 10, color: "#A8D0F7" },
];

const trendData = [
  { bulan: "Jan", saldo: 1200000 },
  { bulan: "Feb", saldo: 1350000 },
  { bulan: "Mar", saldo: 1500000 },
  { bulan: "Apr", saldo: 1450000 },
  { bulan: "Mei", saldo: 1600000 },
  { bulan: "Jun", saldo: 1750000 },
];

// Dokumentasi (bisa ditambah banyak)
const dokumentasi = [
  {
    id: 1,
    src: "/images/kebe1.jpg",
    deskripsi:
      "Kerja bakti membersihkan lingkungan sekitar untuk menciptakan kawasan yang bersih dan nyaman",
    tanggal: "15 Juli 2024",
    kategori: "Lingkungan",
  },
  {
    id: 2,
    src: "/images/kebe2.jpg",
    deskripsi:
      "Rapat koordinasi bulanan untuk merencanakan kegiatan IMMIG kedepan",
    tanggal: "22 Juli 2024",
    kategori: "Organisasi",
  },
  {
    id: 3,
    src: "/images/kebe3.jpg",
    deskripsi:
      "Kegiatan sosial IMMIG bersama warga dalam rangka mempererat silaturahmi",
    tanggal: "30 Juli 2024",
    kategori: "Sosial",
  },
  {
    id: 4,
    src: "/images/kebe4.jpg",
    deskripsi:
      "Workshop pengembangan diri dan keterampilan untuk anggota IMMIG",
    tanggal: "5 Agustus 2024",
    kategori: "Pendidikan",
  },
  {
    id: 5,
    src: "/images/kebe1.jpg",
    deskripsi: "Pelatihan kepemimpinan untuk generasi muda IMMIG",
    tanggal: "12 Agustus 2024",
    kategori: "Leadership",
  },
  {
    id: 6,
    src: "/images/kebe1.jpg",
    deskripsi: "Bakti sosial memberikan bantuan kepada masyarakat kurang mampu",
    tanggal: "20 Agustus 2024",
    kategori: "Sosial",
  },
];

const statistik = [
  { icon: Users, label: "Total Anggota", value: "43", color: "text-blue-600" },
  { icon: Heart, label: "Kegiatan Sosial", value: "10", color: "text-red-500" },
  {
    icon: Calendar,
    label: "Event Tahun Ini",
    value: "8",
    color: "text-green-600",
  },
  {
    icon: TrendingUp,
    label: "Pertumbuhan",
    value: "+15%",
    color: "text-purple-600",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EEF4F9] to-[#FCFEFF]">
      {/* Header Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#335975] to-[#4A90E2] text-white">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 py-16 sm:py-24">
          <div className="text-center">
            <h1 className="text-4xl sm:text-6xl font-bold mb-6 animate-fade-in">
              IMMIG
            </h1>
            <p className="text-xl sm:text-2xl mb-8 opacity-90 max-w-3xl mx-auto">
              Organisasi Pemuda Inspiratif untuk Masa Depan yang Lebih Baik
            </p>
            <div className="flex justify-center space-x-8">
              {statistik.map((stat, index) => (
                <div key={index} className="text-center">
                  <stat.icon className="w-8 h-8 mx-auto mb-2" />
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className="text-sm opacity-80">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 space-y-16">
        {/* Bagian Keuangan */}
        <section className="space-y-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-[#335975]">
              Transparansi Keuangan IMMIG
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Kelola keuangan organisasi dengan transparan dan akuntabel untuk
              kemajuan bersama
            </p>
          </div>

          {/* Cards Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {dataKeuangan.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-[#335975] hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-medium">
                      {item.name}
                    </p>
                    <p className="text-2xl font-bold text-[#335975] mt-1">
                      Rp {item.value.toLocaleString("id-ID")}
                    </p>
                  </div>
                  <div
                    className={`p-3 rounded-full ${
                      item.name === "Pemasukan"
                        ? "bg-green-100 text-green-600"
                        : item.name === "Pengeluaran"
                        ? "bg-red-100 text-red-600"
                        : "bg-blue-100 text-blue-600"
                    }`}
                  >
                    <TrendingUp className="w-6 h-6" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Bar Chart */}
            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-semibold mb-4 text-[#335975]">
                Overview Keuangan
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={dataKeuangan}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#EEF4F9" />
                    <XAxis dataKey="name" tick={{ fill: "#335975" }} />
                    <YAxis tick={{ fill: "#335975" }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#FCFEFF",
                        border: "1px solid #335975",
                        borderRadius: "8px",
                      }}
                    />
                    <Bar dataKey="value" fill="#335975" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Pie Chart */}
            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-semibold mb-4 text-[#335975]">
                Alokasi Dana
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={dataPieChart}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}%`}
                    >
                      {dataPieChart.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Trend Chart */}
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
            <h3 className="text-xl font-semibold mb-4 text-[#335975]">
              Trend Keuangan 6 Bulan Terakhir
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#EEF4F9" />
                  <XAxis dataKey="bulan" tick={{ fill: "#335975" }} />
                  <YAxis tick={{ fill: "#335975" }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#FCFEFF",
                      border: "1px solid #335975",
                      borderRadius: "8px",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="saldo"
                    stroke="#335975"
                    strokeWidth={3}
                    dot={{ fill: "#335975", strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        {/* Bagian Dokumentasi */}
        <section className="space-y-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-[#335975]">
              Dokumentasi Kebersamaan
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Momen-momen berharga dalam setiap kegiatan IMMIG yang mempererat
              tali persaudaraan
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {dokumentasi.map((item) => (
              <div
                key={item.id}
                className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative overflow-hidden">
                  <Image
                    src={item.src}
                    alt={item.deskripsi}
                    width={400}
                    height={250}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#335975] text-white px-3 py-1 rounded-full text-xs font-medium">
                      {item.kategori}
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-gray-500 flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {item.tanggal}
                    </span>
                  </div>
                  <p className="text-gray-700 leading-relaxed text-sm">
                    {item.deskripsi}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section className="bg-gradient-to-r from-[#335975] to-[#4A90E2] rounded-2xl p-8 sm:p-12 text-center text-white">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Bergabunglah dengan IMMIG
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Mari bersama-sama membangun masa depan yang lebih baik untuk
            generasi muda Indonesia
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-[#335975] px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 shadow-lg">
              Daftar Sekarang
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-[#335975] transition-all duration-300">
              Pelajari Lebih Lanjut
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
