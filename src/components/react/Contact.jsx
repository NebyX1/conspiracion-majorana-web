import { useState } from 'react'
import { Dialog, DialogPanel, DialogTitle, Transition, TransitionChild } from '@headlessui/react'

export default function Contact({ managerImage }) {
  let [isOpen, setIsOpen] = useState(false)

  function closeModal() {
    setIsOpen(false)
  }

  function openModal() {
    setIsOpen(true)
  }

  return (
    <div id="contact" className="bg-zinc-900 py-24 sm:py-32 border-t border-zinc-800">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl mb-8">Contacto & Management</h2>
        
        <div className="flex flex-col items-center justify-center">
            <div className="relative w-48 h-48 rounded-full overflow-hidden border-4 border-zinc-700 mb-6">
                <img src={managerImage} alt="Horacio Casanova" className="w-full h-full object-cover" />
            </div>
            <h3 className="text-xl font-bold text-white">Horacio Casanova</h3>
            <p className="text-zinc-400 mb-8">Manager</p>

            <button
            type="button"
            onClick={openModal}
            className="rounded-md bg-red-600 px-6 py-3 text-sm font-medium text-white hover:bg-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-opacity-75 uppercase tracking-widest transition-colors"
            >
            Contactar Ahora
            </button>
        </div>
      </div>

      <Transition appear show={isOpen} as="div">
        <Dialog as="div" className="relative z-50" onClose={closeModal}>
          <TransitionChild
            as="div"
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black bg-opacity-75 backdrop-blur-sm" />
          </TransitionChild>

          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4 text-center">
              <TransitionChild
                as="div"
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <DialogPanel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-zinc-800 p-6 text-left align-middle shadow-xl transition-all border border-zinc-700">
                  <DialogTitle
                    as="h3"
                    className="text-lg font-medium leading-6 text-white"
                  >
                    Información de Contacto
                  </DialogTitle>
                  <div className="mt-4 space-y-4">
                    <p className="text-sm text-zinc-300">
                      Para contrataciones, prensa o consultas generales, por favor contacta a nuestro equipo de management.
                    </p>
                    
                    <div className="bg-zinc-900 p-4 rounded-lg">
                        <p className="text-zinc-400 text-xs uppercase tracking-wider mb-1">Email</p>
                        <a href="mailto:management@conspiracionmajorana.uy" className="text-red-400 hover:text-red-300">management@conspiracionmajorana.uy</a>
                    </div>

                    <div className="bg-zinc-900 p-4 rounded-lg">
                        <p className="text-zinc-400 text-xs uppercase tracking-wider mb-1">Teléfono</p>
                        <a href="tel:+59899123456" className="text-white hover:text-zinc-300">+598 99 123 456</a>
                    </div>
                  </div>

                  <div className="mt-6">
                    <button
                      type="button"
                      className="inline-flex justify-center rounded-md border border-transparent bg-zinc-700 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
                      onClick={closeModal}
                    >
                      Cerrar
                    </button>
                  </div>
                </DialogPanel>
              </TransitionChild>
            </div>
          </div>
        </Dialog>
      </Transition>
    </div>
  )
}
