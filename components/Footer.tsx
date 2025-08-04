import {
  Facebook,
  Instagram,
  Youtube,
  Mail,
  MapPin,
  Phone,
  Clock,
  Heart,
} from "lucide-react";

export default function Footer() {
  const socialLinks = [
    {
      name: "Instagram",
      icon: Instagram,
      href: "#",
      color: "hover:text-pink-400",
      bgColor: "hover:bg-pink-400/10",
    },
    {
      name: "Facebook",
      icon: Facebook,
      href: "#",
      color: "hover:text-blue-400",
      bgColor: "hover:bg-blue-400/10",
    },
    {
      name: "YouTube",
      icon: Youtube,
      href: "#",
      color: "hover:text-red-400",
      bgColor: "hover:bg-red-400/10",
    },
    {
      name: "Email",
      icon: Mail,
      href: "mailto:contact@immig.org",
      color: "hover:text-green-400",
      bgColor: "hover:bg-green-400/10",
    },
  ];

  const quickLinks = [
    { name: "Tentang Kami", href: "#" },
    { name: "Program Kegiatan", href: "#" },
    { name: "Berita & Artikel", href: "#" },
    { name: "Galeri Foto", href: "#" },
    { name: "Kontak", href: "#" },
  ];

  const programs = [
    { name: "Pendidikan & Pelatihan", href: "#" },
    { name: "Kegiatan Sosial", href: "#" },
    { name: "Pengembangan Diri", href: "#" },
    { name: "Kewirausahaan", href: "#" },
    { name: "Lingkungan Hidup", href: "#" },
  ];

  return (
    <footer className="relative bg-gradient-to-br from-[#335975] via-[#2c4d66] to-[#1e3a4a] text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>
      </div>

      {/* Main Footer Content */}
      <div className="relative max-w-7xl mx-auto px-4 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Organization Info */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                IMMIG
              </h3>
              <p className="text-gray-300 leading-relaxed text-sm">
                Organisasi Pemuda yang bergerak dalam bidang sosial, pendidikan,
                dan pengembangan masyarakat untuk menciptakan generasi muda yang
                berprestasi dan berkarakter.
              </p>
            </div>

            {/* Social Media */}
            <div className="space-y-4">
              <h4 className="font-semibold text-lg mb-3">Ikuti Kami</h4>
              <div className="flex space-x-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className={`p-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 transition-all duration-300 transform hover:scale-110 ${social.color} ${social.bgColor}`}
                    aria-label={social.name}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-6 text-blue-200">
              Tautan Cepat
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-white hover:translate-x-1 transition-all duration-300 text-sm flex items-center group"
                  >
                    <span className="w-2 h-2 bg-blue-400 rounded-full mr-3 group-hover:bg-white transition-colors duration-300"></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-semibold text-lg mb-6 text-blue-200">
              Program Kami
            </h4>
            <ul className="space-y-3">
              {programs.map((program) => (
                <li key={program.name}>
                  <a
                    href={program.href}
                    className="text-gray-300 hover:text-white hover:translate-x-1 transition-all duration-300 text-sm flex items-center group"
                  >
                    <span className="w-2 h-2 bg-green-400 rounded-full mr-3 group-hover:bg-white transition-colors duration-300"></span>
                    {program.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-6 text-blue-200">
              Hubungi Kami
            </h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="p-2 bg-white/10 rounded-lg">
                  <MapPin className="w-4 h-4 text-blue-300" />
                </div>
                <div>
                  <p className="text-sm text-gray-300">
                    Gaten, Sriharjo
                    <br />
                    Imogiri, Bantul, Yogyakarta
                    <br />
                    Indonesia
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="p-2 bg-white/10 rounded-lg">
                  <Phone className="w-4 h-4 text-green-300" />
                </div>
                <p className="text-sm text-gray-300">+62 812-3456-7890</p>
              </div>

              <div className="flex items-center space-x-3">
                <div className="p-2 bg-white/10 rounded-lg">
                  <Mail className="w-4 h-4 text-red-300" />
                </div>
                <p className="text-sm text-gray-300">contact@immig.org</p>
              </div>

              <div className="flex items-start space-x-3">
                <div className="p-2 bg-white/10 rounded-lg">
                  <Clock className="w-4 h-4 text-purple-300" />
                </div>
                <div>
                  <p className="text-sm text-gray-300">IMMIG GATEN</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Subscription */}
        <div className="bg-gradient-to-r from-white/5 to-blue-500/10 rounded-2xl p-6 mb-8 border border-white/10 backdrop-blur-sm">
          <div className="text-center max-w-2xl mx-auto">
            <h4 className="text-xl font-semibold mb-3">
              Berlangganan Newsletter
            </h4>
            <p className="text-gray-300 mb-6 text-sm">
              Dapatkan informasi terbaru tentang kegiatan dan program IMMIG
              langsung di email Anda
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Masukkan email Anda"
                className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent backdrop-blur-sm"
              />
              <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2 text-sm text-gray-300">
              <span>&copy; 2025 Karang Taruna IMMIG. All rights reserved.</span>
            </div>

            {/* Footer Links */}
            <div className="flex items-center space-x-6 text-sm">
              <a
                href="#"
                className="text-gray-300 hover:text-white transition-colors duration-300"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-white transition-colors duration-300"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-white transition-colors duration-300"
              >
                Sitemap
              </a>
            </div>

            {/* Made with Love */}
            <div className="flex items-center space-x-2 text-sm text-gray-300">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-red-400 animate-pulse" />
              <span>by IMMIG Team</span>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-400/10 to-transparent rounded-full -translate-y-32 translate-x-32"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-green-400/10 to-transparent rounded-full translate-y-24 -translate-x-24"></div>
    </footer>
  );
}
