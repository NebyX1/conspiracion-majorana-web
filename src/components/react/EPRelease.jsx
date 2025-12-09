import { Transition } from '@headlessui/react'
import { useState } from 'react'

export default function EPRelease({ coverImage, spotifyLogo, youtubeMusicLogo }) {
  const [isShowing, setIsShowing] = useState(true)

  return (
    <div className="bg-zinc-950 py-24 sm:py-32 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
         <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-900/20 rounded-full blur-3xl mix-blend-screen" />
         <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-zinc-800/20 rounded-full blur-3xl mix-blend-screen" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 lg:mx-0 lg:max-w-none lg:grid-cols-2 lg:items-center">
            
            {/* Cover Art */}
            <div className="relative">
                <div className="relative aspect-square overflow-hidden rounded-xl shadow-2xl shadow-red-900/20 border border-zinc-800 group">
                    <img 
                        src={coverImage} 
                        alt="No es otra noche más - EP Cover" 
                        className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                {/* Decorative ring */}
                <div className="absolute -inset-4 rounded-xl border border-zinc-800/50 -z-10 rotate-3" />
                <div className="absolute -inset-4 rounded-xl border border-red-900/20 -z-20 -rotate-2" />
            </div>

            {/* Content */}
            <div className="lg:pl-8">
                <h2 className="text-base font-semibold leading-7 text-red-500 uppercase tracking-widest mb-2">Nuevo Lanzamiento</h2>
                <h3 className="text-4xl font-bold tracking-tight text-white sm:text-5xl mb-6">
                    No es otra noche más
                </h3>
                <p className="text-lg leading-8 text-zinc-300 mb-8">
                    Nuestro primer EP ya está disponible en todas las plataformas digitales. 
                    Una colección de historias sonoras que definen nuestra evolución. 
                    Escúchalo ahora y sumérgete en el universo de Conspiración Majorana.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                    <a 
                        href="https://open.spotify.com/intl-es/album/5FXIwCgjtqQk12f7TP9tNA" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="group flex items-center justify-center gap-3 rounded-lg bg-[#ffffff] px-6 py-4 text-sm font-bold text-black transition-all hover:bg-[#1ed760] hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#1DB954] focus:ring-offset-2 focus:ring-offset-zinc-900"
                    >
                        <img src={spotifyLogo} alt="Spotify" className="h-12 w-12" />
                        <span className="uppercase tracking-wider">Escuchar en Spotify</span>
                    </a>

                    <a 
                        href="https://music.youtube.com/playlist?list=OLAK5uy_nH2esis5NsTztSP8D5x1r1c1bD_10NRzY" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="group flex items-center justify-center gap-3 rounded-lg bg-white px-6 py-4 text-sm font-bold text-black transition-all hover:bg-zinc-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-zinc-900"
                    >
                        <img src={youtubeMusicLogo} alt="YouTube Music" className="h-12 w-12" />
                        <span className="uppercase tracking-wider">YouTube Music</span>
                    </a>
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}
