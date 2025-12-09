import { Tab, TabGroup, TabList, TabPanel, TabPanels } from '@headlessui/react'

const categories = {
  'Origen': {
    title: 'Desde Minas',
    content: 'Conspiración Majorana es uno de esos proyectos que aparecen de forma inesperada y obligan a prestar atención. Nacido en la ciudad de Minas-Lavalleja, Uruguay, el grupo se mueve con una libertad creativa poco común en la escena local. No buscan encajar ni representar un único sonido. Su apuesta es otra: contar historias. Y hacerlo con la intensidad que cada historia exija.'
  },
  'Sonido': {
    title: 'Laboratorio Sonoro',
    content: 'Su música funciona como un laboratorio sonoro donde conviven guitarras de fibra hard rock, pulsos electrónicos con vocación dance, pasajes densos, explosiones rítmicas y atmósferas que mutan sin pedir disculpas. No hay un “estilo” que los defina, pero sí una actitud: cada canción es un mundo narrativo que pide su propio lenguaje, y la banda se lo concede.'
  },
  'Filosofía': {
    title: 'Ambición y Honestidad',
    content: 'Lo más interesante de Conspiración Majorana es esa mezcla de ambición y honestidad. No buscan fórmulas ni camuflan sus influencias, pero tampoco se dejan gobernar por ellas. Prefieren seguir la historia antes que la etiqueta. Por eso sus temas avanzan como pequeños relatos sonoros, con personajes, conflictos, climas y giros que sorprenden al oyente atento.'
  },
  'Visión': {
    title: 'Construyendo Escena',
    content: 'En un panorama donde muchas bandas optan por lo seguro, Conspiración Majorana se posiciona desde otro lugar: el de quienes todavía creen que la música es un territorio para experimentar, para abrir puertas y, sobre todo, para hablar de lo que importa. Si algo queda claro después de escucharlos es que no están participando de una escena: están construyendo la suya.'
  }
}

function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

export default function Bio() {
  return (
    <div id="bio" className="bg-zinc-900 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center mb-16">
          <h2 className="text-base font-semibold leading-7 text-red-500 uppercase tracking-widest">Biografía</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Más que una banda, una narrativa.
          </p>
        </div>

        <div className="w-full max-w-4xl mx-auto px-2 sm:px-0">
          <TabGroup>
            <TabList className="flex space-x-1 rounded-xl bg-zinc-800/50 p-1">
              {Object.keys(categories).map((category) => (
                <Tab
                  key={category}
                  className={({ selected }) =>
                    classNames(
                      'w-full rounded-lg py-2.5 text-sm font-medium leading-5',
                      'ring-white ring-opacity-60 ring-offset-2 ring-offset-zinc-800 focus:outline-none focus:ring-2',
                      selected
                        ? 'bg-white text-zinc-900 shadow'
                        : 'text-zinc-400 hover:bg-white/[0.12] hover:text-white'
                    )
                  }
                >
                  {category}
                </Tab>
              ))}
            </TabList>
            <TabPanels className="mt-2">
              {Object.values(categories).map((post, idx) => (
                <TabPanel
                  key={idx}
                  className={classNames(
                    'rounded-xl bg-zinc-800 p-10 ring-white ring-opacity-60 ring-offset-2 ring-offset-zinc-800 focus:outline-none focus:ring-2',
                    'transition-all duration-500 ease-in-out'
                  )}
                >
                  <h3 className="text-2xl font-bold text-white mb-4">{post.title}</h3>
                  <p className="text-lg text-zinc-300 leading-relaxed">
                    {post.content}
                  </p>
                </TabPanel>
              ))}
            </TabPanels>
          </TabGroup>
        </div>
      </div>
    </div>
  )
}
