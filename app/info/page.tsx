"use client";

import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Calendar,
  Users,
  MapPin,
  Trophy,
  DollarSign,
  User,
  Clock,
} from "lucide-react";

const rapat = [
  {
    tanggal: "12 Juli 2025",
    judul: "Persiapan Lomba 17 Agustusan",
    kategori: "Perencanaan Event",
    status: "Terbaru",
    ringkasan:
      "Pembahasan detail lomba kemerdekaan dan pembentukan panitia pelaksana",
    detail: {
      lomba17an: {
        tanggal: "10 Agustus 2025",
        lokasi: "Lapangan Voli",
        penanggungJawab: "Fauzi",
        ketua: "Rifki",
      },
      lombaDasawisma: {
        jenis: "Lomba Masak Singkong",
        fasilitas: "Meja dan 2 kg singkong per kelompok",
      },
      lombaAnak: [
        {
          kategori: "PAUD & TK",
          lomba: ["Estafet balon", "Mewarnai", "Mencocokkan warna"],
        },
        {
          kategori: "SD Kelas 1-3",
          lomba: ["Makan kerupuk", "Jatuhkan pensil botol", "Lempar botol"],
        },
        {
          kategori: "SD Kelas 4-6",
          lomba: ["Pecah balon air", "Tiup gelas", "Topi bergantung"],
        },
        {
          kategori: "SMP",
          lomba: ["Tari kardus (pargoy)", "Balap karung", "Bola terong"],
        },
      ],
      panitia: [
        { jabatan: "Penanggung Jawab", nama: "Fauzi" },
        { jabatan: "Ketua", nama: "Rifki" },
        { jabatan: "Sekretaris", nama: "Lisa" },
        { jabatan: "Bendahara", nama: "Nisa" },
        { jabatan: "Perlengkapan", nama: "Iguh & Rizal" },
        { jabatan: "Dokumentasi", nama: "Fadhli & Syifa" },
        { jabatan: "Humas", nama: "Arga" },
        { jabatan: "Konsumsi", nama: "Dila & Fira" },
        { jabatan: "Hadiah", nama: "Lathifah, Erna, Ida" },
        { jabatan: "MC", nama: "Kafi & Fira" },
        { jabatan: "Koordinator Lomba", nama: "Ilham" },
      ],
      anggaran: [
        { item: "Hadiah Lomba Masak Singkong", jumlah: "Rp 650.000" },
        { item: "Hadiah Lomba Anak-anak", jumlah: "Rp 300.000" },
      ],
      rapatSelanjutnya: {
        lokasi: "Rumah Lathifah",
        mc: "Ninis",
      },
    },
  },
  {
    tanggal: "8 Juni 2025",
    judul: "Aturan Kehadiran & Laporan Divisi",
    kategori: "Organisasi",
    status: "Arsip",
    ringkasan:
      "Penetapan aturan kehadiran dan laporan kemajuan dari semua divisi",
    detail: {
      aturanKehadiran: [
        "Izin diberikan via grup chat dengan bukti pesan suara atau video",
        "Tidak hadir 2x tanpa keterangan = teguran via pesan pribadi",
        "Tidak hadir 3x tanpa keterangan = kunjungan rumah oleh pengurus",
      ],
      laporanDivisi: [
        {
          nama: "Keagamaan",
          kegiatan: "Tadarus Al-Qur'an remaja setiap Kamis malam di masjid",
        },
        {
          nama: "Budaya & Olahraga",
          kegiatan:
            "Futsal putra (2x/bulan), Badminton putri (1x/bulan) di GOR SMP 1 Imogiri",
        },
        {
          nama: "Pendanaan & Usaha",
          kegiatan:
            "Rosok setiap Minggu pagi setelah rapat (30% kas organisasi, 70% masyarakat)",
        },
        {
          nama: "Humas, Sosial, Media, Logistik, Keamanan",
          kegiatan: "Semua divisi berjalan dengan baik",
        },
      ],
      catatanTambahan: [
        "Seragam baru (korsa) akan diberikan untuk anggota baru dan yang membutuhkan",
        "Rapat rutin setiap minggu kedua tiap bulan di rumah Ninis dengan MC Kafi",
      ],
    },
  },
];

export default function Info() {
  const [expandedCard, setExpandedCard] = useState(null);

  const toggleCard = (index) => {
    setExpandedCard(expandedCard === index ? null : index);
  };

  const getStatusColor = (status) => {
    return status === "Terbaru"
      ? "bg-green-100 text-green-800 border-green-200"
      : "bg-gray-100 text-gray-600 border-gray-200";
  };

  const getCategoryIcon = (kategori) => {
    return kategori === "Perencanaan Event" ? (
      <Trophy className="w-4 h-4" />
    ) : (
      <Users className="w-4 h-4" />
    );
  };

  return (
    <div className="min-h-screen p-6" style={{ backgroundColor: "#EEF4F9" }}>
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div
            className="inline-block p-3 rounded-full mb-4"
            style={{ backgroundColor: "#335975" }}
          >
            <Calendar className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold mb-4" style={{ color: "#335975" }}>
            Informasi Rapat Terbaru
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Ikuti perkembangan terbaru dari setiap pertemuan organisasi IMMIG
            dan tetap update dengan kegiatan-kegiatan yang akan datang
          </p>
        </div>

        {/* Meeting Cards */}
        <div className="space-y-6">
          {rapat.map((r, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
            >
              {/* Card Header */}
              <div className="p-6 border-b border-gray-100">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div
                      className="p-3 rounded-xl"
                      style={{ backgroundColor: "#EEF4F9" }}
                    >
                      {getCategoryIcon(r.kategori)}
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-2">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(
                            r.status
                          )}`}
                        >
                          {r.status}
                        </span>
                        <span className="text-sm text-gray-500 flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {r.tanggal}
                        </span>
                      </div>
                      <h3
                        className="text-xl font-bold mb-2"
                        style={{ color: "#335975" }}
                      >
                        {r.judul}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {r.ringkasan}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleCard(i)}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-white font-medium hover:opacity-90 transition-opacity"
                    style={{ backgroundColor: "#335975" }}
                  >
                    {expandedCard === i ? (
                      <>
                        <span>Tutup Detail</span>
                        <ChevronUp className="w-4 h-4" />
                      </>
                    ) : (
                      <>
                        <span>Lihat Detail</span>
                        <ChevronDown className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Expanded Content */}
              {expandedCard === i && (
                <div
                  className="p-6 space-y-8"
                  style={{ backgroundColor: "#FCFEFF" }}
                >
                  {/* June 8 Meeting Details */}
                  {i === 1 && (
                    <>
                      {/* Attendance Rules */}
                      <div className="grid md:grid-cols-2 gap-8">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                          <h4
                            className="text-lg font-semibold mb-4 flex items-center gap-2"
                            style={{ color: "#335975" }}
                          >
                            <Users className="w-5 h-5" />
                            Aturan Kehadiran
                          </h4>
                          <ul className="space-y-3">
                            {r.detail.aturanKehadiran?.map((aturan, idx) => (
                              <li key={idx} className="flex items-start gap-3">
                                <div
                                  className="w-2 h-2 rounded-full mt-2 flex-shrink-0"
                                  style={{ backgroundColor: "#335975" }}
                                ></div>
                                <span className="text-sm text-gray-700 leading-relaxed">
                                  {aturan}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Additional Notes */}
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                          <h4
                            className="text-lg font-semibold mb-4 flex items-center gap-2"
                            style={{ color: "#335975" }}
                          >
                            <Clock className="w-5 h-5" />
                            Catatan Tambahan
                          </h4>
                          <ul className="space-y-3">
                            {r.detail.catatanTambahan?.map((catatan, idx) => (
                              <li key={idx} className="flex items-start gap-3">
                                <div
                                  className="w-2 h-2 rounded-full mt-2 flex-shrink-0"
                                  style={{ backgroundColor: "#335975" }}
                                ></div>
                                <span className="text-sm text-gray-700 leading-relaxed">
                                  {catatan}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Division Reports */}
                      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h4
                          className="text-lg font-semibold mb-6 flex items-center gap-2"
                          style={{ color: "#335975" }}
                        >
                          <Users className="w-5 h-5" />
                          Laporan Divisi
                        </h4>
                        <div className="grid md:grid-cols-2 gap-6">
                          {r.detail.laporanDivisi?.map((divisi, idx) => (
                            <div
                              key={idx}
                              className="p-4 rounded-lg"
                              style={{ backgroundColor: "#EEF4F9" }}
                            >
                              <h5
                                className="font-semibold mb-2"
                                style={{ color: "#335975" }}
                              >
                                {divisi.nama}
                              </h5>
                              <p className="text-sm text-gray-700 leading-relaxed">
                                {divisi.kegiatan}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  )}

                  {/* July 12 Meeting Details */}
                  {i === 0 && (
                    <>
                      {/* Event Info */}
                      <div className="grid md:grid-cols-2 gap-8">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                          <h4
                            className="text-lg font-semibold mb-4 flex items-center gap-2"
                            style={{ color: "#335975" }}
                          >
                            <Trophy className="w-5 h-5" />
                            Info Lomba 17 Agustusan
                          </h4>
                          <div className="space-y-3">
                            <div className="flex items-center gap-3">
                              <Calendar className="w-4 h-4 text-gray-500" />
                              <span className="text-sm">
                                {r.detail.lomba17an?.tanggal}
                              </span>
                            </div>
                            <div className="flex items-center gap-3">
                              <MapPin className="w-4 h-4 text-gray-500" />
                              <span className="text-sm">
                                {r.detail.lomba17an?.lokasi}
                              </span>
                            </div>
                            <div className="flex items-center gap-3">
                              <User className="w-4 h-4 text-gray-500" />
                              <span className="text-sm">
                                PJ: {r.detail.lomba17an?.penanggungJawab}
                              </span>
                            </div>
                            <div className="flex items-center gap-3">
                              <User className="w-4 h-4 text-gray-500" />
                              <span className="text-sm">
                                Ketua: {r.detail.lomba17an?.ketua}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Budget */}
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                          <h4
                            className="text-lg font-semibold mb-4 flex items-center gap-2"
                            style={{ color: "#335975" }}
                          >
                            <DollarSign className="w-5 h-5" />
                            Anggaran
                          </h4>
                          <div className="space-y-3">
                            {r.detail.anggaran?.map((item, idx) => (
                              <div
                                key={idx}
                                className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0"
                              >
                                <span className="text-sm text-gray-700">
                                  {item.item}
                                </span>
                                <span
                                  className="font-semibold"
                                  style={{ color: "#335975" }}
                                >
                                  {item.jumlah}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Competition Categories */}
                      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h4
                          className="text-lg font-semibold mb-6 flex items-center gap-2"
                          style={{ color: "#335975" }}
                        >
                          <Trophy className="w-5 h-5" />
                          Kategori Lomba Anak
                        </h4>
                        <div className="grid md:grid-cols-2 gap-6">
                          {r.detail.lombaAnak?.map((kategori, idx) => (
                            <div
                              key={idx}
                              className="p-4 rounded-lg"
                              style={{ backgroundColor: "#EEF4F9" }}
                            >
                              <h5
                                className="font-semibold mb-3"
                                style={{ color: "#335975" }}
                              >
                                {kategori.kategori}
                              </h5>
                              <ul className="space-y-2">
                                {kategori.lomba.map((jenis, jIdx) => (
                                  <li
                                    key={jIdx}
                                    className="flex items-center gap-2"
                                  >
                                    <div
                                      className="w-1.5 h-1.5 rounded-full"
                                      style={{ backgroundColor: "#335975" }}
                                    ></div>
                                    <span className="text-sm text-gray-700">
                                      {jenis}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Committee */}
                      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h4
                          className="text-lg font-semibold mb-6 flex items-center gap-2"
                          style={{ color: "#335975" }}
                        >
                          <Users className="w-5 h-5" />
                          Susunan Panitia
                        </h4>
                        <div className="grid md:grid-cols-3 gap-4">
                          {r.detail.panitia
                            ?.slice(0, 12)
                            .map((anggota, idx) => (
                              <div
                                key={idx}
                                className="flex justify-between items-center p-3 rounded-lg"
                                style={{ backgroundColor: "#EEF4F9" }}
                              >
                                <span
                                  className="text-sm font-medium"
                                  style={{ color: "#335975" }}
                                >
                                  {anggota.jabatan}
                                </span>
                                <span className="text-sm text-gray-700">
                                  {anggota.nama}
                                </span>
                              </div>
                            ))}
                        </div>
                      </div>

                      {/* Next Meeting */}
                      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-100">
                        <h4
                          className="text-lg font-semibold mb-4 flex items-center gap-2"
                          style={{ color: "#335975" }}
                        >
                          <Calendar className="w-5 h-5" />
                          Rapat Selanjutnya
                        </h4>
                        <div className="flex flex-wrap gap-6">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-gray-500" />
                            <span className="text-sm">
                              Lokasi: {r.detail.rapatSelanjutnya?.lokasi}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <User className="w-4 h-4 text-gray-500" />
                            <span className="text-sm">
                              MC: {r.detail.rapatSelanjutnya?.mc}
                            </span>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer CTA */}
        <div className="text-center mt-12 p-8 bg-white rounded-2xl shadow-lg">
          <h3 className="text-2xl font-bold mb-4" style={{ color: "#335975" }}>
            Tetap Terhubung dengan IMMIG
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Jangan lewatkan informasi penting dari setiap pertemuan.
            Bergabunglah dengan grup chat dan ikuti semua kegiatan organisasi.
          </p>
          <button
            className="px-8 py-3 rounded-lg text-white font-semibold hover:opacity-90 transition-opacity"
            style={{ backgroundColor: "#335975" }}
          >
            Gabung Grup Chat
          </button>
        </div>
      </div>
    </div>
  );
}
