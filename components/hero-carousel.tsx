"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, MessageCircle } from "lucide-react"
import Image from "next/image"

const carouselData = [
  {
    image: "/fresh-produce-display.png",
    title: "Frutas y Verduras Frescas",
    subtitle: "Directamente del campo a tu mesa",
    description:
      "Productos frescos seleccionados diariamente para garantizar la mejor calidad y sabor para tu familia.",
  },
  {
    image: "/dairy-products-milk-cheese.png",
    title: "Lácteos de Primera Calidad",
    subtitle: "Nutrición y sabor en cada producto",
    description: "Leche fresca, quesos artesanales y yogurts naturales de las mejores marcas y productores locales.",
  },
  {
    image: "/fresh-meat-cold-cuts.png",
    title: "Carnes y Embutidos Frescos",
    subtitle: "Cortes selectos y embutidos artesanales",
    description: "Carnes frescas de primera calidad y embutidos tradicionales preparados con las mejores técnicas.",
  },
  {
    image: "/grocery-store-pantry.png",
    title: "Abarrotes y Despensa Completa",
    subtitle: "Todo lo que necesitas en un solo lugar",
    description: "Productos de despensa, conservas, granos y todo lo esencial para tu hogar a los mejores precios.",
  },
]

export default function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [imagesLoaded, setImagesLoaded] = useState(false)

  useEffect(() => {
    const preloadImages = async () => {
      const imagePromises = carouselData.map((item) => {
        return new Promise((resolve, reject) => {
          const img = new window.Image()
          img.onload = resolve
          img.onerror = reject
          img.src = item.image
        })
      })

      try {
        await Promise.all(imagePromises)
        setImagesLoaded(true)
      } catch (error) {
        console.error("Error preloading images:", error)
        setImagesLoaded(true) // Continue even if some images fail
      }
    }

    preloadImages()
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselData.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselData.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + carouselData.length) % carouselData.length)
  }

  const currentData = carouselData[currentSlide]

  const handleWhatsAppContact = () => {
    const message = encodeURIComponent(
      "¡Hola! Vi su página web y me interesa conocer más sobre sus productos frescos. ¿Podrían ayudarme?",
    )
    const whatsappUrl = `https://wa.me/51934498803?text=${message}`
    window.open(whatsappUrl, "_blank")
  }

  if (!imagesLoaded) {
    return (
      <section className="relative h-[70vh] sm:h-[80vh] min-h-[500px] sm:min-h-[700px] overflow-hidden bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center">
        <div className="text-center text-white">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-xl font-mono">Cargando experiencia...</p>
        </div>
      </section>
    )
  }

  return (
    <section className="relative h-[70vh] sm:h-[80vh] min-h-[500px] sm:min-h-[700px] overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <Image
          src={currentData.image || "/placeholder.svg"}
          alt={currentData.title}
          fill
          className="object-cover transition-all duration-1000 ease-in-out"
          key={currentSlide}
          priority
          quality={90}
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-accent/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
        <div className="max-w-4xl text-white">
          <h1
            key={`title-${currentSlide}`}
            className="font-mono text-3xl sm:text-4xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6 transition-all duration-700 ease-in-out animate-fade-in-up tracking-wider leading-tight text-shadow-professional uppercase"
          >
            {currentData.title}
          </h1>
          <h2
            key={`subtitle-${currentSlide}`}
            className="font-sans text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-light mb-6 sm:mb-8 text-accent-foreground transition-all duration-700 ease-in-out delay-100 animate-fade-in-up tracking-widest leading-relaxed text-shadow-elegant"
          >
            {currentData.subtitle}
          </h2>
          <p
            key={`description-${currentSlide}`}
            className="font-sans text-base sm:text-lg lg:text-xl mb-8 sm:mb-10 leading-relaxed transition-all duration-700 ease-in-out delay-200 animate-fade-in-up max-w-2xl font-light tracking-wide text-shadow-soft"
          >
            {currentData.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 transition-all duration-700 ease-in-out delay-300 animate-fade-in-up">
            <Button
              size="lg"
              className="gradient-primary hover:opacity-90 text-white font-mono font-bold px-6 sm:px-10 py-3 sm:py-4 text-base sm:text-lg shadow-elegant hover:shadow-2xl transition-all duration-300 hover:scale-105 tracking-widest uppercase"
            >
              Ver Productos
            </Button>
            <Button
              size="lg"
              onClick={handleWhatsAppContact}
              className="bg-green-600 hover:bg-green-700 text-white font-mono font-bold px-6 sm:px-10 py-3 sm:py-4 text-base sm:text-lg shadow-elegant hover:shadow-2xl transition-all duration-300 hover:scale-105 tracking-widest uppercase"
            >
              <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6 mr-2 sm:mr-3" />
              Contactar WhatsApp
            </Button>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 glass-effect rounded-full p-2 sm:p-4 hover:bg-white/20 transition-all duration-300 hover:scale-110"
      >
        <ChevronLeft className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 glass-effect rounded-full p-2 sm:p-4 hover:bg-white/20 transition-all duration-300 hover:scale-110"
      >
        <ChevronRight className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2 sm:gap-4">
        {carouselData.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 sm:w-4 sm:h-4 rounded-full transition-all duration-300 ${
              index === currentSlide ? "bg-white scale-125 shadow-lg" : "bg-white/60 hover:bg-white/80 hover:scale-110"
            }`}
          />
        ))}
      </div>
    </section>
  )
}
