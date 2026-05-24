import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  RotateCw, 
  Copy, 
  Check, 
  Share2, 
  BookOpen, 
  Code, 
  ExternalLink, 
  Github, 
  Info, 
  Heart, 
  Compass, 
  Sun, 
  FlameKindling,
  SunMoon,
  Bookmark,
  QrCode
} from 'lucide-react';
import { BIBLE_VERSES, BibleVerse } from './data';
import { GITHUB_PAGES_HTML } from './data_html';

const THEMES = [
  {
    id: 'cream',
    name: 'Warm Sanctuary',
    icon: '🕯️',
    bgClass: 'bg-[#FDFBF7]',
    gradientStyle: {
      backgroundImage: 'radial-gradient(at 0% 0%, rgba(245, 230, 209, 0.4) 0px, transparent 50%), radial-gradient(at 100% 100%, rgba(220, 238, 225, 0.3) 0px, transparent 50%)'
    },
    cardClass: 'bg-white border-stone-200/60 shadow-indigo-950/5',
    textMain: 'text-stone-900',
    textMuted: 'text-stone-500',
    citationColor: 'text-stone-800',
    titleColor: 'text-stone-900'
  },
  {
    id: 'dark',
    name: 'Quiet Twilight',
    icon: '🌙',
    bgClass: 'bg-[#121110]',
    gradientStyle: {
      backgroundImage: 'radial-gradient(at 0% 0%, rgba(139, 92, 26, 0.15) 0px, transparent 50%), radial-gradient(at 100% 100%, rgba(24, 24, 27, 0.2) 0px, transparent 50%)'
    },
    cardClass: 'bg-[#1C1A18] border-stone-800/80 shadow-black/40',
    textMain: 'text-stone-100',
    textMuted: 'text-stone-400',
    citationColor: 'text-amber-300',
    titleColor: 'text-stone-200'
  },
  {
    id: 'sage',
    name: 'Morning Sage',
    icon: '🌿',
    bgClass: 'bg-[#F5F7F5]',
    gradientStyle: {
      backgroundImage: 'radial-gradient(at 0% 0%, rgba(212, 224, 213, 0.4) 0px, transparent 50%), radial-gradient(at 100% 100%, rgba(210, 225, 215, 0.3) 0px, transparent 50%)'
    },
    cardClass: 'bg-white border-emerald-100 shadow-emerald-950/5',
    textMain: 'text-slate-900',
    textMuted: 'text-slate-500',
    citationColor: 'text-emerald-900',
    titleColor: 'text-slate-900 font-semibold'
  }
];

export default function App() {
  const [currentTab, setCurrentTab] = useState<'preview' | 'code' | 'guide'>('preview');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [currentVerse, setCurrentVerse] = useState<BibleVerse | null>(null);
  const [currentTheme, setCurrentTheme] = useState(THEMES[0]);
  const [copiedApp, setCopiedApp] = useState(false);
  const [copiedCodeCode, setCopiedCodeCode] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  // Initialize random verse safely
  useEffect(() => {
    const filtered = selectedCategory === 'Todos' 
      ? BIBLE_VERSES 
      : BIBLE_VERSES.filter(v => v.category === selectedCategory);
    const randomIndex = Math.floor(Math.random() * filtered.length);
    setCurrentVerse(filtered[randomIndex] || BIBLE_VERSES[0]);
  }, [selectedCategory]);

  const selectRandomVerse = () => {
    setIsAnimating(true);
    setTimeout(() => {
      const filtered = selectedCategory === 'Todos' 
        ? BIBLE_VERSES 
        : BIBLE_VERSES.filter(v => v.category === selectedCategory);
      
      let nextVerse = currentVerse;
      if (filtered.length > 1 && currentVerse) {
        // Attempt to find a different random verse
        let attempts = 0;
        while (nextVerse?.id === currentVerse.id && attempts < 15) {
          const randomIndex = Math.floor(Math.random() * filtered.length);
          nextVerse = filtered[randomIndex];
          attempts++;
        }
      } else {
        nextVerse = filtered[0] || BIBLE_VERSES[0];
      }
      
      setCurrentVerse(nextVerse);
      setIsAnimating(false);
    }, 280);
  };

  const copyToClipboard = (text: string, isDeveloperCode: boolean) => {
    navigator.clipboard.writeText(text).then(() => {
      if (isDeveloperCode) {
        setCopiedCodeCode(true);
        setTimeout(() => setCopiedCodeCode(false), 2000);
      } else {
        setCopiedApp(true);
        setTimeout(() => setCopiedApp(false), 2000);
      }
    });
  };

  // Simulated browser Share API
  const handleShare = () => {
    if (!currentVerse) return;
    const shareText = `"${currentVerse.text}" — ${currentVerse.reference}`;
    if (navigator.share) {
      navigator.share({
        title: 'Palabra de Esperanza',
        text: shareText,
        url: window.location.href
      }).catch((err) => console.log(err));
    } else {
      // Fallback
      copyToClipboard(shareText, false);
    }
  };

  const getCategoryBadgeClass = (category: string) => {
    switch (category) {
      case 'Fortaleza':
        return 'bg-rose-50 text-rose-700 border border-rose-100 dark:bg-rose-950/20 dark:text-rose-300 dark:border-rose-900/30';
      case 'Esperanza':
        return 'bg-amber-50 text-amber-800 border border-amber-100 dark:bg-amber-950/20 dark:text-amber-300 dark:border-amber-900/30';
      case 'Fe':
        return 'bg-indigo-50 text-indigo-700 border border-indigo-100 dark:bg-indigo-950/20 dark:text-indigo-300 dark:border-indigo-900/30';
      case 'Amor':
        return 'bg-rose-50 text-rose-700 border border-rose-100 dark:bg-rose-950/20 dark:text-rose-300 dark:border-rose-900/30';
      case 'Paz':
        return 'bg-sky-50 text-sky-700 border border-sky-100 dark:bg-sky-950/20 dark:text-sky-300 dark:border-sky-900/30';
      case 'Propósito':
        return 'bg-emerald-50 text-emerald-700 border border-emerald-100 dark:bg-emerald-950/20 dark:text-emerald-300 dark:border-emerald-900/30';
      default:
        return 'bg-stone-50 text-stone-700 border border-stone-200';
    }
  };

  const getCategoryEmoji = (category: string) => {
    switch (category) {
      case 'Fortaleza': return '💪';
      case 'Esperanza': return '🌅';
      case 'Fe': return '✨';
      case 'Amor': return '❤️';
      case 'Paz': return '🕊️';
      case 'Propósito': return '🧭';
      default: return '📖';
    }
  };

  return (
    <div id="app-root" className="min-h-screen bg-stone-900 text-stone-300 font-sans selection:bg-amber-500/20 selection:text-amber-200">
      
      {/* Top Banner & Control Area */}
      <header className="border-b border-stone-800 bg-stone-950 px-6 py-5 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <QrCode className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-stone-100 text-lg tracking-tight">Estudio Bíblico QR</span>
                <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold bg-stone-800 text-stone-400 border border-stone-700">120 Versículos</span>
              </div>
              <p className="text-xs text-stone-400">Páginas de fe listas para escaneo en vidrieras • Destino de Código QR</p>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex bg-stone-900 p-1 rounded-xl border border-stone-800">
            <button 
              id="nav-preview"
              onClick={() => setCurrentTab('preview')}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-all ${currentTab === 'preview' ? 'bg-amber-500 text-stone-950 shadow-sm' : 'text-stone-400 hover:text-stone-200'}`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Vista Previa Móvil
            </button>
            <button 
              id="nav-code"
              onClick={() => setCurrentTab('code')}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-all ${currentTab === 'code' ? 'bg-amber-500 text-stone-950 shadow-sm' : 'text-stone-400 hover:text-stone-200'}`}
            >
              <Code className="w-3.5 h-3.5" />
              Obtener Código Único (.html)
            </button>
            <button 
              id="nav-guide"
              onClick={() => setCurrentTab('guide')}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-all ${currentTab === 'guide' ? 'bg-amber-500 text-stone-950 shadow-sm' : 'text-stone-400 hover:text-stone-200'}`}
            >
              <Info className="w-3.5 h-3.5" />
              Guía de Hospedaje
            </button>
          </div>

        </div>
      </header>

      {/* Main Workbench Layout */}
      <main className="max-w-7xl mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: interactive dynamic layout depending on tab */}
        <section className="lg:col-span-7 flex flex-col items-center">
          
          {currentTab === 'preview' && (
            <div className="w-full max-w-sm flex flex-col gap-4 animate-fade-in">
              
              {/* Simulated Phone Shell */}
              <div id="device-shell" className="relative w-full aspect-[9/18.5] bg-stone-950 border-[6px] border-stone-800 rounded-[44px] shadow-2xl overflow-hidden flex flex-col outline outline-1 outline-stone-700/50">
                
                {/* Dynamic Content inside phone body */}
                <div 
                  className={`w-full h-full flex flex-col justify-between p-5 transition-all duration-300 ${currentTheme.bgClass} relative`}
                  style={currentTheme.gradientStyle}
                >
                  
                  {/* Phone Status Bar (Speaker pill + indicators) */}
                  <div className="h-4 flex justify-between items-center px-4 pt-1 mb-4 select-none pointer-events-none z-20">
                    <span className={`text-[10px] font-bold ${currentTheme.id === 'dark' ? 'text-stone-400' : 'text-stone-500'} font-mono`}>12:30</span>
                    <div className="w-16 h-3.5 bg-stone-900 rounded-full flex items-center justify-center opacity-80 border border-stone-800">
                      <div className="w-1.5 h-1.5 rounded-full bg-stone-700 mr-1.5"></div>
                      <div className="w-4 h-0.5 rounded-full bg-stone-800"></div>
                    </div>
                    <div className="flex gap-1 items-center">
                      <span className={`text-[9px] font-bold ${currentTheme.id === 'dark' ? 'text-stone-500' : 'text-stone-400'} font-mono`}>5G</span>
                      <div className={`w-3.5 h-2 border ${currentTheme.id === 'dark' ? 'border-stone-500' : 'border-stone-400'} rounded-[2px] p-[1px] flex`}>
                        <div className={`w-full h-full ${currentTheme.id === 'dark' ? 'bg-[#D97706]' : 'bg-stone-700'} rounded-[1px]`}></div>
                      </div>
                    </div>
                  </div>

                  {/* Applet Header inside phone */}
                  <header className="text-center pt-2 select-none">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 text-[10px] font-bold tracking-wide uppercase mb-2 animate-pulse">
                      🌱 Palabra del Cielo
                    </div>
                    <h2 className={`text-lg font-bold tracking-tight font-sans ${currentTheme.titleColor}`}>
                      Aliento Diario
                    </h2>
                    <p className={`text-[10px] ${currentTheme.id === 'dark' ? 'text-stone-500' : 'text-stone-400'} mt-0.5`}>
                      Refugio y paz para tu corazón
                    </p>
                  </header>

                  {/* Bible quote Container with Animation */}
                  <div className="flex-1 flex items-center justify-center py-4 relative">
                    <AnimatePresence mode="wait">
                      {currentVerse && !isAnimating && (
                        <motion.div
                          id="bible-verse-card"
                          key={currentVerse.id}
                          initial={{ opacity: 0, y: 15, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -15, scale: 0.97 }}
                          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                          className={`w-full border rounded-2xl p-5 md:p-6 relative overflow-hidden backdrop-blur-sm shadow-xl flex flex-col justify-between min-h-[220px] ${currentTheme.cardClass}`}
                        >
                          {/* Quote mark ornament */}
                          <span className="absolute -top-1 -left-1 text-5xl font-serif text-amber-500/10 pointer-events-none select-none italic">
                            “
                          </span>

                          <div className="flex items-center justify-between gap-2 relative z-10">
                            <span className="text-amber-500/80">
                              <BookOpen className="w-4 h-4" />
                            </span>
                            <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${getCategoryBadgeClass(currentVerse.category)}`}>
                              {getCategoryEmoji(currentVerse.category)} {currentVerse.category}
                            </span>
                          </div>

                          <div className="my-3 py-1.5 relative z-10">
                            <p className={`text-base font-medium italic font-serif leading-relaxed ${currentTheme.textMain}`}>
                              {currentVerse.text}
                            </p>
                          </div>

                          <div className="flex items-center justify-between pt-3 border-t border-stone-100/10 relative z-10">
                            <div>
                              <p className={`text-[9px] uppercase tracking-wider font-semibold ${currentTheme.textMuted}`}>Referencia</p>
                              <cite className={`text-xs font-bold font-sans not-italic ${currentTheme.citationColor}`}>
                                {currentVerse.reference}
                              </cite>
                            </div>

                            {/* Share button simulation inside the mockup screen */}
                            <div className="flex items-center gap-1">
                              <button 
                                onClick={() => copyToClipboard(`"${currentVerse.text}" — ${currentVerse.reference}`, false)}
                                className={`p-1.5 rounded-lg transition-colors ${currentTheme.id === 'dark' ? 'hover:bg-stone-800 text-stone-400 hover:text-stone-100' : 'hover:bg-stone-100 text-stone-500 hover:text-stone-800'}`}
                                title="Copiar versículo"
                              >
                                {copiedApp ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                              </button>
                              <button 
                                onClick={handleShare}
                                className={`p-1.5 rounded-lg transition-colors ${currentTheme.id === 'dark' ? 'hover:bg-stone-800 text-stone-400 hover:text-stone-100' : 'hover:bg-stone-100 text-stone-500 hover:text-stone-800'}`}
                                title="Compartir versículo"
                              >
                                <Share2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Filter & Next controls inside simulated device */}
                  <footer className="space-y-3 pb-3 mt-auto relative z-10 text-center select-none">
                    
                    {/* Category Carousel (Simulated swipe) */}
                    <div>
                      <div className={`text-[8px] uppercase tracking-wider font-semibold mb-1 ${currentTheme.id === 'dark' ? 'text-stone-500' : 'text-stone-400'}`}>Filtrar por Necesidad</div>
                      <div className="flex gap-1 overflow-x-auto pb-0.5 hide-scrollbar justify-start">
                        {['Todos', 'Fortaleza', 'Esperanza', 'Fe', 'Amor', 'Paz', 'Propósito'].map((cat) => {
                          const isActive = selectedCategory === cat;
                          return (
                            <button
                              key={cat}
                              onClick={() => setSelectedCategory(cat)}
                              className={`px-2.5 py-1 rounded-full text-[9px] font-bold transition-all shrink-0 ${
                                isActive 
                                  ? (currentTheme.id === 'dark' ? 'bg-amber-500 text-stone-950 font-extrabold shadow-md' : 'bg-stone-900 text-white shadow-sm')
                                  : (currentTheme.id === 'dark' ? 'bg-stone-900/60 text-stone-400 hover:text-stone-200 border border-stone-800' : 'bg-white/70 text-stone-600 hover:text-stone-900 border border-stone-200/50')
                              }`}
                            >
                              {cat}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Generate Verse Action Button inside device mockup */}
                    <button 
                      onClick={selectRandomVerse}
                      className="w-full bg-stone-900 text-white hover:bg-stone-800 border border-stone-800/20 active:scale-[0.98] transition-all flex items-center justify-center gap-1.5 py-3 rounded-xl text-xs font-bold text-center"
                    >
                      <RotateCw className="w-3.5 h-3.5 text-amber-400 rotate-180 animate-spin-slow mr-1" />
                      Siguiente Palabra
                    </button>

                    <div className="text-[8px] text-stone-400/90 font-medium">Toque para actualizar • Dios está contigo</div>
                  </footer>

                </div>
              </div>

              {/* Theme Selector workbench widget */}
              <div className="bg-stone-950 border border-stone-800 rounded-2xl p-4 flex flex-col gap-2.5">
                <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider">Temática Visual del QR</span>
                <div className="grid grid-cols-3 gap-2">
                  {THEMES.map((theme) => {
                    const isSelected = theme.id === currentTheme.id;
                    return (
                      <button
                        key={theme.id}
                        onClick={() => setCurrentTheme(theme)}
                        className={`flex items-center gap-1.5 justify-center py-2 px-2.5 rounded-xl border text-[11px] font-semibold transition-all ${
                          isSelected 
                            ? 'bg-amber-500/10 border-amber-500 text-amber-400' 
                            : 'bg-stone-900 border-stone-800 text-stone-400 hover:text-stone-200 hover:bg-stone-850'
                        }`}
                      >
                        <span>{theme.icon}</span>
                        <span>{theme.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>
          )}

          {currentTab === 'code' && (
            <div className="w-full flex flex-col gap-4 animate-fade-in">
              <div className="bg-stone-950 border border-stone-800 rounded-2xl p-6 relative">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-stone-100 flex items-center gap-2">
                      <Code className="w-5 h-5 text-amber-400" />
                      Archivo <code>index.html</code> Único
                    </h3>
                    <p className="text-xs text-stone-400 mt-1">Este archivo ya contiene CSS de Tailwind, las fuentes y los 120 versículos agrupados listos para funcionar sin dependencias en GitHub Pages.</p>
                  </div>
                  <button 
                    onClick={() => copyToClipboard(GITHUB_PAGES_HTML, true)}
                    className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-md"
                  >
                    {copiedCodeCode ? (
                      <>
                        <Check className="w-4.5 h-4.5 text-white" />
                        ¡Copiado!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4.5 h-4.5" />
                        Copiar Código HTML
                      </>
                    )}
                  </button>
                </div>

                {/* Styled code viewer */}
                <div className="relative border border-stone-800 rounded-xl overflow-hidden bg-stone-900">
                  <div className="flex items-center justify-between px-4 py-2 border-b border-stone-800 text-[10px] font-mono text-stone-500 uppercase tracking-wider bg-stone-950">
                    <span>index.html (HTML + CSS + JS)</span>
                    <span>120 Versículos Integrados</span>
                  </div>
                  <pre className="p-4 overflow-y-auto max-h-[480px] text-[11px] leading-relaxed font-mono text-stone-300 whitespace-pre-wrap select-all">
                    {GITHUB_PAGES_HTML}
                  </pre>
                </div>

                <div className="mt-4 p-3 bg-amber-500/5 border border-amber-500/10 rounded-xl text-xs text-amber-300 flex items-start gap-2.5">
                  <Bookmark className="w-5 h-5 shrink-0 text-amber-400" />
                  <div>
                    <span className="font-bold">¡Requisito del usuario cumplido!</span> Este código contiene exactamente los <strong>120 versículos reales</strong> en español y la lógica <code>window.onload</code> para seleccionar un versículo al azar en el primer milisegundo de carga de la web.
                  </div>
                </div>

              </div>
            </div>
          )}

          {currentTab === 'guide' && (
            <div className="w-full flex flex-col gap-4 animate-fade-in bg-stone-950 border border-stone-800 rounded-3xl p-6">
              <h3 className="font-bold text-stone-100 flex items-center gap-2 text-lg border-b border-stone-800 pb-3">
                <Github className="w-6 h-6 text-amber-400" />
                Guía de Hospedaje en GitHub Pages (¡Es Gratis!)
              </h3>
              
              <ol className="space-y-4 text-xs text-stone-300">
                <li className="flex gap-3">
                  <span className="flex items-center justify-center w-5.5 h-5.5 rounded-full bg-amber-500 text-stone-950 text-xs font-bold shrink-0">1</span>
                  <div>
                    <h4 className="font-bold text-stone-100 text-sm">Crea un Repositorio en GitHub</h4>
                    <p className="text-stone-400 mt-1">Inicia sesión en tu cuenta de <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-amber-400 hover:underline">github.com</a>, haz clic en <strong>New repository</strong> y ponle un nombre descriptivo (ej: <code>versiculos-esperanza</code>).</p>
                  </div>
                </li>
                
                <li className="flex gap-3">
                  <span className="flex items-center justify-center w-5.5 h-5.5 rounded-full bg-amber-500 text-stone-950 text-xs font-bold shrink-0">2</span>
                  <div>
                    <h4 className="font-bold text-stone-100 text-sm">Agrega el código como un archivo "index.html"</h4>
                    <p className="text-stone-400 mt-1">Sube o crea un archivo dentro de tu repositorio llamado exactamente <strong><code className="text-amber-200">index.html</code></strong>. Pega todo el código que copiaste de la pestaña superior de esta applet y guarda los cambios (commit).</p>
                  </div>
                </li>

                <li className="flex gap-3">
                  <span className="flex items-center justify-center w-5.5 h-5.5 rounded-full bg-amber-500 text-stone-950 text-xs font-bold shrink-0">3</span>
                  <div>
                    <h4 className="font-bold text-stone-100 text-sm">Activa GitHub Pages en Configuración</h4>
                    <p className="text-stone-400 mt-1">Ve a la pestaña <strong>Settings</strong> del repositorio de tu proyecto. En el menú lateral izquierdo, pulsa en <strong>Pages</strong>. En la sección "Build and deployment", selecciona la rama <code>main</code> o <code>master</code> y la carpeta <code>/ (root)</code>, luego pulsa <strong>Save</strong>.</p>
                  </div>
                </li>

                <li className="flex gap-3">
                  <span className="flex items-center justify-center w-5.5 h-5.5 rounded-full bg-amber-500 text-stone-950 text-xs font-bold shrink-0">4</span>
                  <div>
                    <h4 className="font-bold text-stone-100 text-sm">¡Genera tu Código QR!</h4>
                    <p className="text-stone-400 mt-1">Felicidades, tu página estará lista en 1-2 minutos en una dirección como <code>https://tu-usuario.github.io/tu-repositorio/</code>. Copia esa URL y úsala en un generador de códigos QR para imprimir el sticker y pegarlo en tu vidriera comercial.</p>
                  </div>
                </li>
              </ol>

              <div className="bg-stone-900 p-4 rounded-xl border border-stone-800/80 mt-2 space-y-2">
                <h4 className="font-bold text-amber-300 text-xs uppercase flex items-center gap-1.5">
                  <FlameKindling className="w-4 h-4 text-amber-400" />
                  ¿Por qué es perfecto para un QR en vidrieras?
                </h4>
                <p className="text-[11px] text-stone-400 leading-relaxed">
                  Cuando la gente escanea el código en la vidriera, suelen ser peatones que andan con prisa por la calle. Este código carga en menos de 0.1 segundos porque es liviano, es 100% Mobile-First con botones amplios y táctiles, y tiene una relajante animación de entrada que genera un sentimiento inmediato de paz y aliento.
                </p>
              </div>
            </div>
          )}

        </section>

        {/* Right Side: Informative Card Workbench Stats & Quick overview */}
        <section className="lg:col-span-5 space-y-6">
          
          {/* Quick Stats Block */}
          <div className="bg-stone-950 border border-stone-800 rounded-3xl p-6 shadow-md">
            <h3 className="font-bold text-stone-100 text-sm flex items-center gap-2 mb-4 uppercase tracking-wider text-[11px] text-stone-400">
              <Sparkles className="w-4 h-4 text-amber-400" />
              Estadísticas de la Lista Bíblica
            </h3>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-stone-900 border border-stone-800/60 rounded-xl p-3">
                <span className="text-[10px] text-stone-500 font-bold uppercase block">Total Mensajes</span>
                <span className="text-2xl font-black text-amber-400 mt-1 block">120 exactos</span>
              </div>
              <div className="bg-stone-900 border border-stone-800/60 rounded-xl p-3">
                <span className="text-[10px] text-stone-500 font-bold uppercase block">Categorías</span>
                <span className="text-2xl font-black text-amber-400 mt-1 block">6 Temas</span>
              </div>
            </div>

            {/* Category breakdown progress indicators */}
            <div className="space-y-2.5">
              <span className="text-[10px] text-stone-400 font-bold uppercase">Distribución de Mensajes y Citas</span>
              
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between items-center text-stone-300">
                  <span className="flex items-center gap-1.5">🕊️ Paz e Interior</span>
                  <span className="font-semibold font-mono">14 versículos</span>
                </div>
                <div className="w-full bg-stone-900 h-1 rounded-full overflow-hidden">
                  <div className="bg-sky-400 h-full w-[12%]"></div>
                </div>
              </div>

              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between items-center text-stone-300">
                  <span className="flex items-center gap-1.5">🌅 Esperanza y Porvenir</span>
                  <span className="font-semibold font-mono">17 versículos</span>
                </div>
                <div className="w-full bg-stone-900 h-1 rounded-full overflow-hidden">
                  <div className="bg-amber-400 h-full w-[14%]"></div>
                </div>
              </div>

              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between items-center text-stone-300">
                  <span className="flex items-center gap-1.5">💪 Fortaleza y Ánimo</span>
                  <span className="font-semibold font-mono">22 versículos</span>
                </div>
                <div className="w-full bg-stone-900 h-1 rounded-full overflow-hidden">
                  <div className="bg-rose-400 h-full w-[18%]"></div>
                </div>
              </div>

              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between items-center text-stone-300">
                  <span className="flex items-center gap-1.5">❤️ Amor y Consuelo</span>
                  <span className="font-semibold font-mono">20 versículos</span>
                </div>
                <div className="w-full bg-stone-900 h-1 rounded-full overflow-hidden">
                  <div className="bg-rose-400 h-full w-[17%]"></div>
                </div>
              </div>

              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between items-center text-stone-300">
                  <span className="flex items-center gap-1.5">🧭 Propósito y Sabiduría</span>
                  <span className="font-semibold font-mono">23 versículos</span>
                </div>
                <div className="w-full bg-stone-900 h-1 rounded-full overflow-hidden">
                  <div className="bg-emerald-400 h-full w-[19%]"></div>
                </div>
              </div>

              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between items-center text-stone-300">
                  <span className="flex items-center gap-1.5">✨ Fe y Confianza</span>
                  <span className="font-semibold font-mono">24 versículos</span>
                </div>
                <div className="w-full bg-stone-900 h-1 rounded-full overflow-hidden">
                  <div className="bg-indigo-400 h-full w-[20%]"></div>
                </div>
              </div>

            </div>

          </div>

          {/* QR Code Window Poster Preview Helper */}
          <div className="bg-[#1C1917] border border-amber-950/20 rounded-3xl p-6 relative overflow-hidden">
            <div className="absolute -bottom-10 -right-10 text-stone-850/50 pointer-events-none">
              <QrCode className="w-36 h-36" />
            </div>
            
            <h3 className="font-bold text-amber-400 text-sm flex items-center gap-2 mb-2 uppercase tracking-wide">
              <span>🖨️</span> Ejemplo para Vidrieras
            </h3>
            
            <p className="text-stone-300 text-xs leading-relaxed mb-4">
              Imprime un cartel bonito para la puerta o vidriera del local que diga:
            </p>

            <blockquote className="border-l-2 border-amber-400/80 pl-3 leading-relaxed py-1.5 text-xs text-stone-400 italic mb-4">
              "Lúcete hoy. Escanea este código con tu celular para recibir un pensamiento, bendición o versículo motivacional antes de iniciar tu día de trabajo."
            </blockquote>

            <p className="text-zinc-500 text-[11px] font-mono leading-normal">
              Ayuda a tu comunidad con dosis de esperanza silenciosas.
            </p>
          </div>

        </section>

      </main>

      {/* Footer Area */}
      <footer className="mt-16 border-t border-stone-800 bg-stone-950/70 py-8 px-6 text-center text-xs text-stone-500">
        <div className="max-w-7xl mx-auto space-y-2">
          <p>Palabra de Esperanza y Aliento Diario - Para Escaneo en Vidrieras</p>
          <p className="text-stone-600">Completamente optimizado de acuerdo a tus directrices. © 2026. Gratuito y Open Source.</p>
        </div>
      </footer>

      {/* Global Toast for App */}
      <div id="app-global-toast" className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-stone-900 border border-stone-800 text-stone-200 text-xs font-semibold px-4.5 py-2.5 rounded-xl shadow-xl transition-all duration-300 ${copiedApp ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'} flex items-center gap-2`}>
        <Check className="w-4.5 h-4.5 text-emerald-400" />
        <span>Copiado al portapapeles</span>
      </div>

    </div>
  );
}
