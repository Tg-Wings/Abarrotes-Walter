"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  MapPin,
  Phone,
  Clock,
  Star,
  ShoppingCart,
  Users,
  Leaf,
  MessageCircle,
  Home,
  Package,
  Info,
  Mail,
} from "lucide-react"
import HeroCarousel from "@/components/hero-carousel"
import ProductCatalog from "@/components/product-catalog"
import CartDrawer from "@/components/cart-drawer"
import WhatsAppFloat from "@/components/whatsapp-float"
import WelcomeModal from "@/components/welcome-modal"
import PWAInstallPrompt from "@/components/pwa-install-prompt"
import { useState, useEffect } from "react"

export default function HomePage() {
  const [currentSection, setCurrentSection] = useState("inicio")

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js")
        .then((registration) => {
          console.log("Service Worker registrado exitosamente:", registration)
        })
        .catch((error) => {
          console.log("Error al registrar Service Worker:", error)
        })
    }
  }, [])

  const handleWhatsAppContact = () => {
    const message = encodeURIComponent(
      "¡Hola! Me gustaría obtener más información sobre Abarrotes Walter. ¿Podrían ayudarme?",
    )
    const whatsappUrl = `https://wa.me/51934498803?text=${message}`
    window.open(whatsappUrl, "_blank")
  }

  const handleWhatsAppQuestions = () => {
    const message = encodeURIComponent(
      "¡Hola! Tengo algunas preguntas sobre sus productos y servicios. ¿Podrían ayudarme?",
    )
    const whatsappUrl = `https://wa.me/51934498803?text=${message}`
    window.open(whatsappUrl, "_blank")
  }

  const navigateToSection = (section: string) => {
    setCurrentSection(section)
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }, 100)
  }

  const renderCurrentSection = () => {
    switch (currentSection) {
      case "inicio":
        return (
          <>
            {/* Hero Section */}
            <HeroCarousel />

            {/* Features Section */}
            <section className="section-padding bg-gradient-to-br from-muted/30 to-card/50">
              <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12 sm:mb-16 lg:mb-20 animate-fade-in-up">
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6 text-gradient">
                    ¿Por Qué Elegirnos?
                  </h3>
                  <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
                    Más de 20 años de experiencia nos respaldan como la tienda de confianza de la comunidad
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-12">
                  {[
                    {
                      icon: Leaf,
                      title: "Productos Frescos",
                      description:
                        "Frutas, verduras y productos lácteos frescos todos los días, seleccionados cuidadosamente",
                      delay: "0ms",
                    },
                    {
                      icon: Users,
                      title: "Atención Familiar",
                      description: "Servicio personalizado que te hace sentir como en casa, conocemos a cada cliente",
                      delay: "200ms",
                    },
                    {
                      icon: Star,
                      title: "Mejores Precios",
                      description: "Precios justos y ofertas especiales para nuestros clientes más fieles",
                      delay: "400ms",
                    },
                  ].map((feature, index) => (
                    <Card
                      key={index}
                      className="text-center hover:shadow-elegant transition-all duration-500 hover:-translate-y-2 border-0 shadow-soft animate-scale-in group"
                      style={{ animationDelay: feature.delay }}
                    >
                      <CardHeader className="pb-4">
                        <div className="bg-gradient-to-br from-primary/10 to-accent/10 w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-2xl mx-auto mb-4 sm:mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <feature.icon className="h-8 w-8 sm:h-10 sm:w-10 lg:h-12 lg:w-12 text-primary" />
                        </div>
                        <CardTitle className="text-lg sm:text-xl lg:text-2xl font-bold">{feature.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm sm:text-base text-muted-foreground">{feature.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </section>

            {/* Call to Action */}
            <section className="section-padding bg-gradient-to-br from-primary/5 to-accent/5">
              <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6 text-gradient">
                  ¿Listo para Comprar?
                </h3>
                <p className="text-base sm:text-lg lg:text-xl text-muted-foreground mb-6 sm:mb-8 max-w-2xl mx-auto">
                  Explora nuestro catálogo completo de productos frescos y de calidad
                </p>
                <Button
                  onClick={() => navigateToSection("productos")}
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-elegant hover:shadow-2xl transition-all duration-300 hover:scale-105 text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4"
                >
                  <ShoppingCart className="h-5 w-5 sm:h-6 sm:w-6 mr-2 sm:mr-3" />
                  Ver Productos
                </Button>
              </div>
            </section>
          </>
        )
      case "productos":
        return <ProductCatalog />
      case "nosotros":
        return (
          <section className="section-padding bg-gradient-to-br from-muted/30 to-card/50 min-h-screen">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12 sm:mb-16 animate-fade-in-up">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 text-gradient">
                  Nuestra Historia
                </h2>
                <p className="text-lg sm:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto">
                  Más de 20 años sirviendo a nuestra comunidad con amor y dedicación
                </p>
              </div>

              <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center mb-16">
                <div className="animate-fade-in-left">
                  <h3 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">Abarrotes Walter</h3>
                  <p className="text-base sm:text-lg text-muted-foreground mb-4 sm:mb-6">
                    Desde 2004, hemos sido el corazón de nuestra comunidad, ofreciendo productos frescos y de calidad
                    con el trato familiar que nos caracteriza. Comenzamos como un pequeño negocio familiar y hemos
                    crecido gracias a la confianza de nuestros clientes.
                  </p>
                  <p className="text-base sm:text-lg text-muted-foreground mb-6 sm:mb-8">
                    Nuestra misión es brindar productos de la mejor calidad a precios justos, manteniendo siempre el
                    trato personalizado que hace la diferencia. Conocemos a cada cliente por su nombre y sus
                    preferencias, porque para nosotros no son solo compradores, son parte de nuestra gran familia.
                  </p>
                </div>
                <div className="animate-fade-in-right">
                  <img
                    src="/family-grocery-store.png"
                    alt="Familia trabajando en la tienda"
                    className="rounded-2xl shadow-elegant w-full h-64 sm:h-80 lg:h-96 object-cover"
                  />
                </div>
              </div>

              {/* Testimonials Section */}
              <div className="text-center mb-12 sm:mb-16">
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 text-gradient">
                  Lo Que Dicen Nuestros Clientes
                </h3>
                <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto">
                  La satisfacción de nuestros clientes es nuestro mayor orgullo
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {[
                  {
                    name: "María González",
                    text: "Siempre encuentro productos frescos y el trato es excelente. Es como una segunda familia.",
                    delay: "0ms",
                  },
                  {
                    name: "Carlos Rodríguez",
                    text: "Los mejores precios del barrio y la calidad nunca decepciona. Muy recomendado.",
                    delay: "200ms",
                  },
                  {
                    name: "Ana Martínez",
                    text: "Llevo años comprando aquí. La atención personalizada hace la diferencia.",
                    delay: "400ms",
                  },
                ].map((testimonial, index) => (
                  <Card
                    key={index}
                    className="hover:shadow-elegant transition-all duration-500 hover:-translate-y-1 border-0 shadow-soft animate-fade-in-up"
                    style={{ animationDelay: testimonial.delay }}
                  >
                    <CardHeader>
                      <div className="flex items-center gap-2 mb-4 justify-center sm:justify-start">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 sm:h-5 sm:w-5 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <CardTitle className="text-lg sm:text-xl">{testimonial.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm sm:text-base text-muted-foreground italic">"{testimonial.text}"</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        )
      case "contacto":
        return (
          <section className="section-padding gradient-primary text-primary-foreground relative overflow-hidden min-h-screen">
            <div className="absolute inset-0 bg-black/10"></div>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="text-center mb-12 sm:mb-16 animate-fade-in-up">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">Contáctanos</h2>
                <p className="text-lg sm:text-xl lg:text-2xl opacity-90 max-w-3xl mx-auto">
                  Estamos aquí para servirte. Visítanos o contáctanos por WhatsApp
                </p>
              </div>

              <div className="grid lg:grid-cols-2 gap-12 sm:gap-16 items-center">
                <div className="animate-fade-in-left">
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 sm:mb-8">Visítanos Hoy</h3>
                  <div className="space-y-6 sm:space-y-8">
                    <div className="flex items-center gap-4 text-base sm:text-lg lg:text-xl">
                      <div className="bg-white/20 p-3 rounded-lg backdrop-blur-sm">
                        <MapPin className="h-5 w-5 sm:h-6 sm:w-6" />
                      </div>
                      <span>Av. Principal #123, Colonia Centro</span>
                    </div>
                    <div className="flex items-center gap-4 text-base sm:text-lg lg:text-xl">
                      <div className="bg-white/20 p-3 rounded-lg backdrop-blur-sm">
                        <Phone className="h-5 w-5 sm:h-6 sm:w-6" />
                      </div>
                      <span>+51 934 498 803</span>
                    </div>
                    <div className="flex items-center gap-4 text-base sm:text-lg lg:text-xl">
                      <div className="bg-white/20 p-3 rounded-lg backdrop-blur-sm">
                        <Clock className="h-5 w-5 sm:h-6 sm:w-6" />
                      </div>
                      <span>Lun - Dom: 7:00 AM - 10:00 PM</span>
                    </div>
                    <div className="pt-6">
                      <Button
                        onClick={handleWhatsAppContact}
                        size="lg"
                        className="bg-green-600 hover:bg-green-700 text-white shadow-elegant hover:shadow-2xl transition-all duration-300 hover:scale-105 w-full sm:w-auto text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4"
                      >
                        <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6 mr-2 sm:mr-3" />
                        Escribir por WhatsApp
                      </Button>
                    </div>
                  </div>
                </div>
                <div className="text-center lg:text-left animate-fade-in-right">
                  <h4 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-4 sm:mb-6">¿Tienes Preguntas?</h4>
                  <p className="text-base sm:text-lg lg:text-xl mb-6 sm:mb-8 opacity-90">
                    Estamos aquí para ayudarte. Contáctanos para cualquier consulta sobre nuestros productos y
                    servicios.
                  </p>
                  <Button
                    onClick={handleWhatsAppQuestions}
                    size="lg"
                    variant="secondary"
                    className="bg-white/20 hover:bg-white/30 backdrop-blur-sm border-white/30 text-white hover:text-white shadow-soft hover:shadow-elegant transition-all duration-300 hover:scale-105 w-full sm:w-auto text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4"
                  >
                    <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6 mr-2 sm:mr-3" />
                    Preguntar por WhatsApp
                  </Button>
                </div>
              </div>
            </div>
          </section>
        )
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <WelcomeModal />
      <PWAInstallPrompt />

      {/* Header */}
      <header className="gradient-primary text-primary-foreground shadow-elegant relative z-30 sticky top-0">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-3 animate-fade-in-left">
            <div className="bg-white/20 p-1.5 sm:p-2 rounded-lg backdrop-blur-sm">
              <ShoppingCart className="h-6 w-6 sm:h-8 sm:w-8" />
            </div>
            <h1 className="text-lg sm:text-2xl lg:text-3xl font-bold">Abarrotes Walter</h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8 animate-fade-in-right">
            <button
              onClick={() => navigateToSection("inicio")}
              className={`hover:text-accent-foreground transition-all duration-300 font-medium text-lg hover:scale-105 ${
                currentSection === "inicio" ? "text-accent-foreground" : ""
              }`}
            >
              Inicio
            </button>
            <button
              onClick={() => navigateToSection("productos")}
              className={`hover:text-accent-foreground transition-all duration-300 font-medium text-lg hover:scale-105 ${
                currentSection === "productos" ? "text-accent-foreground" : ""
              }`}
            >
              Productos
            </button>
            <button
              onClick={() => navigateToSection("nosotros")}
              className={`hover:text-accent-foreground transition-all duration-300 font-medium text-lg hover:scale-105 ${
                currentSection === "nosotros" ? "text-accent-foreground" : ""
              }`}
            >
              Nosotros
            </button>
            <button
              onClick={() => navigateToSection("contacto")}
              className={`hover:text-accent-foreground transition-all duration-300 font-medium text-lg hover:scale-105 ${
                currentSection === "contacto" ? "text-accent-foreground" : ""
              }`}
            >
              Contacto
            </button>
            <Button
              onClick={handleWhatsAppContact}
              size="lg"
              className="bg-green-600 hover:bg-green-700 text-white shadow-soft hover:shadow-elegant transition-all duration-300 hover:scale-105"
            >
              <MessageCircle className="h-5 w-5 mr-2" />
              WhatsApp
            </Button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <div className="pb-20 lg:pb-0">{renderCurrentSection()}</div>

      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
        <div className="flex items-center justify-around py-2">
          <button
            onClick={() => navigateToSection("inicio")}
            className={`flex flex-col items-center justify-center p-2 min-w-0 flex-1 transition-colors duration-200 ${
              currentSection === "inicio" ? "text-primary" : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <Home className="h-5 w-5 mb-1" />
            <span className="text-xs font-medium">Inicio</span>
          </button>

          <button
            onClick={() => navigateToSection("productos")}
            className={`flex flex-col items-center justify-center p-2 min-w-0 flex-1 transition-colors duration-200 ${
              currentSection === "productos" ? "text-primary" : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <Package className="h-5 w-5 mb-1" />
            <span className="text-xs font-medium">Productos</span>
          </button>

          <button
            onClick={() => navigateToSection("nosotros")}
            className={`flex flex-col items-center justify-center p-2 min-w-0 flex-1 transition-colors duration-200 ${
              currentSection === "nosotros" ? "text-primary" : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <Info className="h-5 w-5 mb-1" />
            <span className="text-xs font-medium">Nosotros</span>
          </button>

          <button
            onClick={() => navigateToSection("contacto")}
            className={`flex flex-col items-center justify-center p-2 min-w-0 flex-1 transition-colors duration-200 ${
              currentSection === "contacto" ? "text-primary" : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <Mail className="h-5 w-5 mb-1" />
            <span className="text-xs font-medium">Contacto</span>
          </button>
        </div>
      </nav>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-muted to-card py-8 sm:py-12 lg:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-3 sm:gap-4 mb-4 sm:mb-6 animate-fade-in-up">
            <div className="bg-primary/10 p-2 sm:p-3 rounded-lg">
              <ShoppingCart className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
            </div>
            <span className="text-xl sm:text-2xl font-bold text-gradient">Abarrotes Walter</span>
          </div>
          <p className="text-muted-foreground text-base sm:text-lg mb-2">
            © 2024 Abarrotes Walter. Todos los derechos reservados.
          </p>
          <p className="text-muted-foreground text-sm sm:text-base mb-4 sm:mb-6">
            Sirviendo a nuestra comunidad con amor y dedicación desde 2004
          </p>
          <div className="pt-4 sm:pt-6 border-t border-muted-foreground/20">
            <p className="text-muted-foreground text-sm sm:text-base">
              Contáctanos: <span className="font-semibold text-primary">+51 934 498 803</span> |
              <Button
                variant="link"
                onClick={handleWhatsAppContact}
                className="text-green-600 hover:text-green-700 p-0 ml-2 h-auto font-semibold hover:scale-105 transition-transform duration-300 text-sm sm:text-base"
              >
                WhatsApp
              </Button>
            </p>
          </div>
        </div>
      </footer>

      <div className="fixed right-4 bottom-32 lg:bottom-8 z-40 flex flex-col gap-4">
        <CartDrawer />
        <WhatsAppFloat />
      </div>
    </div>
  )
}
