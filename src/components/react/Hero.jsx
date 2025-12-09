import logo from '../../images/Logo.png'

export default function Hero() {
    return (
      <div id="hero" className="relative bg-zinc-950 overflow-hidden h-screen flex items-center justify-center">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-zinc-950 mix-blend-multiply" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-zinc-800/30 via-zinc-950 to-zinc-950" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <img src={logo.src} alt="Conspiración Majorana" className="h-24 sm:h-32 md:h-40 lg:h-48 mx-auto mb-6 drop-shadow-2xl object-contain" />
          <p className="text-base sm:text-lg md:text-xl text-zinc-400">Rock / Hard Rock / Alternativo desde Minas, Uruguay.</p>
          <div className="mt-10 max-w-sm mx-auto sm:max-w-none sm:flex sm:justify-center">
            <a href="#bio" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-none text-black bg-white hover:bg-zinc-200 md:py-4 md:text-lg md:px-10 transition-all uppercase tracking-widest">
              Descubrir
            </a>
          </div>
        </div>
      </div>
    )
  }
