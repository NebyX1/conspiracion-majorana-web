import { Popover, PopoverButton, PopoverPanel, Transition } from '@headlessui/react'
import { Fragment } from 'react'
import logo from '../../images/Logo.png'

const navigation = [
  { name: 'Inicio', href: '#hero' },
  { name: 'Bio', href: '#bio' },
  { name: 'Integrantes', href: '#members' },
  { name: 'Contacto', href: '#contact' },
]

export default function Navbar() {
  return (
    <Popover className="fixed w-full z-50 bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex justify-start lg:w-0 lg:flex-1">
            <a href="#" className="flex items-center">
              <img src={logo.src} alt="Conspiración Majorana" className="h-12 w-auto sm:h-14 lg:h-16" />
            </a>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-10">
            {navigation.map((item) => (
              <a key={item.name} href={item.href} className="text-base font-medium text-zinc-300 hover:text-white transition-colors">
                {item.name}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="-mr-2 -my-2 md:hidden">
            <PopoverButton className="bg-zinc-900 rounded-md p-2 inline-flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-red-600">
              <span className="sr-only">Abrir menú</span>
              <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </PopoverButton>
          </div>
        </div>
      </div>

      <Transition
        as={Fragment}
        enter="duration-200 ease-out"
        enterFrom="opacity-0 scale-95"
        enterTo="opacity-100 scale-100"
        leave="duration-100 ease-in"
        leaveFrom="opacity-100 scale-100"
        leaveTo="opacity-0 scale-95"
      >
        <PopoverPanel focus className="absolute top-0 inset-x-0 p-2 transition transform origin-top-right md:hidden">
          <div className="rounded-lg shadow-lg ring-1 ring-black ring-opacity-5 bg-zinc-900 divide-y-2 divide-zinc-800">
            <div className="pt-5 pb-6 px-5">
              <div className="flex items-center justify-between">
                <div>
                   <span className="text-xl font-bold text-white">CM</span>
                </div>
                <div className="-mr-2">
                  <PopoverButton className="bg-zinc-900 rounded-md p-2 inline-flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-red-600">
                    <span className="sr-only">Cerrar menú</span>
                    <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </PopoverButton>
                </div>
              </div>
              <div className="mt-6">
                <nav className="grid gap-y-8">
                  {navigation.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      className="-m-3 p-3 flex items-center rounded-md hover:bg-zinc-800"
                    >
                      <span className="ml-3 text-base font-medium text-white">
                        {item.name}
                      </span>
                    </a>
                  ))}
                </nav>
              </div>
            </div>
          </div>
        </PopoverPanel>
      </Transition>
    </Popover>
  )
}
