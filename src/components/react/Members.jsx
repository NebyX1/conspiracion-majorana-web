export default function Members({ members }) {
    return (
      <div id="members" className="bg-zinc-950 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center mb-16">
            <h2 className="text-base font-semibold leading-7 text-red-500 uppercase tracking-widest">La Banda</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Miembros Activos
            </p>
          </div>
          
          <ul role="list" className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-3">
            {members.map((member) => (
              <li key={member.name} className="group">
                <div className="relative overflow-hidden rounded-2xl bg-zinc-800 aspect-[3/4]">
                    <img 
                        className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-110 group-hover:opacity-75" 
                        src={member.imageUrl} 
                        alt={member.name} 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/40 to-transparent opacity-80" />
                    <div className="absolute bottom-0 left-0 p-6">
                        <h3 className="text-lg font-bold leading-7 tracking-tight text-white">{member.name}</h3>
                        <p className="text-sm font-semibold leading-6 text-red-400 uppercase tracking-wider">{member.role}</p>
                    </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    )
  }
