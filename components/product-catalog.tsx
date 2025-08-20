"use client"

import { useState, useMemo, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, ShoppingCart, Star, Package, Truck } from "lucide-react"
import { useCart } from "@/contexts/cart-context"

interface Product {
  id: number
  name: string
  description: string
  price: number
  category: string
  image: string
  hoverImages: string[]
  rating: number
  inStock: boolean
  unit: string
  isWholesale?: boolean
  wholesaleMinQty?: number
  wholesalePrice?: number
}

const products: Product[] = [
  // Frutas y Verduras
  {
    id: 1,
    name: "Manzanas Rojas",
    description: "Manzanas frescas y crujientes",
    price: 12.5,
    category: "Frutas y Verduras",
    image: "/red-apples.png",
    hoverImages: ["/red-apples.png", "/fresh-tomatoes.png", "/fresh-carrots.png"],
    rating: 4.8,
    inStock: true,
    unit: "kg",
  },
  {
    id: 2,
    name: "Plátanos",
    description: "Plátanos maduros y dulces",
    price: 8.0,
    category: "Frutas y Verduras",
    image: "/bunch-of-bananas.png",
    hoverImages: ["/bunch-of-bananas.png", "/fresh-lettuce.png", "/red-apples.png"],
    rating: 4.6,
    inStock: true,
    unit: "kg",
  },
  {
    id: 3,
    name: "Tomates",
    description: "Tomates frescos para ensaladas",
    price: 14.5,
    category: "Frutas y Verduras",
    image: "/fresh-tomatoes.png",
    hoverImages: ["/fresh-tomatoes.png", "/fresh-carrots.png", "/bunch-of-bananas.png"],
    rating: 4.7,
    inStock: true,
    unit: "kg",
  },
  {
    id: 4,
    name: "Lechuga",
    description: "Lechuga fresca y crujiente",
    price: 6.5,
    category: "Frutas y Verduras",
    image: "/fresh-lettuce.png",
    hoverImages: ["/fresh-lettuce.png", "/red-apples.png", "/fresh-tomatoes.png"],
    rating: 4.5,
    inStock: true,
    unit: "pieza",
  },
  {
    id: 5,
    name: "Zanahorias",
    description: "Zanahorias frescas y nutritivas",
    price: 9.0,
    category: "Frutas y Verduras",
    image: "/fresh-carrots.png",
    hoverImages: ["/fresh-carrots.png", "/bunch-of-bananas.png", "/fresh-lettuce.png"],
    rating: 4.6,
    inStock: true,
    unit: "kg",
  },

  // Lácteos
  {
    id: 6,
    name: "Leche Entera",
    description: "Leche fresca de vaca",
    price: 4.5,
    category: "Lácteos",
    image: "/vintage-milk-bottle.png",
    hoverImages: ["/vintage-milk-bottle.png", "/fresh-cheese.png", "/natural-yogurt.png"],
    rating: 4.9,
    inStock: true,
    unit: "litro",
  },
  {
    id: 7,
    name: "Queso Fresco",
    description: "Queso fresco artesanal",
    price: 30.0,
    category: "Lácteos",
    image: "/fresh-cheese.png",
    hoverImages: ["/fresh-cheese.png", "/natural-yogurt.png", "/block-of-butter.png"],
    rating: 4.8,
    inStock: true,
    unit: "kg",
  },
  {
    id: 8,
    name: "Yogurt Natural",
    description: "Yogurt natural sin azúcar",
    price: 10.0,
    category: "Lácteos",
    image: "/natural-yogurt.png",
    hoverImages: ["/natural-yogurt.png", "/block-of-butter.png", "/vintage-milk-bottle.png"],
    rating: 4.7,
    inStock: true,
    unit: "500g",
  },
  {
    id: 9,
    name: "Mantequilla",
    description: "Mantequilla cremosa",
    price: 15.0,
    category: "Lácteos",
    image: "/block-of-butter.png",
    hoverImages: ["/block-of-butter.png", "/vintage-milk-bottle.png", "/fresh-cheese.png"],
    rating: 4.6,
    inStock: true,
    unit: "250g",
  },

  // Carnes y Embutidos
  {
    id: 10,
    name: "Pollo Entero",
    description: "Pollo fresco de granja",
    price: 42.0,
    category: "Carnes y Embutidos",
    image: "/whole-roasted-chicken.png",
    hoverImages: ["/whole-roasted-chicken.png", "/raw-beef.png", "/chorizo-sausage.png"],
    rating: 4.8,
    inStock: true,
    unit: "kg",
  },
  {
    id: 11,
    name: "Carne de Res",
    description: "Corte premium de res",
    price: 88.0,
    category: "Carnes y Embutidos",
    image: "/raw-beef.png",
    hoverImages: ["/raw-beef.png", "/placeholder-10gq0.png", "/whole-roasted-chicken.png"],
    rating: 4.9,
    inStock: true,
    unit: "kg",
  },
  {
    id: 12,
    name: "Jamón Serrano",
    description: "Jamón curado artesanal",
    price: 65.0,
    category: "Carnes y Embutidos",
    image: "/placeholder-10gq0.png",
    hoverImages: ["/placeholder-10gq0.png", "/chorizo-sausage.png", "/raw-beef.png"],
    rating: 4.7,
    inStock: true,
    unit: "kg",
  },
  {
    id: 13,
    name: "Chorizo",
    description: "Chorizo casero picante",
    price: 52.0,
    category: "Carnes y Embutidos",
    image: "/chorizo-sausage.png",
    hoverImages: ["/chorizo-sausage.png", "/whole-roasted-chicken.png", "/placeholder-10gq0.png"],
    rating: 4.6,
    inStock: true,
    unit: "kg",
  },

  // Abarrotes
  {
    id: 14,
    name: "Arroz Blanco",
    description: "Arroz de grano largo",
    price: 11.5,
    category: "Abarrotes",
    image: "/bowl-of-white-rice.png",
    hoverImages: ["/bowl-of-white-rice.png", "/black-beans-close-up.png", "/italian-pasta.png"],
    rating: 4.5,
    inStock: true,
    unit: "kg",
  },
  {
    id: 15,
    name: "Frijoles Negros",
    description: "Frijoles negros premium",
    price: 16.0,
    category: "Abarrotes",
    image: "/black-beans-close-up.png",
    hoverImages: ["/black-beans-close-up.png", "/olive-oil-bottle.png", "/bowl-of-white-rice.png"],
    rating: 4.7,
    inStock: true,
    unit: "kg",
  },
  {
    id: 16,
    name: "Aceite de Oliva",
    description: "Aceite de oliva extra virgen",
    price: 45.0,
    category: "Abarrotes",
    image: "/olive-oil-bottle.png",
    hoverImages: ["/olive-oil-bottle.png", "/italian-pasta.png", "/white-sugar.png"],
    rating: 4.8,
    inStock: true,
    unit: "500ml",
  },
  {
    id: 17,
    name: "Pasta Italiana",
    description: "Pasta de trigo durum",
    price: 9.0,
    category: "Abarrotes",
    image: "/italian-pasta.png",
    hoverImages: ["/italian-pasta.png", "/white-sugar.png", "/black-beans-close-up.png"],
    rating: 4.6,
    inStock: true,
    unit: "500g",
  },
  {
    id: 18,
    name: "Azúcar Blanca",
    description: "Azúcar refinada",
    price: 10.0,
    category: "Abarrotes",
    image: "/white-sugar.png",
    hoverImages: ["/white-sugar.png", "/bowl-of-white-rice.png", "/olive-oil-bottle.png"],
    rating: 4.4,
    inStock: true,
    unit: "kg",
  },

  {
    id: 19,
    name: "Arroz Premium - Mayor",
    description: "Arroz de grano largo premium para restaurantes y negocios",
    price: 85.0,
    category: "Ventas por Mayor",
    image: "/bowl-of-white-rice.png",
    hoverImages: ["/bowl-of-white-rice.png", "/black-beans-close-up.png", "/olive-oil-bottle.png"],
    rating: 4.9,
    inStock: true,
    unit: "saco 50kg",
    isWholesale: true,
    wholesaleMinQty: 10,
    wholesalePrice: 80.0,
  },
  {
    id: 20,
    name: "Aceite Vegetal - Mayor",
    description: "Aceite vegetal en presentación industrial para restaurantes",
    price: 180.0,
    category: "Ventas por Mayor",
    image: "/olive-oil-bottle.png",
    hoverImages: ["/olive-oil-bottle.png", "/bowl-of-white-rice.png", "/black-beans-close-up.png"],
    rating: 4.8,
    inStock: true,
    unit: "bidón 20L",
    isWholesale: true,
    wholesaleMinQty: 5,
    wholesalePrice: 170.0,
  },
  {
    id: 21,
    name: "Pollo Entero - Mayor",
    description: "Pollo fresco de granja en cajas para distribuidores",
    price: 320.0,
    category: "Ventas por Mayor",
    image: "/whole-roasted-chicken.png",
    hoverImages: ["/whole-roasted-chicken.png", "/raw-beef.png", "/chorizo-sausage.png"],
    rating: 4.9,
    inStock: true,
    unit: "caja 20kg",
    isWholesale: true,
    wholesaleMinQty: 3,
    wholesalePrice: 300.0,
  },
  {
    id: 22,
    name: "Azúcar Refinada - Mayor",
    description: "Azúcar refinada en sacos para panaderías y restaurantes",
    price: 120.0,
    category: "Ventas por Mayor",
    image: "/white-sugar.png",
    hoverImages: ["/white-sugar.png", "/bowl-of-white-rice.png", "/olive-oil-bottle.png"],
    rating: 4.7,
    inStock: true,
    unit: "saco 50kg",
    isWholesale: true,
    wholesaleMinQty: 8,
    wholesalePrice: 115.0,
  },
  {
    id: 23,
    name: "Leche UHT - Mayor",
    description: "Leche UHT en cajas para distribución comercial",
    price: 95.0,
    category: "Ventas por Mayor",
    image: "/vintage-milk-bottle.png",
    hoverImages: ["/vintage-milk-bottle.png", "/fresh-cheese.png", "/natural-yogurt.png"],
    rating: 4.8,
    inStock: true,
    unit: "caja 24 unid",
    isWholesale: true,
    wholesaleMinQty: 12,
    wholesalePrice: 90.0,
  },
  {
    id: 24,
    name: "Pasta Premium - Mayor",
    description: "Pasta italiana premium para restaurantes y hoteles",
    price: 140.0,
    category: "Ventas por Mayor",
    image: "/italian-pasta.png",
    hoverImages: ["/italian-pasta.png", "/white-sugar.png", "/black-beans-close-up.png"],
    rating: 4.9,
    inStock: true,
    unit: "caja 20kg",
    isWholesale: true,
    wholesaleMinQty: 6,
    wholesalePrice: 135.0,
  },
]

function ProductImage({ product }: { product: Product }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isHovering, setIsHovering] = useState(false)
  const [isTouchActive, setIsTouchActive] = useState(false)
  const [isTouchDevice, setIsTouchDevice] = useState(false)

  useEffect(() => {
    setIsTouchDevice("ontouchstart" in window || navigator.maxTouchPoints > 0)
  }, [])

  const handleMouseEnter = () => {
    if (isTouchDevice) return // No activar hover en dispositivos táctiles

    setIsHovering(true)
    let index = 0
    const interval = setInterval(() => {
      index = (index + 1) % product.hoverImages.length
      setCurrentImageIndex(index)
    }, 600)

    const cleanup = () => {
      clearInterval(interval)
      setCurrentImageIndex(0)
      setIsHovering(false)
    }

    const element = document.getElementById(`product-${product.id}`)
    if (element) {
      element.addEventListener("mouseleave", cleanup, { once: true })
    }
  }

  const handleMouseLeave = () => {
    if (isTouchDevice) return
    setCurrentImageIndex(0)
    setIsHovering(false)
  }

  const handleTouch = () => {
    if (!isTouchDevice) return

    if (isTouchActive) {
      // Si ya está activo, desactivar
      setIsTouchActive(false)
      setCurrentImageIndex(0)
    } else {
      // Activar carrusel táctil
      setIsTouchActive(true)
      let index = 0
      const interval = setInterval(() => {
        index = (index + 1) % product.hoverImages.length
        setCurrentImageIndex(index)
      }, 600)

      // Auto-desactivar después de 4 segundos
      const autoDeactivate = setTimeout(() => {
        clearInterval(interval)
        setIsTouchActive(false)
        setCurrentImageIndex(0)
      }, 4000)

      // Limpiar intervalos si el componente se desmonta
      return () => {
        clearInterval(interval)
        clearTimeout(autoDeactivate)
      }
    }
  }

  return (
    <div
      id={`product-${product.id}`}
      className="relative aspect-[4/3] product-image-container overflow-hidden p-4 rounded-t-xl transform-gpu will-change-transform cursor-pointer"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleTouch}
    >
      <img
        src={product.hoverImages[currentImageIndex] || "/placeholder.svg"}
        alt={product.name}
        className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-200 product-image-no-bg transform-gpu will-change-transform"
      />

      {isTouchDevice && !isTouchActive && (
        <div className="absolute bottom-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded-full">
          Toca para ver más
        </div>
      )}

      {isTouchDevice && isTouchActive && (
        <div className="absolute bottom-2 right-2 bg-primary/80 text-white text-xs px-2 py-1 rounded-full animate-pulse">
          Tocando...
        </div>
      )}

      {!product.inStock && (
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center rounded-t-xl">
          <Badge variant="destructive" className="text-sm sm:text-lg px-3 sm:px-4 py-1 sm:py-2">
            Agotado
          </Badge>
        </div>
      )}
      {product.isWholesale && (
        <div className="absolute top-2 left-2">
          <Badge className="bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg wholesale-badge-glow">
            <Truck className="h-3 w-3 mr-1" />
            MAYOR
          </Badge>
        </div>
      )}
      <div className="absolute top-2 sm:top-4 right-2 sm:right-4">
        <Badge variant="secondary" className="bg-white/95 backdrop-blur-sm shadow-soft text-xs sm:text-sm">
          <Star className="h-3 w-3 sm:h-4 sm:w-4 fill-yellow-400 text-yellow-400 mr-1" />
          {product.rating}
        </Badge>
      </div>
    </div>
  )
}

const categories = ["Frutas y Verduras", "Lácteos", "Carnes y Embutidos", "Abarrotes", "Ventas por Mayor"]

export default function ProductCatalog() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("Frutas y Verduras")

  const { addItem } = useCart()

  const filteredProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = product.category === selectedCategory

      return matchesSearch && matchesCategory
    })

    return filtered.sort((a, b) => a.name.localeCompare(b.name))
  }, [searchTerm, selectedCategory])

  const handleAddToCart = (product: Product) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      unit: product.unit,
      image: product.image,
      category: product.category,
    })
  }

  return (
    <section
      id="productos"
      className="section-padding bg-gradient-to-br from-background via-muted/10 to-background min-h-screen transform-gpu will-change-scroll"
      style={{ scrollBehavior: "smooth" }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 animate-fade-in-up">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 text-gradient bg-gradient-to-r from-primary via-primary/80 to-secondary bg-clip-text text-transparent">
            Catálogo Profesional de Productos
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Encuentra todo lo que necesitas para tu hogar y negocio con la mejor calidad, precios competitivos y
            servicio profesional
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <Badge variant="outline" className="px-4 py-2 text-sm">
              <Package className="h-4 w-4 mr-2" />
              Venta al Por Menor
            </Badge>
            <Badge
              variant="outline"
              className="px-4 py-2 text-sm bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200"
            >
              <Truck className="h-4 w-4 mr-2" />
              Ventas por Mayor
            </Badge>
          </div>
        </div>

        <div className="bg-gradient-to-br from-card via-card/95 to-muted/20 rounded-3xl p-4 sm:p-6 lg:p-8 mb-8 sm:mb-12 shadow-2xl border border-border/50 animate-scale-in backdrop-blur-sm transform-gpu will-change-transform">
          <div className="flex items-center gap-3 mb-6 sm:mb-8">
            <div className="bg-primary/10 p-2 rounded-lg">
              <Filter className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
            </div>
            <h3 className="text-xl sm:text-2xl font-semibold">Buscar y Filtrar</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
            <div className="relative">
              <Search className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground" />
              <Input
                placeholder="Buscar productos en tiempo real..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 sm:pl-12 h-12 sm:h-14 text-sm sm:text-lg border-0 shadow-soft focus:shadow-elegant transition-all duration-200 bg-white/80 backdrop-blur-sm transform-gpu will-change-transform"
              />
            </div>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 sm:px-4 py-2 sm:py-3 h-12 sm:h-14 text-sm sm:text-lg border-0 shadow-soft focus:shadow-elegant bg-white/80 backdrop-blur-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-200 transform-gpu will-change-transform"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <Badge
                variant="secondary"
                className="text-lg sm:text-xl px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20"
              >
                <Package className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                {filteredProducts.length} productos encontrados
              </Badge>
            </div>
            {searchTerm && (
              <div className="text-sm sm:text-base text-muted-foreground">
                Resultados para: <span className="font-semibold text-primary">"{searchTerm}"</span>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {filteredProducts.map((product, index) => (
            <Card
              key={product.id}
              className="overflow-hidden transition-all duration-200 border-0 shadow-lg group animate-scale-in transform-gpu will-change-transform"
              style={{ animationDelay: `${index * 30}ms` }}
            >
              <ProductImage product={product} />

              <CardHeader className="pb-2 sm:pb-3 px-3 sm:px-6 pt-3 sm:pt-6">
                <div className="flex items-start justify-between mb-2">
                  <CardTitle className="text-lg sm:text-xl line-clamp-1 flex-1">{product.name}</CardTitle>
                  {product.isWholesale && (
                    <Badge variant="outline" className="ml-2 text-xs bg-amber-50 border-amber-200 text-amber-700">
                      MAYOR
                    </Badge>
                  )}
                </div>
                <CardDescription className="line-clamp-2 text-sm sm:text-base leading-relaxed">
                  {product.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="pt-0 px-3 sm:px-6 pb-3 sm:pb-6">
                <div className="flex items-center justify-between mb-3 sm:mb-4">
                  <div>
                    <span className="text-2xl sm:text-3xl font-bold text-primary">S/ {product.price}</span>
                    <span className="text-muted-foreground ml-1 sm:ml-2 text-sm sm:text-base">/ {product.unit}</span>
                    {product.isWholesale && product.wholesalePrice && (
                      <div className="text-sm text-amber-600 font-medium mt-1">
                        Mayor: S/ {product.wholesalePrice} (min. {product.wholesaleMinQty} unid.)
                      </div>
                    )}
                  </div>
                  <Badge variant="outline" className="text-xs sm:text-sm">
                    {product.category}
                  </Badge>
                </div>

                <Button
                  className="w-full h-10 sm:h-12 text-sm sm:text-lg font-semibold shadow-lg hover:shadow-2xl transition-all duration-150 hover:scale-105 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary transform-gpu will-change-transform"
                  disabled={!product.inStock}
                  variant={product.inStock ? "default" : "secondary"}
                  onClick={() => product.inStock && handleAddToCart(product)}
                >
                  <ShoppingCart className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                  {product.inStock ? "Agregar al Carrito" : "Agotado"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12 sm:py-20 animate-fade-in-up">
            <div className="text-6xl sm:text-8xl mb-4 sm:mb-6">🔍</div>
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-3 sm:mb-4">No se encontraron productos</h3>
            <p className="text-base sm:text-lg lg:text-xl text-muted-foreground mb-4">
              {searchTerm
                ? `No hay productos que coincidan con "${searchTerm}"`
                : "Intenta seleccionar una categoría diferente"}
            </p>
            {searchTerm && (
              <Button variant="outline" onClick={() => setSearchTerm("")} className="mt-4">
                Limpiar búsqueda
              </Button>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
