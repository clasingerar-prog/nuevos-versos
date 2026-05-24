export const GITHUB_PAGES_HTML = `<!DOCTYPE html>
<html lang="es" class="h-full">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Palabra de Esperanza y Aliento</title>
  
  <!-- Google Fonts: Lora (Biblia / Versículo) & Plus Jakarta Sans (Interfaz) -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  
  <!-- Tailwind CSS via CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            serif: ['Lora', 'serif'],
            sans: ['"Plus Jakarta Sans"', 'sans-serif'],
          },
          animation: {
            'fade-in-load': 'fadeInLoad 1.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
            'fade-in': 'fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
            'slide-up': 'slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
            'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
          },
          keyframes: {
            fadeInLoad: {
              '0%': { opacity: '0' },
              '100%': { opacity: '1' },
            },
            fadeIn: {
              '0%': { opacity: '0', transform: 'scale(0.98)' },
              '100%': { opacity: '1', transform: 'scale(1)' },
            },
            slideUp: {
              '0%': { opacity: '0', transform: 'translateY(12px)' },
              '100%': { opacity: '1', transform: 'translateY(0)' },
            },
            pulseSoft: {
              '0%, 100%': { opacity: '0.4' },
              '50%': { opacity: '0.6' },
            }
          }
        }
      }
    }
  </script>

  <!-- Custom CSS block for detailed aesthetics -->
  <style>
    body {
      background-color: #FDFBF7;
      background-image: 
        radial-gradient(at 0% 0%, rgba(245, 230, 209, 0.4) 0px, transparent 50%),
        radial-gradient(at 100% 100%, rgba(220, 238, 225, 0.3) 0px, transparent 50%);
    }
    
    /* Elegant smooth active state shadows */
    .premium-card {
      box-shadow: 0 10px 40px -10px rgba(120, 110, 95, 0.12), 
                  0 1px 3px rgba(0, 0, 0, 0.02);
    }
    
    /* Custom scrollbars for category bar */
    .hide-scrollbar::-webkit-scrollbar {
      display: none;
    }
    .hide-scrollbar {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }
  </style>
</head>
<body class="flex flex-col min-h-screen text-stone-800 font-sans antialiased overflow-x-hidden selection:bg-amber-100 selection:text-amber-900">

  <!-- Main Container -->
  <div class="flex-1 flex flex-col justify-between p-4 md:p-6 w-full max-w-lg mx-auto">
    
    <!-- Header -->
    <header class="text-center pt-4 md:pt-8 animate-slide-up">
      <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-100/60 text-amber-800 text-xs font-semibold tracking-wide uppercase mb-3">
        <svg class="w-3 H-3 text-amber-600 animate-pulse-soft" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 3v18M3 12h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
        Mensaje del Cielo
      </div>
      <h1 class="text-xl md:text-2xl font-bold tracking-tight text-stone-900 font-sans">Palabra del Día</h1>
      <p class="text-xs text-stone-500 mt-1">Escanear para fe, paz y aliento diario</p>
    </header>

    <!-- Content / Biblical Card -->
    <main class="flex-1 flex items-center justify-center py-8">
      <div id="verse-card" class="w-full premium-card bg-white border border-stone-200/50 rounded-3xl p-6 md:p-8 relative overflow-hidden transition-all duration-500 hover:scale-[1.01] hover:shadow-xl opacity-0 flex flex-col justify-between min-h-[320px] md:min-h-[340px]">
        
        <!-- Decorative Background Symbol -->
        <div class="absolute -top-10 -right-10 text-stone-50/70 pointer-events-none select-none">
          <svg class="w-32 h-32" fill="none" stroke="currentColor" stroke-width="1" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
          </svg>
        </div>

        <!-- Upper Row (Icon & Category tag) -->
        <div class="flex items-center justify-between pointer-events-none relative z-10">
          <span class="text-emerald-700">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
            </svg>
          </span>
          <span id="verse-category" class="text-xs font-semibold px-2.5 py-1 rounded-full bg-stone-100 text-stone-600 uppercase tracking-widest text-[10px]">
            ALIENTO
          </span>
        </div>

        <!-- Main Quote Text -->
        <div class="my-6 relative z-10">
          <p class="text-amber-700/40 text-4xl font-serif leading-none absolute -top-5 -left-1 pointer-events-none">“</p>
          <blockquote id="verse-text" class="text-lg md:text-xl font-serif text-stone-900 leading-relaxed font-medium italic relative z-10 px-1 pt-2">
            Cargando mensaje de esperanza...
          </blockquote>
        </div>

        <!-- Citation & Bottom Interaction Button -->
        <div class="flex items-end justify-between border-t border-stone-100 pt-4 mt-2 relative z-10">
          <div class="flex flex-col">
            <span class="text-[10px] text-stone-400 font-semibold tracking-wider uppercase">Cita Bíblica</span>
            <cite id="verse-ref" class="text-sm font-bold text-stone-800 not-italic font-sans mt-0.5">
              Filipenses 4:13
            </cite>
          </div>
          
          <!-- Quick Share / Copy Actions -->
          <div class="flex items-center gap-1.5">
            <button onclick="copiarVersiculo()" class="p-2.5 rounded-xl text-stone-500 hover:text-stone-800 hover:bg-stone-100 transition-all active:scale-95" title="Copiar Versículo">
              <svg id="copy-icon" class="w-4.5 h-4.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H5.25m11.9-3.662a2.25 2.25 0 00-1.884-.515l-10.584 1.512a2.25 2.25 0 00-1.877 2.217v12.015a2.25 2.25 0 001.877 2.217l10.584 1.512a2.25 2.25 0 002.13-1.077m-1.745-13.14a2.25 2.25 0 00-1.884-.515L3.633 4.141m11.9 14.162a2.25 2.25 0 01-1.884.515l-10.584-1.512a2.25 2.25 0 01-1.877-2.217" />
              </svg>
              <svg id="check-icon" class="w-4.5 h-4.5 text-emerald-600 hidden" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </button>
            <button onclick="compartirVersiculo()" class="p-2.5 rounded-xl text-stone-500 hover:text-emerald-700 hover:bg-emerald-50 transition-all active:scale-95" title="Compartir">
              <svg class="w-4.5 h-4.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186l5.302-3.087a2.25 2.25 0 11.966 1.662l-5.302 3.088m0 0l5.302 3.087a2.25 2.25 0 11-.966 1.662l-5.302-3.087" />
              </svg>
            </button>
          </div>

        </div>

      </div>
    </main>

    <!-- Tab Filter & Controls Bar -->
    <footer class="mt-auto space-y-4 pb-4">
      
      <!-- Horizontal Categories Bar -->
      <div class="space-y-1.5">
        <div class="text-[10px] uppercase tracking-wider font-bold text-stone-400 text-center">Filtrar por Necesidad</div>
        <div class="flex overflow-x-auto gap-2 py-1 px-1 hide-scrollbar justify-start md:justify-center">
          <button onclick="establecerCategoria('Todos')" class="cat-btn flex-none px-3.5 py-1.5 rounded-full text-xs font-semibold bg-stone-900 text-white shadow-sm transition-all duration-300">
            Todos
          </button>
          <button onclick="establecerCategoria('Fortaleza')" class="cat-btn flex-none px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white border border-stone-200 text-stone-600 hover:border-stone-400 transition-all duration-300">
            💪 Fortaleza
          </button>
          <button onclick="establecerCategoria('Esperanza')" class="cat-btn flex-none px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white border border-stone-200 text-stone-600 hover:border-stone-400 transition-all duration-300">
            🌅 Esperanza
          </button>
          <button onclick="establecerCategoria('Fe')" class="cat-btn flex-none px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white border border-stone-200 text-stone-600 hover:border-stone-400 transition-all duration-300">
            ✨ Fe
          </button>
          <button onclick="establecerCategoria('Amor')" class="cat-btn flex-none px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white border border-stone-200 text-stone-600 hover:border-stone-400 transition-all duration-300">
            ❤️ Amor
          </button>
          <button onclick="establecerCategoria('Paz')" class="cat-btn flex-none px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white border border-stone-200 text-stone-600 hover:border-stone-400 transition-all duration-300">
            🕊️ Paz
          </button>
          <button onclick="establecerCategoria('Propósito')" class="cat-btn flex-none px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white border border-stone-200 text-stone-600 hover:border-stone-400 transition-all duration-300">
            🧭 Propósito
          </button>
        </div>
      </div>

      <!-- Action Button -->
      <button onclick="obtenerVersiculoAleatorio()" class="w-full flex items-center justify-center gap-2 bg-stone-900 border border-stone-800 text-stone-50 hover:bg-stone-800 hover:text-white py-3.5 px-6 rounded-2xl font-bold tracking-normal transition-all duration-300 shadow-md hover:shadow-lg active:scale-[0.98]">
        <svg class="w-4 h-4 text-amber-200 mr-1 translate-y-[-0.5px]" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
        </svg>
        Recibir otra Palabra
      </button>

      <!-- Signature -->
      <div class="text-center text-[10px] text-stone-400 font-medium">
        Presiona para renovar • Dios te bendiga hoy
      </div>
    </footer>

  </div>

  <!-- Toast Notification -->
  <div id="toast" class="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-stone-900 text-stone-100 text-xs font-semibold px-4.5 py-2.5 rounded-xl shadow-xl border border-stone-800 transition-all duration-300 opacity-0 translate-y-2 pointer-events-none flex items-center gap-2">
    <svg class="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    </svg>
    <span id="toast-message">Copiado al portapapeles</span>
  </div>

  <script>
    // EXACTLY 100 biblical verses curated in Spanish
    const verses = [
      { id: 1, text: "Todo lo puedo en Cristo que me fortalece.", reference: "Filipenses 4:13", category: "Fortaleza" },
      { id: 2, text: "Mira que te mando que te esfuerces y seas valiente; no temas ni desmayes, porque Jehová tu Dios estará contigo en dondequiera que vayas.", reference: "Josué 1:9", category: "Fortaleza" },
      { id: 3, text: "Y sabemos que a los que aman a Dios, todas las cosas les ayudan a bien, esto es, a los que conforme a su propósito son llamados.", reference: "Romanos 8:28", category: "Propósito" },
      { id: 4, text: "Porque yo sé los pensamientos que tengo acerca de vosotros, dice Jehová, pensamientos de paz, y no de mal, para daros el fin que esperáis.", reference: "Jeremías 29:11", category: "Esperanza" },
      { id: 5, text: "Jehová es mi pastor; nada me faltará.", reference: "Salmo 23:1", category: "Fe" },
      { id: 6, text: "No temas, porque yo estoy contigo; no desmayes, porque yo soy tu Dios que te esfuerzo; siempre te ayudaré, siempre te sustentaré con la diestra de mi justicia.", reference: "Isaías 41:10", category: "Fortaleza" },
      { id: 7, text: "Venid a mí todos los que estáis trabajados y cargados, y yo os haré descansar.", reference: "Mateo 11:28", category: "Paz" },
      { id: 8, text: "Alzaré mis ojos a los montes; ¿de dónde vendrá mi socorro? Mi socorro viene de Jehová, que hizo los cielos y la tierra.", reference: "Salmo 121:1-2", category: "Fe" },
      { id: 9, text: "Porque no nos ha dado Dios espíritu de cobardía, sino de poder, de amor y de dominio propio.", reference: "2 Timoteo 1:7", category: "Fortaleza" },
      { id: 10, text: "Fíate de Jehová de todo tu corazón, y no te apoyes en tu propia prudencia. Reconócelo en todos tus caminos, y él enderezará tus veredas.", reference: "Proverbios 3:5-6", category: "Fe" },
      { id: 11, text: "Y el Dios de esperanza os llene de todo gozo y paz en el creer, para que abundéis en esperanza por el poder del Espíritu Santo.", reference: "Romanos 15:13", category: "Esperanza" },
      { id: 12, text: "Dios es nuestro amparo y fortaleza, nuestro pronto auxilio en las tribulaciones.", reference: "Salmo 46:1", category: "Fortaleza" },
      { id: 13, text: "Él da esfuerzo al cansado, y multiplica las fuerzas al que no tiene ningunas.", reference: "Isaías 40:29", category: "Fortaleza" },
      { id: 14, text: "Pero los que esperan a Jehová tendrán nuevas fuerzas; levantarán alas como las águilas; correrán, y no se cansarán; caminarán, y no se fatigarán.", reference: "Isaías 40:31", category: "Esperanza" },
      { id: 15, text: "Jehová es mi luz y mi salvación; ¿de quién temeré? Jehová es la fortaleza de mi vida; ¿de quién he de atemorizarme?", reference: "Salmo 27:1", category: "Fortaleza" },
      { id: 16, text: "Echa sobre Jehová tu carga, y él te sustentará; no dejará para siempre caído al justo.", reference: "Salmo 55:22", category: "Paz" },
      { id: 17, text: "Deléitate asimismo en Jehová, y él te concederá las peticiones de tu corazón.", reference: "Salmo 37:4", category: "Amor" },
      { id: 18, text: "Encomienda a Jehová tu camino, y confía en él; y él hará.", reference: "Salmo 37:5", category: "Fe" },
      { id: 19, text: "Esforzaos y cobrad ánimo; no temáis, ni tengáis miedo de ellos, porque Jehová tu Dios es el que va contigo; no te dejará, ni te desamparará.", reference: "Deuteronomio 31:6", category: "Fortaleza" },
      { id: 20, text: "Es, pues, la fe la certeza de lo que se espera, la convicción de lo que no se ve.", reference: "Hebreos 11:1", category: "Fe" },
      { id: 21, text: "Todas vuestras cosas sean hechas con amor.", reference: "1 Corintios 16:14", category: "Amor" },
      { id: 22, text: "La paz os dejo, mi paz os doy; yo no os la doy como el mundo la da. No se turbe vuestro corazón, ni tenga miedo.", reference: "Juan 14:27", category: "Paz" },
      { id: 23, text: "Claman los justos, y Jehová oye, y los libra de todas sus angustias.", reference: "Salmo 34:17", category: "Fe" },
      { id: 24, text: "Cercano está Jehová a los quebrantados de corazón; y salva a los contritos de espíritu.", reference: "Salmo 34:18", category: "Amor" },
      { id: 25, text: "Echando toda vuestra ansiedad sobre él, porque él tiene cuidado de vosotros.", reference: "1 Pedro 5:7", category: "Paz" },
      { id: 26, text: "¿Qué, pues, diremos a esto? Si Dios es por nosotros, ¿quién contra nosotros?", reference: "Romanos 8:31", category: "Fortaleza" },
      { id: 27, text: "Por lo cual estoy seguro de que ni la muerte, ni la vida, ni los ángeles... nos podrá separar del amor de Dios, que es en Cristo Jesús Señor nuestro.", reference: "Romanos 8:38-39", category: "Amor" },
      { id: 28, text: "Y si alguno de vosotros tiene falta de sabiduría, pídala a Dios, el cual da a todos abundantemente y sin reproche, y le será dada.", reference: "Santiago 1:5", category: "Propósito" },
      { id: 29, text: "Sobre toda cosa guardada, guarda tu corazón; porque de él mana la vida.", reference: "Proverbios 4:23", category: "Propósito" },
      { id: 30, text: "Mas buscad primeramente el reino de Dios y su justicia, y todas estas cosas os serán añadidas.", reference: "Mateo 6:33", category: "Propósito" },
      { id: 31, text: "Así que, no os afanéis por el día de mañana, porque el día de mañana traerá su afán. Basta a cada día su propio mal.", reference: "Mateo 6:34", category: "Paz" },
      { id: 32, text: "Lámpara es a mis pies tu palabra, y lumbre a mi camino.", reference: "Salmo 119:105", category: "Propósito" },
      { id: 33, text: "El que habita al abrigo del Altísimo morará bajo la sombra del Omnipotente. Diré yo a Jehová: Esperanza mía, y castillo mío; mi Dios, en quien confiaré.", reference: "Salmo 91:1-2", category: "Fe" },
      { id: 34, text: "Pues a sus ángeles mandará acerca de ti, que te guarden en todos tus caminos.", reference: "Salmo 91:11", category: "Paz" },
      { id: 35, text: "Por la misericordia de Jehová no hemos sido consumidos, porque nunca decayeron sus misericordias. Nuevas son cada mañana; grande es tu fidelidad.", reference: "Lamentaciones 3:22-23", category: "Esperanza" },
      { id: 36, text: "Este es el día que hizo Jehová; nos gozaremos y alegraremos en él.", reference: "Salmo 118:24", category: "Esperanza" },
      { id: 37, text: "Estas cosas os he hablado para que en mí tengáis paz. En el mundo tendréis aflicción; pero confiad, yo he vencido al mundo.", reference: "Juan 16:33", category: "Paz" },
      { id: 38, text: "Te alabaré; porque formidables, maravillosas son tus obras; estoy maravillado, y mi alma lo sabe muy bien.", reference: "Salmo 139:14", category: "Propósito" },
      { id: 39, text: "Por nada estéis afanosos, sino sean conocidas vuestras peticiones delante de Dios en toda oración y ruego, con acción de gracias. Y la paz de Dios, que sobrepasa todo entendimiento, guardará vuestros corazones.", reference: "Filipenses 4:6-7", category: "Paz" },
      { id: 40, text: "Gustad, y ved que es bueno Jehová; dichoso el hombre que confía en él.", reference: "Salmo 34:8", category: "Fe" },
      { id: 41, text: "No seas vencido de lo malo, sino vence con el bien el mal.", reference: "Romanos 12:21", category: "Fortaleza" },
      { id: 42, text: "En el amor no hay temor, sino que el perfecto amor echa fuera el temor.", reference: "1 Juan 4:18", category: "Amor" },
      { id: 43, text: "Nosotros le amamos a él, porque él nos amó primero.", reference: "1 Juan 4:19", category: "Amor" },
      { id: 44, text: "No con ejército, ni con fuerza, sino con mi Espíritu, ha dicho Jehová de los ejércitos.", reference: "Zacarías 4:6", category: "Fortaleza" },
      { id: 45, text: "Me mostrarás la senda de la vida; en tu presencia hay plenitud de gozo; delicias a tu diestra para siempre.", reference: "Salmo 16:11", category: "Propósito" },
      { id: 46, text: "Y todo lo que hagáis, hacedlo de corazón, como para el Señor y no para los hombres.", reference: "Colosenses 3:23", category: "Propósito" },
      { id: 47, text: "Porque por gracia sois salvos por medio de la fe; y esto no de vosotros, pues es don de Dios.", reference: "Efesios 2:8", category: "Fe" },
      { id: 48, text: "No tendrá temor de malas noticias; su corazón está firme, confiado en Jehová.", reference: "Salmo 112:7", category: "Fe" },
      { id: 49, text: "Y me ha dicho: Bástate mi gracia; porque mi poder se perfecciona en la debilidad.", reference: "2 Corintios 12:9", category: "Fortaleza" },
      { id: 50, text: "Corramos con paciencia la carrera que tenemos por delante, puestos los ojos en Jesús, el autor y consumador de la fe.", reference: "Hebreos 12:1-2", category: "Fe" },
      { id: 51, text: "No nos cansemos, pues, de hacer el bien; porque a su tiempo segaremos, si no desmayamos.", reference: "Gálatas 6:9", category: "Esperanza" },
      { id: 52, text: "Porque un momento será su furor, pero su favor dura toda la vida. Por la noche durará el lloro, y a la mañana vendrá la alegría.", reference: "Salmo 30:5", category: "Esperanza" },
      { id: 53, text: "Te haré entender, y te enseñaré el camino en que debes andar; sobre ti fijaré mis ojos.", reference: "Salmo 32:8", category: "Propósito" },
      { id: 54, text: "Jehová está en medio de ti, poderoso, él salvará; se gozará sobre ti con alegría, callará de amor, se regocijará sobre ti con cánticos.", reference: "Sofonías 3:17", category: "Amor" },
      { id: 55, text: "Porque nada hay imposible para Dios.", reference: "Lucas 1:37", category: "Fe" },
      { id: 56, text: "Gozosos en la esperanza; sufridos en la tribulación; constantes en la oración.", reference: "Romanos 12:12", category: "Esperanza" },
      { id: 57, text: "Así que, hermanos míos amados, estad firmes y constantes, creciendo en la obra del Señor siempre, sabiendo que vuestro trabajo en el Señor no es en vano.", reference: "1 Corintios 15:58", category: "Propósito" },
      { id: 58, text: "De modo que si alguno está en Cristo, nueva criatura es; las cosas viejas pasaron; he aquí todas son hechas nuevas.", reference: "2 Corintios 5:17", category: "Esperanza" },
      { id: 59, text: "Estad siempre gozosos. Orad sin cesar. Dad gracias en todo, porque esta es la voluntad de Dios para con vosotros en Cristo Jesús.", reference: "1 Tesalonicenses 5:16-18", category: "Fe" },
      { id: 60, text: "Mas yo a Jehová miraré, esperaré al Dios de mi salvación; el Dios mío me oirá.", reference: "Miqueas 7:7", category: "Esperanza" },
      { id: 61, text: "Encomienda a Jehová tus obras, y tus pensamientos serán afirmados.", reference: "Proverbios 16:3", category: "Propósito" },
      { id: 62, text: "Yo soy la vid, vosotros los pámpanos; el que permanece en mí, y yo en él, este lleva mucho fruto; porque separados de mí nada podéis hacer.", reference: "Juan 15:5", category: "Propósito" },
      { id: 63, text: "Porque sol y escudo es Jehová Dios; gracia y gloria dará Jehová. No quitará el bien a los que andan en integridad.", reference: "Salmo 84:11", category: "Propósito" },
      { id: 64, text: "Acercaos a Dios, y él se acercará a vosotros.", reference: "Santiago 4:8", category: "Fe" },
      { id: 65, text: "Aguarda a Jehová; esfuérzate, y aliéntese tu corazón; sí, espera a Jehová.", reference: "Salmo 27:14", category: "Fortaleza" },
      { id: 66, text: "Hijitos míos, no amemos de palabra ni de lengua, sino de hecho y en verdad.", reference: "1 Juan 3:18", category: "Amor" },
      { id: 67, text: "Mantengamos firme, sin fluctuar, la profesión de nuestra esperanza, porque fiel es el que prometió.", reference: "Hebreos 10:23", category: "Esperanza" },
      { id: 68, text: "Él sana a los quebrantados de corazón, y venda sus heridas.", reference: "Salmo 147:3", category: "Amor" },
      { id: 69, text: "Torre fuerte es el nombre de Jehová; a él correrá el justo, y estará levantado.", reference: "Proverbios 18:10", category: "Fortaleza" },
      { id: 70, text: "En mi corazón he guardado tus dichos, para no pecar contra ti.", reference: "Salmo 119:11", category: "Fe" },
      { id: 71, text: "Y ahora permanecen la fe, la esperanza y el amor, estos tres; pero el mayor de ellos es el amor.", reference: "1 Corintios 13:13", category: "Amor" },
      { id: 72, text: "Ninguno tenga en poco tu juventud, sino sé ejemplo de los creyentes en palabra, conducta, amor, espíritu, fe y pureza.", reference: "1 Timoteo 4:12", category: "Propósito" },
      { id: 73, text: "Y he aquí yo estoy con vosotros todos los días, hasta el fin del mundo. Amén.", reference: "Mateo 28:20", category: "Esperanza" },
      { id: 74, text: "Y yo os digo: Pedid, y se os dará; buscad, y hallaréis; llamad, y se os abrirá.", reference: "Lucas 11:9", category: "Fe" },
      { id: 75, text: "Cercano está Jehová a todos los que le invocan, a todos los que le invocan de veras.", reference: "Salmo 145:18", category: "Fe" },
      { id: 76, text: "Justificados, pues, por la fe, tenemos paz para con Dios por medio de nuestro Señor Jesucristo.", reference: "Romanos 5:1", category: "Paz" },
      { id: 77, text: "Antes sed benignos unos con otros, misericordiosos, perdonándoos unos a otros, como Dios también os perdonó a vosotros en Cristo.", reference: "Efesios 4:32", category: "Amor" },
      { id: 78, text: "Y sobre todas estas cosas vestíos de amor, que es el vínculo perfecto.", reference: "Colosenses 3:14", category: "Amor" },
      { id: 79, text: "Jehová es mi fortaleza y mi escudo; en él confió mi corazón, y fui ayudado, por lo que se gozó mi corazón, y con mi cántico le alabaré.", reference: "Salmo 28:7", category: "Fortaleza" },
      { id: 80, text: "No os conforméis a este siglo, sino transformaos por medio de la renovación de vuestro entendimiento, para que comprobéis cuál sea la buena voluntad de Dios.", reference: "Romanos 12:2", category: "Propósito" },
      { id: 81, text: "Toda la Escritura es inspirada por Dios, y útil para enseñar, para redargüir, para corregir, para instruir en justicia.", reference: "2 Timoteo 3:16", category: "Propósito" },
      { id: 82, text: "He aquí, yo estoy a la puerta y llamo; si alguno oye mi voz y abre la puerta, entraré a él, y cenaré con él, y él conmigo.", reference: "Apocalipsis 3:20", category: "Fe" },
      { id: 83, text: "Y Jehová va delante de ti; él estará contigo, no te dejará, ni te desamparará; no temas ni te acobardes.", reference: "Deuteronomio 31:8", category: "Fortaleza" },
      { id: 84, text: "Pero yo y mi casa serviremos a Jehová.", reference: "Josué 24:15", category: "Fe" },
      { id: 85, text: "Así alumbre vuestra luz delante de los hombres, para que vean vuestras buenas obras, y glorifiquen a vuestro Padre que está en los cielos.", reference: "Mateo 5:16", category: "Propósito" },
      { id: 86, text: "Mi Dios, pues, suplirá todo lo que os falte conforme a sus riquezas en gloria en Cristo Jesús.", reference: "Filipenses 4:19", category: "Esperanza" },
      { id: 87, text: "Mas el fruto del Espíritu es amor, gozo, paz, paciencia, benignidad, bondad, fe, mansedumbre, templanza; contra tales cosas no hay ley.", reference: "Gálatas 5:22-23", category: "Amor" },
      { id: 88, text: "Jesucristo es el mismo ayer, y hoy, y por los siglos.", reference: "Hebreos 13:8", category: "Fe" },
      { id: 89, text: "Mucha paz tienen los que aman tu ley, y no hay para ellos tropiezo.", reference: "Salmo 119:165", category: "Paz" },
      { id: 90, text: "Nunca se aparten de ti la misericordia y la verdad; átalas a tu cuello, escríbelas en la tabla de tu corazón.", reference: "Proverbios 3:3", category: "Amor" },
      { id: 91, text: "Por Jehová son ordenados los pasos del hombre, y él aprueba su camino. Cuando el hombre cayere, no quedará postrado, porque Jehová sostiene su mano.", reference: "Salmo 37:23-24", category: "Propósito" },
      { id: 92, text: "Pero recibiréis poder, cuando haya venido sobre vosotros el Espíritu Santo, y me seréis testigos...", reference: "Hechos 1:8", category: "Propósito" },
      { id: 93, text: "Bendice, alma mía, a Jehová, y no olvides ninguno de sus beneficios. Él es quien perdona todas tus iniquidades, el que sana todas tus dolencias.", reference: "Salmo 103:2-3", category: "Amor" },
      { id: 94, text: "El ladrón no viene sino para hurtar y matar y destruir; yo he venido para que tengan vida, y para que la tengan en abundancia.", reference: "Juan 10:10", category: "Esperanza" },
      { id: 95, text: "Tú guardarás en completa paz a aquel cuyo pensamiento en ti persevera; porque en ti ha confiado.", reference: "Isaías 26:3", category: "Paz" },
      { id: 96, text: "Jehová es bueno, fortaleza en el día de la angustia; y conoce a los que en él confían.", reference: "Nahúm 1:7", category: "Fortaleza" },
      { id: 97, text: "Jehová cumplirá su propósito en mí; tu misericordia, oh Jehová, es para siempre; no desampares la obra de tus manos.", reference: "Salmo 138:8", category: "Propósito" },
      { id: 98, text: "Mas vosotros sois linaje escogido, real sacerdocio, nación santa, pueblo adquirido por Dios, para que anunciéis las virtudes...", reference: "1 Pedro 2:9", category: "Propósito" },
      { id: 99, text: "El corazón del hombre piensa su camino; mas Jehová endereza sus pasos.", reference: "Proverbios 16:9", category: "Propósito" },
      { id: 100, text: "Antes, en todas estas cosas somos más que vencedores por medio de aquel que nos amó.", reference: "Romanos 8:37", category: "Amor" },
      { id: 101, text: "Pero fiel es el Señor, que os afirmará y guardará del mal.", reference: "2 Tesalonicenses 3:3", category: "Fe" },
      { id: 102, text: "El Señor de paz os dé siempre paz en toda manera. El Señor sea con todos vosotros.", reference: "2 Tesalonicenses 3:16", category: "Paz" },
      { id: 103, text: "Porque de tal manera amó Dios al mundo, que ha dado a su Hijo unigénito, para que todo aquel que en él cree, no se pierda, mas tenga vida eterna.", reference: "Juan 3:16", category: "Amor" },
      { id: 104, text: "Clama a mí, y yo te responderé, y te enseñaré cosas grandes y ocultas que tú no conoces.", reference: "Jeremías 33:3", category: "Fe" },
      { id: 105, text: "Sean vuestras costumbres sin avaricia, contentos con lo que tenéis ahora; porque él dijo: No te dejará, ni te desamparará.", reference: "Hebreos 13:5", category: "Fortaleza" },
      { id: 106, text: "El amor es sufrido, es benigno; el amor no tiene envidia, el amor no es jactancioso, no se envanece.", reference: "1 Corintios 13:4", category: "Amor" },
      { id: 107, text: "Por tanto, os digo que todo lo que pidiereis orando, creed que lo recibiréis, y os vendrá.", reference: "Marcos 11:24", category: "Fe" },
      { id: 108, text: "Mas a todos los que le recibieron, a los que creen en su nombre, les dio potestad de ser hechos hijos de Dios.", reference: "Juan 1:12", category: "Propósito" },
      { id: 109, text: "La gracia del Señor Jesucristo, el amor de Dios, y la comunión del Espíritu Santo sean con todos vosotros.", reference: "2 Corintios 13:14", category: "Amor" },
      { id: 110, text: "En Dios alabaré su palabra; en Dios he confiado; no temeré; ¿qué puede hacerme el hombre?", reference: "Salmo 56:4", category: "Fe" },
      { id: 111, text: "Por la fe cayeron los muros de Jericó después de rodearlos siete días.", reference: "Hebreos 11:30", category: "Fe" },
      { id: 112, text: "Bienaventurado el hombre que soporta la tentación; porque cuando haya resistido la prueba, recibirá la corona de vida.", reference: "Santiago 1:12", reference: "Santiago 1:12", category: "Fortaleza" },
      { id: 113, text: "Bueno es Jehová para con todos, y sus misericordias sobre todas sus obras.", reference: "Salmo 145:9", category: "Amor" },
      { id: 114, text: "Acerquémonos, pues, confiadamente al trono de la gracia, para alcanzar misericordia y hallar gracia para el oportuno socorro.", reference: "Hebreos 4:16", category: "Esperanza" },
      { id: 115, text: "Mirad cuál amor nos ha dado el Padre, para que seamos llamados hijos de Dios.", reference: "1 Juan 3:1", category: "Amor" },
      { id: 116, text: "No os entristezcáis, porque el gozo de Jehová es vuestra fuerza.", reference: "Nehemías 8:10", category: "Fortaleza" },
      { id: 117, text: "El que va de camino sembrando con llanto, con regocijo volverá trayendo sus gavillas.", reference: "Salmo 126:6", category: "Esperanza" },
      { id: 118, text: "Encomienda al Señor tus pasos; confía en él, y él actuará.", reference: "Salmo 37:5", category: "Fe" },
      { id: 119, text: "Mas gracias sean dadas a Dios, que nos da la victoria por medio de nuestro Señor Jesucristo.", reference: "1 Corintios 15:57", category: "Fortaleza" },
      { id: 120, text: "Porque el Espíritu de Dios no nos hace cobardes. Al contrario, nos da poder, amor y dominio propio.", reference: "2 Timoteo 1:7", category: "Fortaleza" }
    ];

    let currentCategory = 'Todos';
    let currentVerse = null;

    function establecerCategoria(category) {
      currentCategory = category;
      
      // Update active btn style
      const btns = document.querySelectorAll('.cat-btn');
      btns.forEach(btn => {
        if (btn.innerText.includes(category) || (category === 'Todos' && btn.innerText === 'Todos')) {
          btn.className = "cat-btn flex-none px-3.5 py-1.5 rounded-full text-xs font-semibold bg-stone-900 text-white shadow-sm transition-all duration-300";
        } else {
          btn.className = "cat-btn flex-none px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white border border-stone-200 text-stone-600 hover:border-stone-400 transition-all duration-300";
        }
      });

      obtenerVersiculoAleatorio();
    }

    function obtenerVersiculoAleatorio() {
      const card = document.getElementById('verse-card');
      card.style.animation = ''; // Clear inline onload style to allow standard classes
      
      // Gentle exit transition
      card.classList.remove('animate-fade-in-load', 'animate-fade-in', 'opacity-0');
      card.classList.add('scale-[0.98]', 'opacity-40');
      
      setTimeout(() => {
        // Filter verses
        const filtered = currentCategory === 'Todos' 
          ? verses 
          : verses.filter(v => v.category === currentCategory);
        
        // Select random index
        const randIndex = Math.floor(Math.random() * filtered.length);
        currentVerse = filtered[randIndex] || verses[0];

        // Inject content
        document.getElementById('verse-text').innerText = currentVerse.text;
        document.getElementById('verse-ref').innerText = currentVerse.reference;
        
        const catBadge = document.getElementById('verse-category');
        catBadge.innerText = currentVerse.category;
        
        // Dynamic badge color according to category type
        const colors = {
          'Fortaleza': 'bg-red-50 text-red-700 border border-red-100',
          'Esperanza': 'bg-amber-50 text-amber-700 border border-amber-100',
          'Fe': 'bg-indigo-50 text-indigo-700 border border-indigo-100',
          'Amor': 'bg-rose-50 text-rose-700 border border-rose-100',
          'Paz': 'bg-sky-50 text-sky-700 border border-sky-100',
          'Propósito': 'bg-emerald-50 text-emerald-700 border border-emerald-100'
        };
        catBadge.className = "text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider text-[9px] " + (colors[currentVerse.category] || 'bg-stone-100 text-stone-600');

        // Gentle enter transition
        card.classList.remove('scale-[0.98]', 'opacity-40');
        card.classList.add('opacity-0');
        
        // Trigger reflow to restart animation
        void card.offsetWidth;
        
        card.classList.add('animate-fade-in');
      }, 200);
    }

    function copiarVersiculo() {
      if (!currentVerse) return;
      const quoteString = '"' + currentVerse.text + '" – ' + currentVerse.reference;
      
      navigator.clipboard.writeText(quoteString).then(() => {
        mostrarToast("¡Versículo copiado!");
        
        const copyIcon = document.getElementById('copy-icon');
        const checkIcon = document.getElementById('check-icon');
        
        copyIcon.classList.add('hidden');
        checkIcon.classList.remove('hidden');
        
        setTimeout(() => {
          checkIcon.classList.add('hidden');
          copyIcon.classList.remove('hidden');
        }, 2000);
      });
    }

    function cambiarFondo(style) {
      if (style === 'dark') {
        document.body.style.backgroundColor = "#1C1917";
        document.body.style.backgroundImage = "radial-gradient(at 0% 0%, rgba(44, 40, 35, 0.4) 0px, transparent 50%)";
        document.body.classList.add('text-stone-300');
        document.body.classList.remove('text-stone-800');
      }
    }

    function compartirVersiculo() {
      if (!currentVerse) return;
      const quoteText = '"' + currentVerse.text + '" — ' + currentVerse.reference;
      
      if (navigator.share) {
        navigator.share({
          title: 'Palabra de Aliento',
          text: quoteText,
          url: window.location.href
        })
        .catch(console.error);
      } else {
        copiarVersiculo();
        mostrarToast("Copiado (Compartir no disponible en navegador)");
      }
    }

    function mostrarToast(msg) {
      const toast = document.getElementById('toast');
      document.getElementById('toast-message').innerText = msg;
      
      toast.classList.remove('opacity-0', 'translate-y-2', 'pointer-events-none');
      toast.classList.add('opacity-100', 'translate-y-0');
      
      setTimeout(() => {
        toast.classList.remove('opacity-100', 'translate-y-0');
        toast.classList.add('opacity-0', 'translate-y-2', 'pointer-events-none');
      }, 2500);
    }

    // Load first verse on initial boot smoothly
    window.onload = () => {
      // Pick initial random verse directly to avoid flash/delay
      const filtered = verses.filter(v => currentCategory === 'Todos' || v.category === currentCategory);
      const randIndex = Math.floor(Math.random() * filtered.length);
      currentVerse = filtered[randIndex] || verses[0];

      // Inject content immediately
      document.getElementById('verse-text').innerText = currentVerse.text;
      document.getElementById('verse-ref').innerText = currentVerse.reference;
      
      const catBadge = document.getElementById('verse-category');
      catBadge.innerText = currentVerse.category;
      
      const colors = {
        'Fortaleza': 'bg-red-50 text-red-700 border border-red-100',
        'Esperanza': 'bg-amber-50 text-amber-700 border border-amber-100',
        'Fe': 'bg-indigo-50 text-indigo-700 border border-indigo-100',
        'Amor': 'bg-rose-50 text-rose-700 border border-rose-100',
        'Paz': 'bg-sky-50 text-sky-700 border border-sky-100',
        'Propósito': 'bg-emerald-50 text-emerald-700 border border-emerald-100'
      };
      catBadge.className = "text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider text-[9px] " + (colors[currentVerse.category] || 'bg-stone-100 text-stone-600');

      // Now apply the clean fade-in animation over 1.5 seconds!
      const card = document.getElementById('verse-card');
      card.classList.remove('opacity-0');
      card.classList.add('animate-fade-in-load');
    };
  </script>
</body>
</html>
`;
