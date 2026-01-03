
import React, { useState, useEffect } from 'react';
import { SHOP_INFO, PRODUCTS, REVIEWS } from './constants';
import { FlowerCategory } from './types';

// Icons as inline SVGs
const Icons = {
  Phone: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  ),
  Map: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  Clock: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  Star: ({ filled }: { filled: boolean }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`w-4 h-4 ${filled ? 'text-yellow-400 fill-current' : 'text-stone-300'}`} viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  )
};

const App: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Hepsi');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const categories = ['Hepsi', ...Object.values(FlowerCategory)];
  const filteredProducts = selectedCategory === 'Hepsi'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-glass shadow-md py-3' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-serif font-bold text-emerald-800 tracking-tight">Nilüfer Çiçekçilik</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-semibold uppercase tracking-widest text-emerald-900">
            <a href="#home" className="hover:text-emerald-600 transition">Ana Sayfa</a>
            <a href="#flowers" className="hover:text-emerald-600 transition">Çiçeklerimiz</a>
            <a href="#about" className="hover:text-emerald-600 transition">Hakkımızda</a>
            <a href="#contact" className="hover:text-emerald-600 transition">İletişim</a>
          </div>
          <a
            href={`tel:+902242244327`}
            className="bg-emerald-700 text-white px-5 py-2 rounded-full text-sm font-bold flex items-center gap-2 hover:bg-emerald-800 transition shadow-lg"
          >
            <Icons.Phone />
            <span className="hidden sm:inline">Hemen Ara</span>
          </a>
        </div>
      </nav>

      {/* Hero Section - Tamamen Çiçek Temalı Yeni Görsel */}
      <section id="home" className="relative h-[95vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&q=80&w=2000"
            alt="Nilüfer Çiçekçilik Ana Ekran"
            className="w-full h-full object-cover brightness-[0.7] scale-100"
          />
        </div>
        <div className="relative container mx-auto px-4 text-center text-white">
          <div className="inline-block bg-white/20 backdrop-blur-md px-6 py-2 rounded-full mb-6 border border-white/30">
            <span className="text-sm font-semibold tracking-[0.2em] uppercase text-white">Bursa Osmangazi</span>
          </div>
          <h1 className="text-6xl md:text-9xl font-bold mb-6 drop-shadow-2xl leading-tight">
            Doğanın <br /> <span className="text-emerald-300 italic">Zarafeti</span>
          </h1>
          <p className="text-lg md:text-2xl mb-10 max-w-2xl mx-auto text-stone-100 font-medium drop-shadow-md">
            Nilüfer Çiçekçilik ile duygularınızı en taze çiçeklerle ifade edin.
            Bursa'nın her köşesine mutluluk taşıyoruz.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#flowers" className="bg-white text-emerald-900 px-10 py-5 rounded-full font-bold hover:bg-emerald-50 transition shadow-2xl text-lg">
              Çiçeklerimizi Görün
            </a>
            <a href="tel:+902242244327" className="bg-emerald-700/90 backdrop-blur-sm text-white px-10 py-5 rounded-full font-bold hover:bg-emerald-800 transition shadow-2xl text-lg border border-emerald-500/50">
              Telefonla Sipariş
            </a>
          </div>
        </div>
      </section>

      {/* Info Bar */}
      <div className="bg-stone-900 text-white py-8">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-center justify-center md:justify-start gap-4">
            <div className="bg-emerald-800 p-3 rounded-2xl"><Icons.Map /></div>
            <div>
              <p className="text-xs uppercase tracking-widest text-emerald-400 font-bold">Mağaza Konumu</p>
              <p className="text-sm font-medium opacity-90">{SHOP_INFO.address}</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-4">
            <div className="bg-emerald-800 p-3 rounded-2xl"><Icons.Clock /></div>
            <div>
              <p className="text-xs uppercase tracking-widest text-emerald-400 font-bold">Çalışma Saatlerimiz</p>
              <p className="text-sm font-medium opacity-90">Bugün: 08:00 - {SHOP_INFO.closingTime}</p>
            </div>
          </div>
          <div className="flex items-center justify-center md:justify-end gap-4">
            <div className="bg-emerald-800 p-3 rounded-2xl text-yellow-400 font-bold flex items-center gap-1">
              <Icons.Star filled={true} /> {SHOP_INFO.googleRating}
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-emerald-400 font-bold">Müşteri Memnuniyeti</p>
              <p className="text-sm font-medium opacity-90">Google Puanı</p>
            </div>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <section id="flowers" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-emerald-600 font-bold text-sm uppercase tracking-widest mb-4 block">Koleksiyon</span>
            <h2 className="text-5xl font-bold text-stone-900 mb-6">Özel Tasarım Çiçeklerimiz</h2>
            <p className="text-stone-500 text-lg">En taze çiçeklerle hazırlanan, her biri sanat eseri niteliğindeki aranjmanlarımızı keşfedin.</p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-8 py-3 rounded-full text-sm font-bold transition-all duration-300 ${selectedCategory === cat
                    ? 'bg-emerald-700 text-white shadow-xl'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {filteredProducts.map((product) => (
              <div key={product.id} className="group bg-white rounded-[3rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-stone-100 flex flex-col h-full">
                <div className="relative h-96 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute top-6 left-6">
                    <span className="bg-white/90 backdrop-blur-md px-4 py-1 rounded-full text-emerald-800 text-xs font-bold uppercase tracking-widest">
                      {product.category}
                    </span>
                  </div>
                </div>
                <div className="p-10 flex flex-col flex-grow text-center">
                  <h3 className="text-2xl font-bold text-stone-900 mb-4 group-hover:text-emerald-700 transition">{product.name}</h3>
                  <p className="text-stone-500 text-sm leading-relaxed mb-8 flex-grow">{product.description}</p>
                  <a
                    href="tel:+902242244327"
                    className="w-full py-5 bg-emerald-700 text-white rounded-2xl font-bold hover:bg-emerald-800 transition-colors duration-300 shadow-lg block"
                  >
                    Bilgi Al & Sipariş
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section - Temiz ve Çiçek Odaklı */}
      <section id="about" className="py-24 bg-stone-50 overflow-hidden">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <span className="text-emerald-600 font-bold uppercase tracking-[0.3em] mb-4 block">Hikayemiz</span>
          <h2 className="text-5xl font-bold text-stone-900 mb-8">Çiçeklerle Mutluluk Dağıtıyoruz</h2>
          <p className="text-stone-600 text-xl leading-relaxed mb-12 font-light">
            Nilüfer Çiçekçilik olarak Bursa Osmangazi'deki dükkanımızda, her sabah en taze çiçekleri özenle seçiyoruz.
            Bizim için her bir yaprak, sizin en güzel anılarınızın bir parçasıdır. Yılların tecrübesiyle, klasik tasarımlardan
            modern aranjmanlara kadar geniş bir yelpazede hizmet veriyoruz.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-stone-100">
              <p className="text-4xl font-bold text-emerald-800 mb-2">15+</p>
              <p className="text-stone-500 text-sm font-bold uppercase tracking-widest">Yıllık Tecrübe</p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-stone-100">
              <p className="text-4xl font-bold text-emerald-800 mb-2">10k+</p>
              <p className="text-stone-500 text-sm font-bold uppercase tracking-widest">Mutlu Müşteri</p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-stone-100">
              <p className="text-4xl font-bold text-emerald-800 mb-2">A++</p>
              <p className="text-stone-500 text-sm font-bold uppercase tracking-widest">Tazelik Garantisi</p>
            </div>
          </div>
          <img
            src="https://images.unsplash.com/photo-1591886960571-74d43a9d4166?auto=format&fit=crop&q=80&w=1200"
            alt="Nilüfer Çiçekçilik Mağaza İçi"
            className="w-full h-[500px] object-cover rounded-[4rem] shadow-2xl"
          />
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-5xl font-bold mb-6">Müşteri Deneyimleri</h2>
            <p className="text-stone-500 text-lg">Bursa'da Nilüfer Çiçekçilik'ten hizmet alan müşterilerimizin geri bildirimleri.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {REVIEWS.map((review) => (
              <div key={review.id} className="bg-stone-50 p-12 rounded-[3rem] border border-stone-100 hover:shadow-xl transition-all duration-500">
                <div className="flex mb-6">
                  {[1, 2, 3, 4, 5].map(i => <Icons.Star key={i} filled={i <= review.rating} />)}
                </div>
                <p className="text-stone-700 text-xl italic mb-10 leading-relaxed">"{review.comment}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center font-bold">
                    {review.user.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-stone-900">{review.user}</p>
                    <p className="text-stone-400 text-xs">{review.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-stone-900 text-white overflow-hidden relative">
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div>
              <h2 className="text-6xl font-bold mb-10">Bize <span className="text-emerald-400">Ulaşın</span></h2>
              <p className="text-stone-400 text-xl mb-16 leading-relaxed">
                Her türlü soru, özel sipariş ve detaylı bilgi için iletişim formunu doldurabilir veya doğrudan arayabilirsiniz.
              </p>
              <div className="space-y-12">
                <div className="flex gap-8">
                  <div className="bg-emerald-500/10 p-5 rounded-[2rem] h-fit text-emerald-400"><Icons.Map /></div>
                  <div>
                    <p className="text-emerald-400 font-bold text-sm uppercase tracking-widest mb-2">Mağaza Adresimiz</p>
                    <p className="text-2xl font-light text-stone-200 leading-tight">{SHOP_INFO.address}</p>
                  </div>
                </div>
                <div className="flex gap-8">
                  <div className="bg-emerald-500/10 p-5 rounded-[2rem] h-fit text-emerald-400"><Icons.Phone /></div>
                  <div>
                    <p className="text-emerald-400 font-bold text-sm uppercase tracking-widest mb-2">Sipariş Hattı</p>
                    <p className="text-3xl font-light text-stone-200">{SHOP_INFO.phone}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white/5 backdrop-blur-3xl border border-white/10 p-12 rounded-[4rem]">
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <input type="text" placeholder="Adınız Soyadınız" className="bg-transparent border-b-2 border-white/20 p-4 focus:border-emerald-400 outline-none transition w-full" />
                  <input type="tel" placeholder="Telefon Numaranız" className="bg-transparent border-b-2 border-white/20 p-4 focus:border-emerald-400 outline-none transition w-full" />
                </div>
                <textarea rows={4} placeholder="Sipariş detaylarınız veya sorunuz..." className="bg-transparent border-b-2 border-white/20 p-4 focus:border-emerald-400 outline-none transition w-full resize-none"></textarea>
                <button className="w-full bg-emerald-600 text-white py-6 rounded-3xl font-bold text-xl hover:bg-emerald-500 transition shadow-2xl">
                  Mesaj Gönder
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-950 py-16 border-t border-stone-800/50">
        <div className="container mx-auto px-4 text-center">
          <p className="text-3xl font-serif font-bold text-white mb-8">Nilüfer Çiçekçilik</p>
          <div className="flex flex-wrap justify-center gap-10 mb-12 text-sm font-bold uppercase tracking-widest text-stone-500">
            <a href="#home" className="hover:text-emerald-400 transition">Ana Sayfa</a>
            <a href="#flowers" className="hover:text-emerald-400 transition">Ürünler</a>
            <a href="#about" className="hover:text-emerald-400 transition">Biz Kimiz</a>
            <a href="#contact" className="hover:text-emerald-400 transition">İletişim</a>
          </div>
          <p className="text-xs text-stone-700 tracking-widest">© 2024 NILÜFER ÇIÇEKÇILIK - BURSA OSMANGAZI. TÜM HAKLARI SAKLIDIR.</p>
        </div>
      </footer>

      {/* Floating Call Button */}
      <div className="fixed bottom-10 right-10 z-50">
        <a
          href="tel:+902242244327"
          className="bg-emerald-600 text-white w-20 h-20 rounded-full flex items-center justify-center shadow-2xl border-4 border-stone-900 active:scale-90 transition transform hover:scale-110"
        >
          <Icons.Phone />
        </a>
      </div>
    </div>
  );
};

export default App;
