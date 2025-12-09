import logo from '../../images/Logo.png'

export default function Footer() {
    return (
      <footer className="bg-zinc-950 text-white py-12 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <img src={logo.src} alt="Conspiración Majorana" className="h-12 sm:h-14 w-auto mb-2" />
            <p className="text-zinc-500 text-sm">© {new Date().getFullYear()} Todos los derechos reservados.</p>
          </div>
          <div className="flex space-x-6">
            <a href="#" className="text-zinc-400 hover:text-white transition-colors">Instagram</a>
            <a href="#" className="text-zinc-400 hover:text-white transition-colors">Spotify</a>
            <a href="#" className="text-zinc-400 hover:text-white transition-colors">YouTube</a>
          </div>
        </div>
      </footer>
    )
  }
