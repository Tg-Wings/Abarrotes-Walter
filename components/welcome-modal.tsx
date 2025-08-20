"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { X, ShoppingCart, Smartphone, Clock, Award } from "lucide-react"

export default function WelcomeModal() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    // Mostrar modal después de un breve delay
    const timer = setTimeout(() => {
      const hasVisited = localStorage.getItem("abarrotes-walter-visited")
      if (!hasVisited) {
        setIsOpen(true)
      }
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  const handleClose = () => {
    setIsOpen(false)
    localStorage.setItem("abarrotes-walter-visited", "true")
  }

  const handleExplore = () => {
    setIsOpen(false)
    localStorage.setItem("abarrotes-walter-visited", "true")
    // Scroll suave a la sección de productos
    const productsSection = document.getElementById("productos")
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div
        className="relative bg-white rounded-2xl shadow-2xl w-full mx-4 overflow-hidden animate-fade-in-up
                      max-w-md 
                      md:max-w-md md:w-full
                      max-h-[90vh] md:max-h-none overflow-y-auto md:overflow-y-visible"
      >
        {/* Header con gradiente */}
        <div className="gradient-primary p-4 md:p-6 text-white text-center relative">
          <button
            onClick={handleClose}
            className="absolute top-3 right-3 md:top-4 md:right-4 p-2 hover:bg-white/20 rounded-full transition-colors"
          >
            <X className="h-4 w-4 md:h-5 md:w-5" />
          </button>
          <div className="mb-3 md:mb-4">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-2 md:mb-3">
              <ShoppingCart className="h-6 w-6 md:h-8 md:w-8 text-white" />
            </div>
            <h2 className="text-xl md:text-2xl font-mono font-bold tracking-wider uppercase">¡Bienvenido!</h2>
            <p className="text-base md:text-lg font-sans tracking-wide opacity-90">Abarrotes Walter</p>
          </div>
        </div>

        {/* Contenido */}
        <div className="p-4 md:p-6">
          <div className="text-center mb-4 md:mb-6">
            <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2 md:mb-3">Tu tienda de confianza</h3>
            <p className="text-sm md:text-base text-gray-600 leading-relaxed">
              Productos frescos, calidad garantizada y el mejor servicio para tu familia.
            </p>
          </div>

          {/* Características */}
          <div className="grid grid-cols-2 gap-3 md:gap-4 mb-4 md:mb-6">
            <div className="text-center p-2 md:p-3 bg-gray-50 rounded-lg">
              <Clock className="h-5 w-5 md:h-6 md:w-6 text-primary mx-auto mb-1 md:mb-2" />
              <p className="text-xs md:text-sm font-medium text-gray-700">Entrega Rápida</p>
            </div>
            <div className="text-center p-2 md:p-3 bg-gray-50 rounded-lg">
              <Award className="h-5 w-5 md:h-6 md:w-6 text-primary mx-auto mb-1 md:mb-2" />
              <p className="text-xs md:text-sm font-medium text-gray-700">Calidad Premium</p>
            </div>
            <div className="text-center p-2 md:p-3 bg-gray-50 rounded-lg">
              <Smartphone className="h-5 w-5 md:h-6 md:w-6 text-primary mx-auto mb-1 md:mb-2" />
              <p className="text-xs md:text-sm font-medium text-gray-700">Pedidos WhatsApp</p>
            </div>
            <div className="text-center p-2 md:p-3 bg-gray-50 rounded-lg">
              <ShoppingCart className="h-5 w-5 md:h-6 md:w-6 text-primary mx-auto mb-1 md:mb-2" />
              <p className="text-xs md:text-sm font-medium text-gray-700">Carrito Fácil</p>
            </div>
          </div>

          {/* Botones */}
          <div className="flex flex-col md:flex-row gap-2 md:gap-3">
            <Button
              onClick={handleExplore}
              className="flex-1 gradient-primary text-white font-mono font-bold tracking-wider uppercase text-sm md:text-base py-2 md:py-3"
            >
              Explorar Productos
            </Button>
            <Button
              onClick={handleClose}
              variant="outline"
              className="md:px-6 font-mono tracking-wider bg-transparent text-sm md:text-base py-2 md:py-3"
            >
              Cerrar
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
