import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Hammer, 
  Settings, 
  X, 
  Plus, 
  Trash2, 
  Save, 
  MessageCircle, 
  ArrowRight, 
  Menu,
  Phone,
  Mail,
  MapPin,
  Instagram,
  Facebook,
  CheckCircle2
} from 'lucide-react';
import { Product, SiteContent, INITIAL_CONTENT } from './types';

export default function App() {
  const [content, setContent] = useState<SiteContent>(() => {
    const saved = localStorage.getItem('abman_content');
    return saved ? JSON.parse(saved) : INITIAL_CONTENT;
  });
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [adminCode, setAdminCode] = useState('');
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const accentColors = {
    blue: {
      primary: 'bg-blue-600',
      hover: 'hover:bg-blue-700',
      text: 'text-blue-600',
      lightText: 'text-blue-400',
      border: 'border-blue-600',
      shadow: 'shadow-blue-600/40',
      gradient: 'from-blue-500 to-blue-700',
      glow: 'shadow-blue-500/50'
    },
    green: {
      primary: 'bg-green-600',
      hover: 'hover:bg-green-700',
      text: 'text-green-600',
      lightText: 'text-green-400',
      border: 'border-green-600',
      shadow: 'shadow-green-600/40',
      gradient: 'from-green-500 to-green-700',
      glow: 'shadow-green-500/50'
    },
    yellow: {
      primary: 'bg-yellow-400',
      hover: 'hover:bg-yellow-500',
      text: 'text-yellow-400',
      lightText: 'text-yellow-300',
      border: 'border-yellow-400',
      shadow: 'shadow-yellow-400/40',
      gradient: 'from-yellow-300 to-yellow-500',
      glow: 'shadow-yellow-400/50'
    }
  };

  const activeAccent = accentColors[content.accentColor || 'blue'];

  useEffect(() => {
    localStorage.setItem('abman_content', JSON.stringify(content));
  }, [content]);

  const handleAdminAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminCode === '3878') {
      setIsAuthorized(true);
    } else {
      alert('Código incorreto!');
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, callback: (base64: string) => void) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) { // 2MB limit for localStorage
        alert('A imagem é muito grande! Por favor, escolha uma imagem menor que 2MB.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        callback(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const updateProduct = (id: string, field: keyof Product, value: string) => {
    setContent(prev => ({
      ...prev,
      products: prev.products.map(p => p.id === id ? { ...p, [field]: value } : p)
    }));
  };

  const addProduct = () => {
    const newProduct: Product = {
      id: Date.now().toString(),
      name: 'Novo Produto',
      description: 'Descrição do novo produto',
      image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=800',
      whatsappMessage: 'Olá! Gostaria de solicitar orçamento para este produto.'
    };
    setContent(prev => ({ ...prev, products: [...prev.products, newProduct] }));
  };

  const deleteProduct = (id: string) => {
    setContent(prev => ({ ...prev, products: prev.products.filter(p => p.id !== id) }));
  };

  const openWhatsApp = (message: string) => {
    const url = `https://wa.me/${content.whatsappNumber.replace(/\+/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen font-sans text-neutral-900 relative">
      {/* Fixed Background */}
      <div 
        className="fixed inset-0 -z-20 bg-cover bg-center bg-no-repeat bg-fixed"
        style={{ backgroundImage: `url(${content.backgroundImage})` }}
      />
      <div 
        className="fixed inset-0 -z-10 bg-neutral-900 backdrop-blur-[2px]" 
        style={{ opacity: content.overlayOpacity }}
      />

      {/* Navbar */}
      <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-neutral-900/60 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
          <div className="flex items-center gap-3">
            {content.logoUrl ? (
              <img src={content.logoUrl} alt="Logo" className="h-10 w-10 rounded-lg object-cover shadow-md" referrerPolicy="no-referrer" />
            ) : (
              <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${activeAccent.primary} text-white shadow-lg`}>
                <Hammer size={24} />
              </div>
            )}
            <span className="text-xl font-black tracking-tighter text-white md:text-2xl">
              ABMAN <span className={activeAccent.lightText}>SERRALHERIA</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden items-center gap-8 md:flex">
            <a href="#inicio" className={`text-sm font-semibold uppercase tracking-wider text-white/80 transition-colors hover:${activeAccent.lightText}`}>Início</a>
            <a href="#sobre" className={`text-sm font-semibold uppercase tracking-wider text-white/80 transition-colors hover:${activeAccent.lightText}`}>Sobre</a>
            <a href="#produtos" className={`text-sm font-semibold uppercase tracking-wider text-white/80 transition-colors hover:${activeAccent.lightText}`}>Produtos</a>
            <a href="#personalizado" className={`text-sm font-semibold uppercase tracking-wider text-white/80 transition-colors hover:${activeAccent.lightText}`}>Personalizado</a>
            <button 
              onClick={() => setIsAdminOpen(true)}
              className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-white hover:bg-white/20 transition-all"
            >
              <Settings size={16} />
              Admin
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="text-white md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-neutral-900 md:hidden"
          >
            <button className="absolute top-6 right-6 text-white" onClick={() => setIsMobileMenuOpen(false)}>
              <X size={32} />
            </button>
            <div className="flex flex-col gap-8 text-center">
              <a href="#inicio" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-black uppercase text-white">Início</a>
              <a href="#sobre" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-black uppercase text-white">Sobre</a>
              <a href="#produtos" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-black uppercase text-white">Produtos</a>
              <a href="#personalizado" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-black uppercase text-white">Personalizado</a>
              <button 
                onClick={() => { setIsAdminOpen(true); setIsMobileMenuOpen(false); }}
                className="flex items-center justify-center gap-2 text-xl font-bold text-white/50"
              >
                <Settings size={20} />
                Admin
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="inicio" className="relative flex min-h-screen items-center justify-center overflow-hidden pt-20">
        <div className="mx-auto max-w-5xl px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="mb-6 text-6xl font-black leading-[0.9] tracking-tighter text-white sm:text-8xl md:text-9xl">
              {content.heroTitle.split(' ').map((word, i) => (
                <motion.span 
                  key={i}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.2, type: 'spring' }}
                  className={i === 1 ? `${activeAccent.lightText} block` : "block"}
                >
                  {word}
                </motion.span>
              ))}
            </h1>
            <p className="mx-auto mb-10 max-w-2xl text-lg font-medium text-white/80 md:text-xl">
              {content.heroSubtitle}
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => openWhatsApp("Olá! Gostaria de solicitar um orçamento geral na Serralheria ABMAN.")}
              className={`group relative inline-flex items-center gap-3 overflow-hidden rounded-full ${activeAccent.primary} px-10 py-5 text-lg font-black uppercase tracking-widest text-white shadow-2xl ${activeAccent.shadow} transition-all ${activeAccent.hover}`}
            >
              <span className="relative z-10">{content.heroCta}</span>
              <ArrowRight className="relative z-10 transition-transform group-hover:translate-x-1" />
              <div className={`absolute inset-0 -z-10 bg-gradient-to-r ${activeAccent.gradient} opacity-0 transition-opacity group-hover:opacity-100`} />
            </motion.button>
          </motion.div>
        </div>

        {/* Floating Elements for visual flair */}
        <div className="absolute bottom-10 left-10 hidden animate-bounce md:block">
          <div className="h-12 w-12 rounded-full border-2 border-green-500/30" />
        </div>
        <div className="absolute top-40 right-10 hidden animate-pulse md:block">
          <div className="h-20 w-20 rotate-45 border-2 border-yellow-400/20" />
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="bg-white/90 py-24 backdrop-blur-md md:py-32">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="mb-8 text-5xl font-black tracking-tighter md:text-6xl">
                {content.aboutTitle}
              </h2>
              <p className="text-lg leading-relaxed text-neutral-600 md:text-xl">
                {content.aboutStory}
              </p>
              <div className="mt-10 flex gap-6">
                <div className="flex flex-col">
                  <span className={`text-3xl font-black ${activeAccent.text}`}>15+</span>
                  <span className="text-sm font-bold uppercase tracking-widest text-neutral-400">Anos de Experiência</span>
                </div>
                <div className="flex flex-col">
                  <span className={`text-3xl font-black ${activeAccent.text}`}>500+</span>
                  <span className="text-sm font-bold uppercase tracking-widest text-neutral-400">Projetos Entregues</span>
                </div>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-square overflow-hidden rounded-[3rem] shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=1000" 
                alt="Workshop" 
                className="h-full w-full object-cover"
              />
              <div className={`absolute inset-0 ${activeAccent.primary}/10 mix-blend-overlay`} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="produtos" className="bg-neutral-50/95 py-24 backdrop-blur-md md:py-32">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="mb-16 text-center md:mb-24">
            <h2 className="mb-4 text-4xl font-black tracking-tighter md:text-6xl">Nossos Serviços</h2>
            <div className={`mx-auto h-2 w-24 rounded-full ${activeAccent.primary === 'bg-yellow-400' ? 'bg-blue-600' : 'bg-yellow-400'}`} />
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {content.products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-3xl bg-white p-4 shadow-sm transition-all hover:shadow-xl"
              >
                <div className="relative mb-6 aspect-[4/3] overflow-hidden rounded-2xl">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
                <h3 className="mb-2 text-2xl font-black tracking-tight">{product.name}</h3>
                <p className="mb-6 text-neutral-600 line-clamp-2">{product.description}</p>
                <button
                  onClick={() => openWhatsApp(product.whatsappMessage)}
                  className={`flex w-full items-center justify-center gap-2 rounded-xl bg-neutral-900 py-4 font-bold text-white transition-all hover:${activeAccent.primary}`}
                >
                  <MessageCircle size={20} />
                  Encomendar
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Work Section */}
      <section id="personalizado" className="bg-neutral-900/95 py-24 text-white backdrop-blur-md md:py-32">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <h2 className="mb-6 text-5xl font-black tracking-tighter md:text-7xl">
                Trabalho <span className="text-yellow-400">Personalizado?</span>
              </h2>
              <p className="mb-8 text-xl text-neutral-400">
                Se você tem um projeto específico ou uma ideia única em mente, nossa equipe está pronta para dar vida a ela. Descreva seu projeto e entraremos em contato com um orçamento detalhado.
              </p>
              <ul className="space-y-4">
                {['Design Exclusivo', 'Materiais de Alta Qualidade', 'Entrega no Prazo', 'Garantia de Satisfação'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 font-semibold">
                    <CheckCircle2 className={activeAccent.text} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-white/5 p-8 backdrop-blur-sm">
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  const formData = new FormData(e.currentTarget);
                  const desc = formData.get('description');
                  openWhatsApp(`Olá! Gostaria de um orçamento personalizado para: ${desc}`);
                }}
                className="space-y-6"
              >
                <div>
                  <label className="mb-2 block text-sm font-bold uppercase tracking-wider text-neutral-500">O que você deseja?</label>
                  <textarea 
                    name="description"
                    required
                    rows={4}
                    placeholder="Descreva seu projeto aqui..."
                    className={`w-full rounded-2xl border border-white/10 bg-white/5 p-4 text-white placeholder:text-neutral-600 focus:${activeAccent.border} focus:outline-none focus:ring-1 focus:${activeAccent.border}`}
                  />
                </div>
                <button className={`w-full rounded-2xl ${activeAccent.primary} py-5 text-lg font-black uppercase tracking-widest transition-all ${activeAccent.hover}`}>
                  Enviar Pedido
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-neutral-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
            <div className="col-span-full lg:col-span-1">
              <div className="mb-6 flex items-center gap-2">
                {content.logoUrl ? (
                  <img src={content.logoUrl} alt="Logo" className="h-8 w-8 rounded object-cover" referrerPolicy="no-referrer" />
                ) : (
                  <Hammer className={activeAccent.text} />
                )}
                <span className="text-2xl font-black tracking-tighter">ABMAN</span>
              </div>
              <p className="text-neutral-400">
                Transformando metal em arte e segurança desde sempre. Qualidade que você pode confiar.
              </p>
            </div>
            <div>
              <h4 className="mb-6 font-black uppercase tracking-widest text-neutral-500">Contato</h4>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-neutral-400">
                  <Phone size={18} className={activeAccent.text} />
                  {content.whatsappNumber}
                </li>
                <li className="flex items-center gap-3 text-neutral-400">
                  <Mail size={18} className={activeAccent.text} />
                  contato@abman.com
                </li>
                <li className="flex items-center gap-3 text-neutral-400">
                  <MapPin size={18} className={activeAccent.text} />
                  Maputo, Moçambique
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-6 font-black uppercase tracking-widest text-neutral-500">Links</h4>
              <ul className="space-y-4">
                <li><a href="#inicio" className={`font-bold text-neutral-400 hover:${activeAccent.lightText}`}>Início</a></li>
                <li><a href="#sobre" className={`font-bold text-neutral-400 hover:${activeAccent.lightText}`}>Sobre</a></li>
                <li><a href="#produtos" className={`font-bold text-neutral-400 hover:${activeAccent.lightText}`}>Produtos</a></li>
                <li><a href="#personalizado" className={`font-bold text-neutral-400 hover:${activeAccent.lightText}`}>Personalizado</a></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-6 font-black uppercase tracking-widest text-neutral-500">Siga-nos</h4>
              <div className="flex gap-4">
                <a href="#" className={`flex h-12 w-12 items-center justify-center rounded-full bg-white/5 text-neutral-400 transition-all hover:${activeAccent.primary} hover:text-white`}>
                  <Instagram size={24} />
                </a>
                <a href="#" className={`flex h-12 w-12 items-center justify-center rounded-full bg-white/5 text-neutral-400 transition-all hover:${activeAccent.primary} hover:text-white`}>
                  <Facebook size={24} />
                </a>
              </div>
            </div>
          </div>
          <div className="mt-16 border-t border-white/5 pt-8 text-center text-sm text-neutral-500">
            © {new Date().getFullYear()} Serralheria ABMAN. Todos os direitos reservados.
          </div>
        </div>
      </footer>

      {/* Admin Modal */}
      <AnimatePresence>
        {isAdminOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-neutral-900/90 p-4 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-8 shadow-2xl"
            >
              <button 
                onClick={() => { setIsAdminOpen(false); setIsAuthorized(false); setAdminCode(''); }}
                className="absolute top-6 right-6 text-neutral-400 hover:text-neutral-900"
              >
                <X size={24} />
              </button>

                  {!isAuthorized ? (
                    <div className="py-12 text-center">
                      <Settings className={`mx-auto mb-6 ${activeAccent.text}`} size={48} />
                      <h2 className="mb-6 text-3xl font-black tracking-tighter">Acesso Restrito</h2>
                      <form onSubmit={handleAdminAuth} className="mx-auto max-w-xs space-y-4">
                        <input 
                          type="password" 
                          placeholder="Digite o código"
                          value={adminCode}
                          onChange={(e) => setAdminCode(e.target.value)}
                          className={`w-full rounded-xl border border-neutral-200 p-4 text-center text-2xl font-bold tracking-widest focus:${activeAccent.border} focus:outline-none`}
                        />
                        <button className={`w-full rounded-xl ${activeAccent.primary} py-4 font-black uppercase text-white ${activeAccent.hover}`}>
                          Entrar
                        </button>
                      </form>
                    </div>
                  ) : (
                    <div className="space-y-12">
                      <div className="flex items-center justify-between border-b border-neutral-100 pb-6">
                        <h2 className="text-3xl font-black tracking-tighter">Painel de Controle</h2>
                        <button 
                          onClick={() => setIsAuthorized(false)}
                          className={`text-sm font-bold ${activeAccent.text} hover:underline`}
                        >
                          Sair do Admin
                        </button>
                      </div>

                      {/* General Settings */}
                      <section className="space-y-6">
                        <h3 className="text-xl font-black uppercase tracking-widest text-neutral-400">Configurações Gerais</h3>
                        <div className="grid gap-6 md:grid-cols-2">
                          <div className="space-y-4">
                            <label className="block text-sm font-bold">Logo do Site</label>
                            <div className="flex items-center gap-4">
                              {content.logoUrl && <img src={content.logoUrl} className="h-12 w-12 rounded object-cover" />}
                              <input 
                                type="file" 
                                accept="image/*"
                                onChange={(e) => handleFileUpload(e, (base64) => setContent(prev => ({ ...prev, logoUrl: base64 })))}
                                className="text-sm text-neutral-500 file:mr-4 file:rounded-full file:border-0 file:bg-neutral-100 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-neutral-700 hover:file:bg-neutral-200"
                              />
                            </div>
                          </div>
                          <div className="space-y-4">
                            <label className="block text-sm font-bold">Imagem de Fundo do Site</label>
                            <div className="flex items-center gap-4">
                              {content.backgroundImage && <img src={content.backgroundImage} className="h-12 w-12 rounded object-cover" />}
                              <input 
                                type="file" 
                                accept="image/*"
                                onChange={(e) => handleFileUpload(e, (base64) => setContent(prev => ({ ...prev, backgroundImage: base64 })))}
                                className="text-sm text-neutral-500 file:mr-4 file:rounded-full file:border-0 file:bg-neutral-100 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-neutral-700 hover:file:bg-neutral-200"
                              />
                            </div>
                          </div>
                          
                          <div className="space-y-4">
                            <label className="block text-sm font-bold">Cor de Destaque</label>
                            <div className="flex gap-4">
                              {(['blue', 'green', 'yellow'] as const).map((color) => (
                                <button
                                  key={color}
                                  onClick={() => setContent(prev => ({ ...prev, accentColor: color }))}
                                  className={`h-10 w-10 rounded-full border-2 transition-all ${
                                    color === 'blue' ? 'bg-blue-600' : color === 'green' ? 'bg-green-600' : 'bg-yellow-400'
                                  } ${content.accentColor === color ? 'border-neutral-900 scale-110' : 'border-transparent'}`}
                                />
                              ))}
                            </div>
                          </div>

                          <div className="space-y-4">
                            <label className="block text-sm font-bold">Opacidade do Fundo ({Math.round(content.overlayOpacity * 100)}%)</label>
                            <input 
                              type="range"
                              min="0"
                              max="1"
                              step="0.1"
                              value={content.overlayOpacity}
                              onChange={(e) => setContent(prev => ({ ...prev, overlayOpacity: parseFloat(e.target.value) }))}
                              className="w-full"
                            />
                          </div>

                          <div>
                            <label className="mb-2 block text-sm font-bold">Título Hero</label>
                            <input 
                              value={content.heroTitle}
                              onChange={(e) => setContent(prev => ({ ...prev, heroTitle: e.target.value }))}
                              className={`w-full rounded-xl border border-neutral-200 p-3 focus:${activeAccent.border} focus:outline-none`}
                            />
                          </div>
                          <div>
                            <label className="mb-2 block text-sm font-bold">WhatsApp (com código país)</label>
                            <input 
                              value={content.whatsappNumber}
                              onChange={(e) => setContent(prev => ({ ...prev, whatsappNumber: e.target.value }))}
                              className={`w-full rounded-xl border border-neutral-200 p-3 focus:${activeAccent.border} focus:outline-none`}
                            />
                          </div>
                          <div>
                            <label className="mb-2 block text-sm font-bold">Título Sobre Nós</label>
                            <input 
                              value={content.aboutTitle}
                              onChange={(e) => setContent(prev => ({ ...prev, aboutTitle: e.target.value }))}
                              className={`w-full rounded-xl border border-neutral-200 p-3 focus:${activeAccent.border} focus:outline-none`}
                            />
                          </div>
                          <div className="col-span-full">
                            <label className="mb-2 block text-sm font-bold">Subtítulo Hero</label>
                            <textarea 
                              value={content.heroSubtitle}
                              onChange={(e) => setContent(prev => ({ ...prev, heroSubtitle: e.target.value }))}
                              className={`w-full rounded-xl border border-neutral-200 p-3 focus:${activeAccent.border} focus:outline-none`}
                            />
                          </div>
                          <div className="col-span-full">
                            <label className="mb-2 block text-sm font-bold">História (Sobre Nós)</label>
                            <textarea 
                              rows={4}
                              value={content.aboutStory}
                              onChange={(e) => setContent(prev => ({ ...prev, aboutStory: e.target.value }))}
                              className={`w-full rounded-xl border border-neutral-200 p-3 focus:${activeAccent.border} focus:outline-none`}
                            />
                          </div>
                        </div>
                      </section>

                      {/* Products Management */}
                      <section className="space-y-6">
                        <div className="flex items-center justify-between">
                          <h3 className="text-xl font-black uppercase tracking-widest text-neutral-400">Gerenciar Produtos</h3>
                          <button 
                            onClick={addProduct}
                            className={`flex items-center gap-2 rounded-lg ${activeAccent.primary} px-4 py-2 text-sm font-bold text-white ${activeAccent.hover}`}
                          >
                            <Plus size={16} /> Adicionar
                          </button>
                        </div>
                        
                        <div className="space-y-8">
                          {content.products.map((product) => (
                            <div key={product.id} className="relative rounded-2xl border border-neutral-100 bg-neutral-50 p-6">
                              <button 
                                onClick={() => deleteProduct(product.id)}
                                className="absolute top-4 right-4 text-neutral-400 hover:text-red-600"
                              >
                                <Trash2 size={20} />
                              </button>
                              <div className="grid gap-6 md:grid-cols-2">
                                <div className="space-y-4">
                                  <div>
                                    <label className="mb-1 block text-xs font-bold uppercase text-neutral-400">Nome</label>
                                    <input 
                                      value={product.name}
                                      onChange={(e) => updateProduct(product.id, 'name', e.target.value)}
                                      className={`w-full rounded-lg border border-neutral-200 p-2 focus:${activeAccent.border} focus:outline-none`}
                                    />
                                  </div>
                                  <div>
                                    <label className="mb-1 block text-xs font-bold uppercase text-neutral-400">Descrição</label>
                                    <textarea 
                                      value={product.description}
                                      onChange={(e) => updateProduct(product.id, 'description', e.target.value)}
                                      className={`w-full rounded-lg border border-neutral-200 p-2 focus:${activeAccent.border} focus:outline-none`}
                                    />
                                  </div>
                                </div>
                                <div className="space-y-4">
                                  <div>
                                    <label className="mb-1 block text-xs font-bold uppercase text-neutral-400">Imagem do Produto</label>
                                    <div className="flex items-center gap-4">
                                      {product.image && <img src={product.image} className="h-12 w-12 rounded object-cover" />}
                                      <input 
                                        type="file" 
                                        accept="image/*"
                                        onChange={(e) => handleFileUpload(e, (base64) => updateProduct(product.id, 'image', base64))}
                                        className="text-sm text-neutral-500 file:mr-4 file:rounded-full file:border-0 file:bg-neutral-100 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-neutral-700 hover:file:bg-neutral-200"
                                      />
                                    </div>
                                  </div>
                                  <div>
                                    <label className="mb-1 block text-xs font-bold uppercase text-neutral-400">Mensagem WhatsApp</label>
                                    <input 
                                      value={product.whatsappMessage}
                                      onChange={(e) => updateProduct(product.id, 'whatsappMessage', e.target.value)}
                                      className={`w-full rounded-lg border border-neutral-200 p-2 focus:${activeAccent.border} focus:outline-none`}
                                    />
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </section>

                      <div className="sticky bottom-0 bg-white pt-6 border-t border-neutral-100">
                        <button 
                          onClick={() => setIsAdminOpen(false)}
                          className={`flex w-full items-center justify-center gap-2 rounded-xl bg-neutral-900 py-4 font-black uppercase tracking-widest text-white hover:${activeAccent.primary}`}
                        >
                          <Save size={20} />
                          Salvar e Fechar
                        </button>
                      </div>
                    </div>
                  )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
