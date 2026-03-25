import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Maximize, 
  Waves, 
  Trees, 
  Building2, 
  TrendingUp, 
  ChevronRight, 
  Menu, 
  X,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { cn } from './lib/utils';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('submitting');
    
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name'),
      phone: formData.get('phone'),
      email: formData.get('email'),
      timestamp: new Date().toISOString()
    };

    try {
      // Use the environment variable for the script URL, fallback to the one provided by user
      const scriptUrl = import.meta.env.VITE_GOOGLE_APPS_SCRIPT_URL || "https://script.google.com/macros/s/AKfycbxAIywr9nxwuDwSqt1Fv49KprIzstsP1JLKlFI7OPEdjJ4HEhtX1_5JrZg4w6xWL5av/exec";
      
      const response = await fetch(scriptUrl, {
        method: 'POST',
        mode: 'no-cors', // GAS requires no-cors for simple POST or handles CORS specifically
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      // Since mode is 'no-cors', we won't get a readable response, but we assume success if no error
      setFormStatus('success');
    } catch (error) {
      console.error('Error submitting form:', error);
      setFormStatus('idle');
      alert('Có lỗi xảy ra khi gửi thông tin. Vui lòng thử lại sau.');
    }
  };

  const navLinks = [
    { name: 'Tổng quan', href: '#overview' },
    { name: 'Vị trí', href: '#location' },
    { name: 'Tiện ích', href: '#amenities' },
    { name: 'Mặt bằng', href: '#layout' },
    { name: 'Liên hệ', href: '#contact' },
  ];

  return (
    <div className="min-h-screen bg-white selection:bg-gold-200 selection:text-gold-900">
      {/* Navigation */}
      <nav className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-4",
        isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-3" : "bg-transparent"
      )}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img 
              src="https://vinhomecangio-hcm.com/wp-content/uploads/2025/04/logo-vinhomes-can-gio.png" 
              alt="Vinhomes Cần Giờ Logo" 
              className={cn(
                "h-12 w-auto object-contain transition-all duration-500",
                !isScrolled && "brightness-0 invert"
              )}
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className={cn(
                  "text-sm font-medium uppercase tracking-widest hover:text-gold-500 transition-colors",
                  isScrolled ? "text-slate-600" : "text-white/80"
                )}
              >
                {link.name}
              </a>
            ))}
            <a 
              href="tel:0356158899"
              className="px-6 py-2.5 gold-gradient text-white text-sm font-bold rounded-full hover:shadow-lg hover:shadow-gold-500/20 transition-all flex items-center gap-2"
            >
              <Phone size={16} />
              0356 158 899
            </a>
          </div>

          {/* Mobile Toggle */}
          <button 
            className={cn("md:hidden", isScrolled ? "text-slate-900" : "text-white")}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-2xl font-serif text-slate-900 border-b border-slate-100 pb-4"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="tel:0356158899"
                className="mt-4 w-full py-4 gold-gradient text-white text-center font-bold rounded-xl flex items-center justify-center gap-3"
              >
                <Phone size={20} />
                0356 158 899
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/cangio-hero/1920/1080" 
            alt="Vinhomes Cần Giờ Hero" 
            className="w-full h-full object-cover scale-105 animate-slow-zoom"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/60" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 bg-gold-500/20 backdrop-blur-md border border-gold-500/30 text-gold-300 text-xs font-bold tracking-[0.3em] uppercase mb-6 rounded-full">
              Tuyệt tác nghỉ dưỡng lấn biển
            </span>
            <h1 className="text-5xl md:text-8xl font-serif text-white leading-tight mb-8">
              Vinhomes <span className="italic text-gold-400">Long Beach</span> Cần Giờ
            </h1>
            <p className="text-lg md:text-xl text-white/80 font-light max-w-2xl mx-auto mb-10 leading-relaxed">
              Biểu tượng thượng lưu mới tại cửa ngõ phía Nam Sài Gòn. Nơi giao thoa giữa thiên nhiên rừng ngập mặn và biển xanh vô tận.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="#contact" className="w-full sm:w-auto px-10 py-4 gold-gradient text-white font-bold rounded-full hover:scale-105 transition-transform flex items-center justify-center gap-2">
                Nhận Bảng Giá <ChevronRight size={18} />
              </a>
              <a href="#overview" className="w-full sm:w-auto px-10 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold rounded-full hover:bg-white/20 transition-all">
                Khám Phá Dự Án
              </a>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 animate-bounce">
          <span className="text-[10px] uppercase tracking-[0.2em]">Cuộn xuống</span>
          <div className="w-px h-12 bg-gradient-to-b from-white/50 to-transparent" />
        </div>
      </section>

      {/* Overview Stats */}
      <section id="overview" className="py-24 px-6 bg-gold-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { icon: <Maximize className="text-gold-600" />, label: 'Quy mô', value: '2.870 ha' },
              { icon: <Building2 className="text-gold-600" />, label: 'Vốn đầu tư', value: '10 tỷ USD' },
              { icon: <Waves className="text-gold-600" />, label: 'Đường bờ biển', value: '13 km' },
              { icon: <Trees className="text-gold-600" />, label: 'Mật độ xanh', value: '60%' },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-4">
                  {stat.icon}
                </div>
                <div className="text-2xl md:text-3xl font-serif font-bold text-slate-900 mb-1">{stat.value}</div>
                <div className="text-xs uppercase tracking-widest text-slate-500 font-semibold">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-32 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-6xl font-serif text-slate-900 mb-8 leading-tight">
                Vị Thế <span className="text-gold-600 italic">Độc Tôn</span> <br />Giữa Lòng Di Sản
              </h2>
              <div className="space-y-6 text-slate-600 leading-relaxed font-light text-lg">
                <p>
                  Vinhomes Cần Giờ (Vinhomes Long Beach) là siêu dự án lấn biển quy mô bậc nhất Việt Nam, tọa lạc tại xã Long Hòa và thị trấn Cần Thạnh, huyện Cần Giờ, TP.HCM.
                </p>
                <p>
                  Dự án được quy hoạch trở thành khu đô thị du lịch lấn biển hiện đại, thông minh, mang tầm vóc quốc tế, góp phần đưa Cần Giờ trở thành "thành phố nghỉ dưỡng" đẳng cấp nhất khu vực.
                </p>
                <ul className="space-y-4 pt-4">
                  {[
                    'Sở hữu 13km đường bờ biển tự nhiên',
                    'Kế cận Khu dự trữ sinh quyển thế giới Rừng Sác',
                    'Kết nối trực tiếp trung tâm TP.HCM qua Cầu Cần Giờ',
                    'Hệ sinh thái tiện ích All-in-one từ Vingroup'
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="text-gold-500 shrink-0" size={20} />
                      <span className="text-slate-800 font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://picsum.photos/seed/cangio-intro/800/1000" 
                  alt="Vinhomes Cần Giờ Perspective" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-gold-100 rounded-3xl -z-10" />
              <div className="absolute -top-10 -right-10 w-48 h-48 border-2 border-gold-200 rounded-full -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Amenities Grid */}
      <section id="amenities" className="py-32 px-6 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <span className="text-gold-500 text-xs font-bold tracking-[0.3em] uppercase mb-4 block">Đẳng cấp sống thượng lưu</span>
            <h2 className="text-4xl md:text-6xl font-serif mb-6">Tiện Ích <span className="italic text-gold-400">Đặc Quyền</span></h2>
            <p className="text-slate-400 max-w-2xl mx-auto font-light">
              Mọi nhu cầu từ nghỉ dưỡng, giải trí đến chăm sóc sức khỏe đều được đáp ứng hoàn hảo trong không gian sang trọng bậc nhất.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Bến Du Thuyền', desc: 'Nơi neo đậu của những du thuyền hạng sang, khẳng định đẳng cấp chủ nhân.', img: 'https://picsum.photos/seed/marina/600/400' },
              { title: 'Sân Golf 36 Lỗ', desc: 'Thử thách những cú Swing giữa không gian biển xanh và gió lộng.', img: 'https://picsum.photos/seed/golf/600/400' },
              { title: 'VinWonders', desc: 'Công viên giải trí chủ đề quy mô lớn với hàng trăm trò chơi hấp dẫn.', img: 'https://picsum.photos/seed/theme-park/600/400' },
              { title: 'Casino Quốc Tế', desc: 'Điểm đến giải trí sôi động và xa hoa dành cho giới thượng lưu.', img: 'https://picsum.photos/seed/casino/600/400' },
              { title: 'Bệnh Viện Vinmec', desc: 'Hệ thống y tế tiêu chuẩn quốc tế chăm sóc sức khỏe toàn diện.', img: 'https://picsum.photos/seed/hospital/600/400' },
              { title: 'Trường Học Vinschool', desc: 'Môi trường giáo dục tinh hoa cho thế hệ tương lai.', img: 'https://picsum.photos/seed/school/600/400' },
            ].map((item, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="group relative overflow-hidden rounded-2xl bg-slate-800"
              >
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={item.img} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-serif mb-3 text-gold-300">{item.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed font-light">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Investment Potential */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gold-50 rounded-[3rem] p-12 md:p-24 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
              <TrendingUp className="w-full h-full text-gold-500" />
            </div>
            
            <div className="relative z-10 grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-serif text-slate-900 mb-8">
                  Tiềm Năng <span className="text-gold-600 italic">Gia Tăng</span> Giá Trị
                </h2>
                <div className="space-y-8">
                  {[
                    { title: 'Cầu Cần Giờ', desc: 'Dự án cầu nối Nhà Bè - Cần Giờ giúp rút ngắn thời gian di chuyển vào trung tâm chỉ còn 30 phút.' },
                    { title: 'Cảng Trung Chuyển Quốc Tế', desc: 'Siêu cảng Cần Giờ với quy mô 6 tỷ USD sẽ là động lực tăng trưởng kinh tế mạnh mẽ cho khu vực.' },
                    { title: 'Khan Hiếm BĐS Lấn Biển', desc: 'Quỹ đất lấn biển tại TP.HCM vô cùng hạn hẹp, tạo nên giá trị bền vững và tiềm năng tăng giá đột biến.' },
                  ].map((point, i) => (
                    <div key={i} className="flex gap-6">
                      <div className="w-12 h-12 shrink-0 bg-white rounded-full shadow-sm flex items-center justify-center text-gold-600 font-bold">
                        0{i+1}
                      </div>
                      <div>
                        <h4 className="text-xl font-serif font-bold text-slate-900 mb-2">{point.title}</h4>
                        <p className="text-slate-600 font-light leading-relaxed">{point.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white p-8 rounded-3xl shadow-xl border border-gold-100">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-serif text-slate-900 mb-2">Đăng Ký Tư Vấn Ngay</h3>
                  <p className="text-slate-500 text-sm">Nhận trọn bộ tài liệu, mặt bằng và bảng giá mới nhất</p>
                </div>
                
                {formStatus === 'success' ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 size={40} />
                    </div>
                    <h4 className="text-2xl font-serif text-slate-900 mb-2">Gửi Thông Tin Thành Công!</h4>
                    <p className="text-slate-500 mb-8">Chúng tôi sẽ liên hệ với bạn trong thời gian sớm nhất.</p>
                    <button 
                      onClick={() => setFormStatus('idle')}
                      className="text-gold-600 font-bold flex items-center gap-2 mx-auto hover:underline"
                    >
                      Gửi lại form khác <ArrowRight size={16} />
                    </button>
                  </motion.div>
                ) : (
                  <form id="contact" onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Họ và tên</label>
                      <input 
                        required
                        name="name"
                        type="text" 
                        placeholder="Nguyễn Văn A"
                        className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gold-500/20 focus:border-gold-500 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Số điện thoại</label>
                      <input 
                        required
                        name="phone"
                        type="tel" 
                        placeholder="09xx xxx xxx"
                        className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gold-500/20 focus:border-gold-500 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Email</label>
                      <input 
                        required
                        name="email"
                        type="email" 
                        placeholder="email@example.com"
                        className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gold-500/20 focus:border-gold-500 transition-all"
                      />
                    </div>
                    <button 
                      disabled={formStatus === 'submitting'}
                      className="w-full py-4 gold-gradient text-white font-bold rounded-xl shadow-lg shadow-gold-500/20 hover:shadow-gold-500/40 transition-all disabled:opacity-50 flex items-center justify-center gap-3"
                    >
                      {formStatus === 'submitting' ? 'Đang gửi...' : 'Đăng Ký Nhận Tư Vấn'}
                      <ArrowRight size={18} />
                    </button>
                    <p className="text-[10px] text-slate-400 text-center italic">
                      * Thông tin của quý khách sẽ được bảo mật tuyệt đối.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <img 
                  src="https://vinhomecangio-hcm.com/wp-content/uploads/2025/04/logo-vinhomes-can-gio.png" 
                  alt="Vinhomes Cần Giờ Logo" 
                  className="h-16 w-auto object-contain brightness-0 invert"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-slate-400 font-light max-w-md leading-relaxed mb-8">
                Dự án khu đô thị du lịch lấn biển hiện đại bậc nhất Việt Nam. Kiến tạo không gian sống nghỉ dưỡng thượng lưu và tiềm năng đầu tư vô hạn.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center hover:bg-gold-500 hover:border-gold-500 transition-all">
                  <span className="sr-only">Facebook</span>
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path></svg>
                </a>
                <a href="#" className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center hover:bg-gold-500 hover:border-gold-500 transition-all">
                  <span className="sr-only">YouTube</span>
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M23.5 6.2c-.3-1.1-1.1-2-2.2-2.2C19.3 3.5 12 3.5 12 3.5s-7.3 0-9.3.5c-1.1.2-1.9 1.1-2.2 2.2C0 8.2 0 12 0 12s0 3.8.5 5.8c.3 1.1 1.1 2 2.2 2.2 2 1.5 9.3 1.5 9.3 1.5s7.3 0 9.3-.5c1.1-.2 1.9-1.1 2.2-2.2.5-2 .5-5.8.5-5.8s0-3.8-.5-5.8zM9.5 15.5V8.5l6.5 3.5-6.5 3.5z"></path></svg>
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-serif font-bold mb-6 text-gold-500">Liên Kết Nhanh</h4>
              <ul className="space-y-4 text-slate-400 font-light">
                <li><a href="#overview" className="hover:text-white transition-colors">Tổng quan dự án</a></li>
                <li><a href="#location" className="hover:text-white transition-colors">Vị trí & Kết nối</a></li>
                <li><a href="#amenities" className="hover:text-white transition-colors">Hệ thống tiện ích</a></li>
                <li><a href="#layout" className="hover:text-white transition-colors">Mặt bằng chi tiết</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Chính sách bán hàng</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-serif font-bold mb-6 text-gold-500">Thông Tin Liên Hệ</h4>
              <ul className="space-y-4 text-slate-400 font-light">
                <li className="flex gap-3">
                  <MapPin size={18} className="text-gold-500 shrink-0" />
                  <span>Long Hòa, Cần Giờ, TP. Hồ Chí Minh</span>
                </li>
                <li className="flex gap-3">
                  <Phone size={18} className="text-gold-500 shrink-0" />
                  <a href="tel:0356158899" className="hover:text-white transition-colors">0356 158 899</a>
                </li>
                <li className="flex gap-3">
                  <Mail size={18} className="text-gold-500 shrink-0" />
                  <a href="mailto:info@vinhomecangio.vn" className="hover:text-white transition-colors">info@vinhomecangio.vn</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-xs">
            <p>© 2026 Vinhomes Cần Giờ. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Chính sách bảo mật</a>
              <a href="#" className="hover:text-white transition-colors">Điều khoản sử dụng</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
        <a 
          href="https://zalo.me/0356158899" 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
        >
          <span className="font-bold text-xs">Zalo</span>
        </a>
        <a 
          href="tel:0356158899" 
          className="w-14 h-14 gold-gradient text-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform animate-pulse"
        >
          <Phone size={24} />
        </a>
      </div>
    </div>
  );
}
