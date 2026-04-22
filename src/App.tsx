import { motion, useScroll, useSpring } from "motion/react";
import { Check, Facebook, Instagram, Mail, MapPin, MessageCircle, Phone, Clock, Star, Menu, X, Flower, Droplets, Sparkles, Wind } from "lucide-react";
import { useState } from "react";

const FB_LINK = "https://www.facebook.com/barbara.berenyi.568";

const NAV_LINKS = [
  { name: "Kezdőlap", href: "#" },
  { name: "Szolgáltatások", href: "#szolgaltatasok" },
  { name: "Árak", href: "#arak" },
  { name: "Rólam", href: "#rolam" },
  { name: "Kapcsolat", href: "#kapcsolat" },
];

const SERVICES = [
  { title: "Gyógymasszázs képesítéssel", description: "Szakértő kezek a mozgásszervi panaszok enyhítésére.", icon: <Droplets className="w-6 h-6" /> },
  { title: "Relaxáló, lazító masszázs", description: "Stresszoldás és teljes kikapcsolódás a mindennapokból.", icon: <Wind className="w-6 h-6" /> },
  { title: "Testre szabott kezelések", description: "Minden vendég egyedi igényeihez igazított masszázsterápia.", icon: <Sparkles className="w-6 h-6" /> },
  { title: "Nyugodt környezet", description: "Barátságos, békés légkör a maximális ellazulásért.", icon: <Flower className="w-6 h-6" /> },
  { title: "Kedvező árak", description: "Kiváló ár-érték arányú szolgáltatások mindenki számára.", icon: <Star className="w-6 h-6" /> },
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative min-h-screen font-sans selection:bg-brand-accent/30 text-white overflow-x-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 z-[-1] overflow-hidden">
        <div className="gradient-sphere top-[-10%] left-[-10%] opacity-40 scale-150" style={{ animationDuration: '25s' }} />
        <div className="gradient-sphere top-[20%] right-[-15%] opacity-30" style={{ animationDuration: '30s', animationDelay: '-5s' }} />
        <div className="gradient-sphere bottom-[-10%] left-[20%] opacity-20 scale-125" style={{ animationDuration: '22s', animationDelay: '-10s' }} />
        <div className="gradient-sphere top-[50%] left-[40%] opacity-10 w-[500px] h-[500px]" style={{ animationDuration: '40s' }} />
        
        <div className="blur-wave" />
        <div className="blur-wave" style={{ animationDelay: '-7s', opacity: 0.1 }} />
      </div>

      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-brand-accent origin-left z-50 shadow-[0_0_10px_rgba(212,165,177,0.5)]"
        style={{ scaleX }}
      />

      {/* Navbar */}
      <nav className="sticky top-0 z-40 bg-brand-bg/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-24 items-center">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-brand-accent flex items-center justify-center font-bold text-black text-xs rounded-full shadow-[0_0_15px_rgba(212,165,177,0.3)]">BB</div>
              <span className="font-serif text-xl font-light tracking-[0.2em] uppercase">
                Masszázs <span className="text-brand-accent italic normal-case tracking-normal">Aarburgban</span>
              </span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-10">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-[10px] font-bold text-white/50 hover:text-brand-accent transition-colors uppercase tracking-[0.2em]"
                >
                  {link.name}
                </a>
              ))}
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={FB_LINK}
                target="_blank"
                rel="noreferrer"
                className="bg-white text-black px-8 py-3 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-brand-accent transition-colors"
              >
                Időpontfoglalás
              </motion.a>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-white/70 p-2"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu content */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-brand-bg border-b border-white/10 absolute w-full px-4 pt-4 pb-10 flex flex-col gap-6 shadow-2xl z-50 text-center"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs font-bold text-white uppercase tracking-[0.2em] py-3 border-b border-white/5"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a 
              href={FB_LINK} 
              target="_blank" 
              rel="noreferrer"
              className="bg-brand-accent text-black px-6 py-4 rounded-sm text-xs font-bold uppercase tracking-[0.2em]"
            >
              Időpontfoglalás
            </a>
          </motion.div>
        )}
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative pt-24 pb-32 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative z-10"
              >
                <div className="flex items-center gap-3 mb-6">
                  <h2 className="text-brand-accent uppercase tracking-[0.4em] text-[11px] font-semibold">Barbara Berényi</h2>
                  <div className="h-px w-12 bg-brand-accent/30" />
                  <Droplets className="w-3 h-3 text-brand-accent/50" />
                </div>
                <h1 className="text-[40px] sm:text-[56px] md:text-[72px] lg:text-[96px] leading-[1.1] lg:leading-[0.9] font-light tracking-tight mb-10">
                  Professzionális <br />
                  <span className="serif text-brand-accent italic">Masszázsterápia</span>
                </h1>
                <p className="text-brand-muted max-w-md text-sm leading-relaxed mb-12">
                  Képzett gyógymasszőrként Aarburgban kínálok színvonalas szolgáltatásokat. 
                  Célom a fizikai fájdalom enyhítése és a mentális egyensúly megteremtése egy nyugodt, biztonságos környezetben.
                </p>
                <div className="flex flex-col sm:flex-row gap-6">
                  <a 
                    href={FB_LINK}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-white text-black px-10 py-5 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-brand-accent transition-colors text-center"
                  >
                    Időpontfoglalás (Facebook)
                  </a>
                  <a 
                    href={FB_LINK}
                    target="_blank"
                    rel="noreferrer"
                    className="border border-white/20 px-10 py-5 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-white/5 transition-colors flex items-center justify-center gap-2 text-center"
                  >
                    <MessageCircle size={14} />
                    Kapcsolatfelvétel
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2 }}
                className="relative"
              >
                <div className="relative aspect-[4/5] overflow-hidden border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.5)] bg-black">
                  <img
                    src="/barbara.jpg"
                    alt="Berényi Barbara - Gyógymasszázs Aarburg"
                    className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-700 opacity-90"
                    referrerPolicy="no-referrer"
                  />
                  {/* Barbara's mini quote badge */}
                  <div className="absolute bottom-10 left-10 right-10 glass-card p-10 transform -rotate-1">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 rounded-full border border-brand-accent/30 overflow-hidden">
                        <img 
                          src="/barbara.jpg" 
                          alt="Barbara" 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <span className="text-[10px] tracking-widest text-brand-accent font-bold uppercase">Barbara Berényi</span>
                    </div>
                    <p className="font-serif text-lg italic text-white/80 leading-relaxed font-light">"Hiszek a testi és lelki harmónia erejében. Itt minden rólad szól."</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="szolgaltatasok" className="py-32 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-6">
              <div className="flex items-start gap-4">
                <Flower className="w-10 h-10 text-brand-accent/40" />
                <div>
                  <h2 className="text-brand-accent uppercase tracking-[0.4em] text-[11px] font-semibold mb-4">Változatos Kezelések</h2>
                  <h3 className="font-light text-5xl tracking-tight">Válaszd ki a <span className="serif">Megfelelőt.</span></h3>
                </div>
              </div>
              <p className="text-brand-muted max-w-xs text-xs leading-relaxed uppercase tracking-widest font-medium">
                Személyre szabott technikák a tartós javulásért és a teljes ellazulásért.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 border border-white/5">
              {SERVICES.map((service, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-12 hover:bg-white/[0.02] transition-all bg-brand-bg group cursor-default"
                >
                  <div className="flex justify-between items-start mb-8">
                    <span className="text-brand-accent/40 text-3xl font-light tracking-tighter group-hover:text-brand-accent transition-colors">0{idx + 1}</span>
                    <div className="text-brand-accent/20 group-hover:text-brand-accent/60 transition-colors">
                      {service.icon}
                    </div>
                  </div>
                  <h3 className="text-sm uppercase tracking-[0.2em] font-semibold mt-2 mb-4 group-hover:text-brand-accent transition-colors">{service.title}</h3>
                  <p className="text-brand-muted text-[11px] leading-relaxed tracking-wider">{service.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section / Barbara Profile */}
        <section id="rolam" className="py-32 border-y border-white/5 relative overflow-hidden bg-[#1D1214]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="relative"
              >
                 <div className="aspect-[4/5] border border-white/5 overflow-hidden filter grayscale-[0.3] hover:grayscale-0 transition-all duration-1000">
                    <img 
                      src="/barbara.jpg" 
                      alt="Berényi Barbara" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                 </div>
                 <div className="absolute -bottom-10 -right-10 w-64 h-64 border border-brand-accent/20 rounded-full flex items-center justify-center p-8 backdrop-blur-3xl bg-brand-accent/5">
                    <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-center leading-loose">
                      Barbara Berényi <br />
                      <span className="serif italic normal-case tracking-normal text-brand-accent text-sm">Okleveles Gyógymasszőr</span>
                    </p>
                 </div>
              </motion.div>

              <div className="text-left">
                <span className="text-brand-accent uppercase tracking-[0.4em] text-[10px] font-semibold mb-8 block">Rólam</span>
                <h2 className="font-light text-5xl md:text-6xl tracking-tight mb-12">Barbara <br/><span className="serif text-brand-accent">Berényi</span></h2>
                <div className="space-y-6 text-brand-muted text-sm leading-relaxed tracking-wide mb-12">
                   <p>Képzett gyógymasszőrként az a célom, hogy segítsek vendégeimnek megszabadulni a mindennapi stressz és fizikai megterhelés okozta fájdalmaktól.</p>
                   <p>Hiszem, hogy a masszázs nem csupán luxus, hanem a testi és lelki egészség fenntartásának egyik kulcsfontosságú eszköze. Aarburgi stúdiómban minden kezelést egyénre szabottan, a te igényeidre és panaszaidra fókuszálva végzek el.</p>
                   <p>Várlak szeretettel egy pihentető, gyógyító élményre!</p>
                </div>
                <div className="grid grid-cols-2 gap-8 mb-12">
                   <div className="flex flex-col gap-2">
                      <span className="text-brand-accent text-xl font-light italic">3+</span>
                      <span className="text-[9px] uppercase tracking-widest text-white/40">Év tapasztalat</span>
                   </div>
                   <div className="flex flex-col gap-2">
                      <span className="text-brand-accent text-xl font-light italic">100%</span>
                      <span className="text-[9px] uppercase tracking-widest text-white/40">Elégedettség</span>
                   </div>
                </div>
                <a 
                  href={FB_LINK}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-white text-black px-12 py-5 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-brand-accent transition-colors inline-block"
                >
                  Írj nekem Facebookon
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Prices Section */}
        <section id="arak" className="py-32 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div>
                <span className="text-brand-accent uppercase tracking-[0.4em] text-[10px] font-semibold mb-8 block">Árazás</span>
                <h2 className="font-light text-4xl sm:text-5xl md:text-6xl tracking-tight mb-12">Személyre Szabott <br/><span className="serif text-brand-accent italic">Árak.</span></h2>
                <div className="space-y-8">
                  <div className="glass-card p-10 border-l-4 border-l-brand-accent">
                    <h4 className="text-sm uppercase tracking-widest font-bold mb-4">Egyedi Megbeszélés Alapján</h4>
                    <p className="text-brand-muted text-[11px] leading-relaxed tracking-wider">
                      Mivel minden kezelés egyedi és a te igényeidre van szabva, az árak az alábbi tényezők függvényében változnak:
                    </p>
                    <ul className="mt-8 space-y-4">
                      {[
                        "A masszázs választott időtartama",
                        "A választott masszázs típusa (pl. gyógymasszázs, relaxáló)",
                        "Egyedi kérések és kiegészítő kezelések"
                      ].map((item, i) => (
                        <li key={i} className="flex items-center gap-3 text-[10px] uppercase tracking-widest text-white/60">
                          <div className="w-1.5 h-1.5 rounded-full bg-brand-accent" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex items-center gap-6 p-6 border border-white/5 bg-white/[0.01]">
                    <Clock className="w-8 h-8 text-brand-accent/40" />
                    <p className="text-[10px] uppercase tracking-[0.2em] leading-relaxed text-brand-muted">
                      Pontos ajánlatért és időpontért keress bizalommal üzenetben!
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4 z-10">
                    <div className="aspect-[4/5] bg-white/5 border border-white/5 overflow-hidden -ml-12 shadow-2xl">
                      <img src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=600" alt="Wellness élmény" className="w-full h-full object-cover opacity-60 grayscale hover:opacity-80 transition-all duration-700" referrerPolicy="no-referrer" />
                    </div>
                  </div>
                  <div className="space-y-4 pt-20">
                    <div className="aspect-square bg-white/5 border border-white/5 overflow-hidden">
                      <img src="https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=600" alt="Illóolajok" className="w-full h-full object-cover opacity-60 grayscale hover:opacity-80 transition-all duration-700" referrerPolicy="no-referrer" />
                    </div>
                    <div className="aspect-square bg-white/5 border border-white/5 overflow-hidden">
                      <img src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=600" alt="Relaxáció" className="w-full h-full object-cover opacity-60 grayscale hover:opacity-80 transition-all duration-700" referrerPolicy="no-referrer" />
                    </div>
                  </div>
                </div>
                {/* Decorative floating badge */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 glass-card py-8 px-12 text-center animate-pulse border-brand-accent/20 z-20">
                  <span className="text-[9px] uppercase tracking-[0.4em] text-brand-accent font-bold block mb-2">Kérj ajánlatot</span>
                  <p className="serif italic text-xl">Személyre szabva</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery / Mood Section */}
        <section className="py-32 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=600",
                "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=600",
                "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=600"
              ].map((img, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.2 }}
                  className="overflow-hidden border border-white/5 h-[450px] relative group"
                >
                  <img src={img} alt="Relax" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 scale-100 group-hover:scale-110" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-brand-bg/20 group-hover:bg-transparent transition-all pointer-events-none" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA section / Footer Card */}
        <section id="kapcsolat" className="py-32 px-4">
          <div className="max-w-6xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card rounded-sm p-12 md:p-24 overflow-hidden text-center relative border-brand-accent/10"
            >
              <div className="relative z-10">
                <Flower className="w-12 h-12 text-brand-accent/20 mx-auto mb-10" />
                <span className="text-brand-accent uppercase tracking-[0.4em] text-[10px] font-semibold mb-8 block">Foglalj időpontot Barbara-nál</span>
                <h2 className="font-light text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight leading-tight mb-16 underline decoration-brand-accent/20 underline-offset-[12px] md:underline-offset-[16px] break-words">Várom <br/><span className="serif italic">jelentkezésedet.</span></h2>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center mb-24 max-w-4xl mx-auto">
                  <div className="flex flex-col items-center gap-4">
                    <span className="text-brand-accent uppercase tracking-[0.2em] text-[9px] font-bold">Helyszín</span>
                    <p className="text-xs font-medium tracking-[0.1em] opacity-60">Aarburg & környéke (Svájc)</p>
                  </div>
                  <div className="flex flex-col items-center gap-4">
                    <span className="text-brand-accent uppercase tracking-[0.2em] text-[9px] font-bold">Időtartam</span>
                    <p className="text-xs font-medium tracking-[0.1em] opacity-60">Személyre szabott időkeret</p>
                  </div>
                  <div className="flex flex-col items-center gap-4">
                    <span className="text-brand-accent uppercase tracking-[0.2em] text-[9px] font-bold">Kapcsolat</span>
                    <p className="text-xs font-medium tracking-[0.1em] opacity-60">Barbara Berényi</p>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row justify-center gap-6">
                  <a 
                    href={FB_LINK}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-white text-black px-12 py-5 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-brand-accent transition-colors text-center"
                  >
                    Messenger Üzenet
                  </a>
                  <a 
                    href={FB_LINK}
                    target="_blank"
                    rel="noreferrer"
                    className="border border-white/20 px-12 py-5 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-white/5 transition-colors text-center"
                  >
                    Facebook Profil
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Modern Status Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex flex-col md:flex-row justify-between items-center border-t border-white/5 text-[9px] uppercase tracking-[0.3em] font-medium text-white/30">
        <div className="flex gap-12 mb-8 md:mb-0">
          <span className="hover:text-white transition-colors cursor-default tracking-[0.4em]">Barbara Berényi</span>
          <span className="hover:text-white transition-colors cursor-default">Aarburg // Switzerland</span>
        </div>
        
        <div className="flex items-center gap-12 mb-8 md:mb-0">
           <a href={FB_LINK} target="_blank" rel="noreferrer" className="hover:text-white transition-colors border-b border-brand-accent/30 pb-0.5">Facebook</a>
           <a href={FB_LINK} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Instagram</a>
           <a href="#" className="hover:text-white transition-colors">Impresszum</a>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-1.5 h-1.5 rounded-full bg-[#D4A5B1] shadow-[0_0_8px_rgba(212,165,177,0.6)] animate-pulse"></div>
          <span className="text-white/50 tracking-[0.2em]">Hivatás: Gyógyítás</span>
        </div>
      </footer>
    </div>
  );
}

