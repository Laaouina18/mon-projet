import { useState } from 'react'
import { Star, ShoppingCart, X, Play, Check, Heart, Shield, Award, Users } from 'lucide-react'

function App() {
  const [color, setColor] = useState('Rose Gold')
  const [selectedImage, setSelectedImage] = useState('https://assets.zyrosite.com/mnlWXD4rpVUyOzrn/img_8727-AVL7OR6J5qfKPzyE.jpg')
  const [cartOpen, setCartOpen] = useState(false)
  const [cartItems, setCartItems] = useState([])
  const [playingVideo, setPlayingVideo] = useState(false)

  const productImages = [
    'https://assets.zyrosite.com/mnlWXD4rpVUyOzrn/img_8727-AVL7OR6J5qfKPzyE.jpg',
    'https://assets.zyrosite.com/mnlWXD4rpVUyOzrn/hero-section-m6LZ8ov8wDiLN6oq.png',
    'https://assets.zyrosite.com/mnlWXD4rpVUyOzrn/chatgpt-image-30-mars-2025-14_25_50-mv0WLXRZ6lFvlzeJ.png',
    'https://assets.zyrosite.com/mnlWXD4rpVUyOzrn/22-m7V3zOzl8DIlQ15e.jpg',
    'https://assets.zyrosite.com/A0x155ornNi5V1ej/whatsapp-image-2025-02-24-at-19.49.15-2-Y4LxzzpLKPHOgDZ0.jpeg',
    'https://assets.zyrosite.com/A0x155ornNi5V1ej/whatsapp-image-2025-02-24-at-19.49.14-mxBMLLjljBhq1qWD.jpeg'
  ]

  const beforeAfterImages = [
    {
      beforeImage: 'https://assets.zyrosite.com/A0x155ornNi5V1ej/whatsapp-image-2025-02-24-at-19.49.15-2-Y4LxzzpLKPHOgDZ0.jpeg',
      afterImage: 'https://assets.zyrosite.com/A0x155ornNi5V1ej/whatsapp-image-2025-02-24-at-19.49.14-mxBMLLjljBhq1qWD.jpeg',
      description: '6 semaines - Peau éclatante et lisse'
    },
    {
      beforeImage: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=600&fit=crop',
      afterImage: 'https://assets.zyrosite.com/mnlWXD4rpVUyOzrn/chatgpt-image-30-mars-2025-14_25_50-mv0WLXRZ6lFvlzeJ.png',
      description: '4 semaines - Réduction des imperfections'
    },
    {
      beforeImage: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=400&h=600&fit=crop',
      afterImage: 'https://assets.zyrosite.com/mnlWXD4rpVUyOzrn/22-m7V3zOzl8DIlQ15e.jpg',
      description: '8 semaines - Fermeté retrouvée'
    }
  ]

  const addToCart = () => {
    setCartItems([...cartItems, { color, image: selectedImage, price: 59.00 }])
    setCartOpen(true)
  }

  const removeFromCart = (index) => {
    setCartItems(cartItems.filter((_, i) => i !== index))
  }

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 text-white text-center py-3 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-purple-400 opacity-20"></div>
        <p className="relative z-10 font-medium animate-pulse">✨ OFFRE EXCLUSIVE: -40% + Livraison Gratuite aujourd'hui seulement! ✨</p>
      </div>

      {/* Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center space-x-2">
              <div className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                SkinGlow Pro
              </div>
            </div>
            <div className="flex space-x-4 sm:space-x-6 items-center">
              <button
                onClick={() => setCartOpen(true)}
                className="relative text-gray-700 hover:text-pink-500 transition-colors"
              >
                <ShoppingCart className="h-6 w-6" />
                {cartItems.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-pink-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-medium">
                    {cartItems.length}
                  </span>
                )}
              </button>
              <button onClick={() => scrollToSection('accueil')} className="text-gray-700 hover:text-pink-500 font-medium transition-colors text-sm sm:text-base">ACCUEIL</button>
              <button onClick={() => scrollToSection('produit')} className="text-gray-700 hover:text-pink-500 font-medium transition-colors text-sm sm:text-base">PRODUIT</button>
              <button onClick={() => scrollToSection('temoignages')} className="text-gray-700 hover:text-pink-500 font-medium transition-colors text-sm sm:text-base">AVIS</button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-pink-500 font-medium transition-colors text-sm sm:text-base">CONTACT</button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Video Section */}
      <div id="accueil" className="bg-gradient-to-br from-pink-50 via-white to-purple-50 py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <div className="flex justify-center items-center space-x-2 mb-4">
              <Award className="h-6 w-6 text-pink-500" />
              <span className="text-pink-600 font-semibold text-sm bg-pink-100 px-3 py-1 rounded-full">N°1 des soins anti-âge</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Révélez Votre <span className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">Beauté Naturelle</span>
            </h1>
            <p className="text-xl sm:text-2xl text-gray-600 max-w-3xl mx-auto mb-8">
              Le SkinGlow Pro™ révolutionne votre routine beauté avec une technologie avancée pour une peau visiblement plus jeune et éclatante
            </p>
            <div className="flex justify-center items-center space-x-6 mb-8">
              <div className="flex items-center space-x-2 text-gray-700">
                <Users className="h-5 w-5 text-pink-500" />
                <span className="font-semibold">+50,000 clientes satisfaites</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-700">
                <Shield className="h-5 w-5 text-pink-500" />
                <span className="font-semibold">Cliniquement prouvé</span>
              </div>
            </div>
          </div>
          
          <div className="relative rounded-3xl overflow-hidden shadow-2xl mb-12 max-w-4xl mx-auto">
          <video
              className="w-full h-64 sm:h-80 md:h-96 object-cover"
              autoPlay
              loop
              muted
              playsInline
              onError={() => console.log('Erreur de lecture vidéo')}
            >
              <source src="/WhatsApp Vidéo 2025-08-02 à 20.51.05_a16a53ac.mp4" type="video/mp4" />
              <div className="w-full h-64 sm:h-80 md:h-96 bg-gradient-to-br from-emerald-100 to-teal-100 flex items-center justify-center">
                <img 
                  src="https://assets.zyrosite.com/mnlWXD4rpVUyOzrn/hero-section-m6LZ8ov8wDiLN6oq.png" 
                  alt="SkinGlow Pro Hero" 
                  className="w-full h-full object-cover"
                />
              </div>
            </video>
          </div>

          {/* Trust indicators */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="bg-white rounded-xl p-4 shadow-lg">
              <div className="text-2xl font-bold text-pink-600">98%</div>
              <div className="text-sm text-gray-600">Résultats visibles</div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-lg">
              <div className="text-2xl font-bold text-pink-600">30j</div>
              <div className="text-sm text-gray-600">Garantie satisfait</div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-lg">
              <div className="text-2xl font-bold text-pink-600">24h</div>
              <div className="text-sm text-gray-600">Livraison rapide</div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-lg">
              <div className="text-2xl font-bold text-pink-600">5⭐</div>
              <div className="text-sm text-gray-600">Note moyenne</div>
            </div>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Pourquoi Choisir SkinGlow Pro™?</h2>
            <p className="text-xl text-gray-600">Des résultats professionnels à domicile</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl p-8 text-center hover:shadow-xl transition-shadow">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center">
                <Heart className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Anti-Âge Puissant</h3>
              <p className="text-gray-600">Stimule la production de collagène et d'élastine pour réduire visiblement les rides et ridules</p>
            </div>
            <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl p-8 text-center hover:shadow-xl transition-shadow">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center">
                <Star className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Éclat Instantané</h3>
              <p className="text-gray-600">Améliore la texture de la peau et révèle un teint lumineux dès la première utilisation</p>
            </div>
            <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl p-8 text-center hover:shadow-xl transition-shadow">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center">
                <Shield className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Soin Professionnel</h3>
              <p className="text-gray-600">Technologie brevetée utilisée par les professionnels de l'esthétique du monde entier</p>
            </div>
          </div>
        </div>
      </div>

      {/* How it Works */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">Comment Fonctionne le SkinGlow Pro™</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg text-center hover:shadow-xl transition-shadow relative">
              <div className="absolute -top-4 left-4 bg-pink-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">1</div>
              <div className="w-20 h-20 mx-auto mb-6 rounded-xl overflow-hidden">
                <img src="https://assets.zyrosite.com/mnlWXD4rpVUyOzrn/img_8727-AVL7OR6J5qfKPzyE.jpg" alt="Étape 1" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Microcirculation Active</h3>
              <p className="text-gray-600">Le massage stimule la circulation sanguine et lymphatique pour oxygéner les tissus en profondeur</p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg text-center hover:shadow-xl transition-shadow relative">
              <div className="absolute -top-4 left-4 bg-pink-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">2</div>
              <div className="w-20 h-20 mx-auto mb-6 rounded-xl overflow-hidden">
                <img src="https://assets.zyrosite.com/mnlWXD4rpVUyOzrn/chatgpt-image-30-mars-2025-14_25_50-mv0WLXRZ6lFvlzeJ.png" alt="Étape 2" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Régénération Cellulaire</h3>
              <p className="text-gray-600">La technologie thermique active le renouvellement cellulaire et booste la production de collagène</p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg text-center hover:shadow-xl transition-shadow relative sm:col-span-2 md:col-span-1">
              <div className="absolute -top-4 left-4 bg-pink-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">3</div>
              <div className="w-20 h-20 mx-auto mb-6 rounded-xl overflow-hidden">
                <img src="https://assets.zyrosite.com/mnlWXD4rpVUyOzrn/22-m7V3zOzl8DIlQ15e.jpg" alt="Étape 3" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Lifting Naturel</h3>
              <p className="text-gray-600">L'effet tenseur immédiat raffermit la peau et redéfinit les contours du visage</p>
            </div>
          </div>
        </div>
      </div>

      {/* Before/After Results */}
      <div className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Transformations Réelles de Nos Clientes</h2>
            <p className="text-xl text-gray-600">Des résultats visibles qui parlent d'eux-mêmes</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {beforeAfterImages.map((image, index) => (
              <div key={index} className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-6 hover:shadow-xl transition-shadow">
                <h3 className="text-center font-semibold mb-6 text-gray-800">{image.description}</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="relative overflow-hidden rounded-xl mb-4">
                      <img src={image.beforeImage} alt="Avant" className="w-full h-48 object-cover" />
                      <div className="absolute top-2 left-2 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                        AVANT
                      </div>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="relative overflow-hidden rounded-xl mb-4">
                      <img src={image.afterImage} alt="Après" className="w-full h-48 object-cover" />
                      <div className="absolute top-2 left-2 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                        APRÈS
                      </div>
                    </div>
                  </div>
                </div>
                <p className="text-center text-gray-600 text-sm italic">
                  *Résultats obtenus avec utilisation régulière selon le protocole recommandé
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scientific Backing */}
      <div className="bg-gradient-to-br from-pink-50 to-purple-50 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Scientifiquement Prouvé</h2>
            <p className="text-xl text-gray-600">Études cliniques et recherches avancées</p>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <h3 className="text-xl font-semibold mb-3 text-pink-600">+127% de Production de Collagène</h3>
                <p className="text-gray-600">Étude clinique sur 12 semaines démontrant une augmentation significative de la synthèse de collagène</p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <h3 className="text-xl font-semibold mb-3 text-pink-600">-73% de Rides Visibles</h3>
                <p className="text-gray-600">Réduction mesurée des rides et ridules après 8 semaines d'utilisation quotidienne</p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <h3 className="text-xl font-semibold mb-3 text-pink-600">+89% d'Hydratation</h3>
                <p className="text-gray-600">Amélioration significative de l'hydratation et de l'élasticité cutanée</p>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-xl">
              <img src="https://assets.zyrosite.com/mnlWXD4rpVUyOzrn/hero-section-m6LZ8ov8wDiLN6oq.png" alt="Recherche scientifique" className="w-full rounded-xl" />
              <div className="mt-6 text-center">
                <p className="text-sm text-gray-500 italic">Validé par des dermatologues et instituts de recherche internationaux</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Section */}
      <div id="produit" className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Product Images */}
            <div className="space-y-4">
              <div className="bg-gradient-to-br from-pink-50 to-purple-50 p-6 rounded-3xl shadow-lg">
                <img src={selectedImage} alt="Product" className="w-full h-80 lg:h-96 object-contain rounded-2xl" />
              </div>
              <div className="grid grid-cols-3 gap-3">
                {productImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(image)}
                    className={`border-3 rounded-xl overflow-hidden transition-all hover:scale-105 ${
                      selectedImage === image ? 'border-pink-500 shadow-lg' : 'border-transparent'
                    }`}
                  >
                    <img src={image} alt={`Vue produit ${index + 1}`} className="w-full h-20 object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-8">
              <div className="bg-gradient-to-br from-pink-50 to-purple-50 p-8 rounded-3xl shadow-lg">
                <div className="text-center mb-6">
                  <span className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-bold animate-pulse">
                    🔥 OFFRE LIMITÉE - STOCK ÉPUISÉ RAPIDEMENT !
                  </span>
                </div>
                
                <h1 className="text-3xl font-bold text-gray-900 mb-4">SkinGlow Pro™ - Soin Anti-Âge Révolutionnaire</h1>
                
                <div className="flex items-center mb-6">
                  <div className="flex text-yellow-400 mr-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-current" />
                    ))}
                  </div>
                  <span className="text-gray-600 font-medium">4.9/5 • 2,847 avis vérifiés</span>
                </div>

                <div className="mb-6">
                  <div className="flex items-center space-x-4">
                    <span className="text-3xl font-bold text-pink-600">€59.00</span>
                    <span className="text-xl text-gray-400 line-through">€99.00</span>
                    <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">
                      -40% AUJOURD'HUI
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mt-2">Prix salon équivalent: €350+ par séance</p>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">Couleur Premium</label>
                    <div className="flex space-x-3">
                      <button
                        onClick={() => setColor('Rose Gold')}
                        className={`px-6 py-3 rounded-xl font-medium transition-all ${
                          color === 'Rose Gold' 
                            ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg' 
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        Rose Gold
                      </button>
                      <button
                        onClick={() => setColor('Blanc Perle')}
                        className={`px-6 py-3 rounded-xl font-medium transition-all ${
                          color === 'Blanc Perle' 
                            ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg' 
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        Blanc Perle
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={addToCart}
                    className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white py-4 px-8 rounded-xl font-semibold text-lg hover:from-pink-600 hover:to-purple-600 transition-all transform hover:scale-105 shadow-lg flex items-center justify-center space-x-3"
                  >
                    <ShoppingCart className="h-6 w-6" />
                    <span>COMMANDER MAINTENANT</span>
                  </button>

                  <div className="grid grid-cols-2 gap-4 pt-4">
                    <div className="flex items-center space-x-2 text-green-600">
                      <Check className="h-5 w-5" />
                      <span className="text-sm">Livraison 24h gratuite</span>
                    </div>
                    <div className="flex items-center space-x-2 text-green-600">
                      <Check className="h-5 w-5" />
                      <span className="text-sm">Garantie 30 jours</span>
                    </div>
                    <div className="flex items-center space-x-2 text-green-600">
                      <Check className="h-5 w-5" />
                      <span className="text-sm">Support expert 7j/7</span>
                    </div>
                    <div className="flex items-center space-x-2 text-green-600">
                      <Check className="h-5 w-5" />
                      <span className="text-sm">Paiement sécurisé</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bonus Section */}
              <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-300 rounded-2xl p-6">
                <div className="text-center mb-4">
                  <span className="bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-bold">
                    🎁 BONUS EXCLUSIF
                  </span>
                </div>
                <h3 className="font-semibold text-lg mb-3">Commandez maintenant et recevez GRATUITEMENT:</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-yellow-600" />
                    <span>Guide beauté PDF (valeur €19)</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-yellow-600" />
                    <span>Sérum hydratant premium (valeur €29)</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-yellow-600" />
                    <span>Consultation beauté personnalisée (valeur €45)</span>
                  </li>
                </ul>
                <p className="text-center text-yellow-700 font-semibold mt-4">Économisez €93 aujourd'hui seulement!</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">SkinGlow Pro™ vs Soins en Institut</h2>
          <div className="bg-white rounded-3xl p-8 shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2">
                    <th className="text-left py-6 font-semibold text-lg">Comparaison</th>
                    <th className="text-center py-6 font-semibold text-pink-600 text-lg">SkinGlow Pro™</th>
                    <th className="text-center py-6 font-semibold text-gray-500 text-lg">Institut de Beauté</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { feature: 'Prix', ours: '€59 (une fois)', others: '€350+ par séance' },
                    { feature: 'Utilisation illimitée', ours: '✓', others: '✗' },
                    { feature: 'Confort de votre domicile', ours: '✓', others: '✗' },
                    { feature: 'Technologie professionnelle', ours: '✓', others: '✓' },
                    { feature: 'Résultats durables', ours: '✓', others: 'Temporaire' },
                    { feature: 'Disponibilité 24h/7j', ours: '✓', others: '✗' },
                    { feature: 'Garantie satisfait ou remboursé', ours: '30 jours', others: 'Aucune' }
                  ].map((item, index) => (
                    <tr key={index} className="border-b border-gray-100">
                      <td className="py-4 font-medium">{item.feature}</td>
                      <td className="text-center py-4">
                        {item.ours === '✓' ? (
                          <Check className="h-6 w-6 text-green-500 mx-auto" />
                        ) : (
                          <span className="text-pink-600 font-semibold">{item.ours}</span>
                        )}
                      </td>
                      <td className="text-center py-4">
                        {item.others === '✓' ? (
                          <Check className="h-6 w-6 text-green-500 mx-auto" />
                        ) : item.others === '✗' ? (
                          <span className="text-red-500 text-xl">✗</span>
                        ) : (
                          <span className="text-gray-600">{item.others}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Reviews - Extended */}
      <div id="temoignages" className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ce Que Disent Nos Clientes</h2>
            <p className="text-xl text-gray-600">Plus de 50,000 femmes ont déjà transformé leur peau</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Aicha Bennani",
                age: "45 ans",
                city: "Casablanca",
                title: "Ma peau n'a jamais été aussi belle!",
                review: "À 45 ans, je pensais que mes rides étaient là pour rester. Après seulement 3 semaines avec SkinGlow Pro, ma peau est redevenue ferme et éclatante. Mes amies me demandent quel est mon secret!",
             
                beforeAfter: true
              },
                {
                name: "أم محمد",
                age: "45 سنة",
                city: "الدار البيضاء",
                title: "والله جلدي ولا فحالو زوين!",
                review: "كنت كنقول راه ديال الخريطة خلاص، بصح من بعد ما استعملت هاد الآلة 3 أسابيع، جلدي ولا ناعم وفيه إشراق. الصحابات ديالي كيسولوني شنو السر ديالي! والله منصح بيه كل وحدة",
                image: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=60&h=60&fit=crop&crop=face",
                beforeAfter: true
              },
              {
                name: "لالة خديجة",
                age: "38 سنة", 
                city: "الرباط",
                title: "شفت النتيجة من أول أسبوع!",
                review: "أنا خدامة فصالون التجميل وكنت شاكة فيه، بصح هاد الآلة الصغيرة كتعمل المعجزات! دابا كننصح بيها لكل الزبونات ديالي. الملمس ديال البشرة تبدل بلكامل",
                image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&h=60&fit=crop&crop=face",
                verified: true
              },
              {
                name: "الحاجة فاطمة",
                age: "52 سنة",
                city: "مراكش", 
                title: "كنبان صغيرة ب10 سنين!",
                review: "من بعد سن اليأس، جلدي خسر كل المرونة ديالو. SkinGlow عطاني الثقة فالنفس مرة أخرى. حتى راجلي لاحظ الفرق! ولا السر ديال الجمال ديالي كل نهار",
                image: "https://images.unsplash.com/photo-1542103749-8ef59b94f47e?w=60&h=60&fit=crop&crop=face",
                transformation: "52 سنة"
              },
              {
                name: "Khadija El Mansouri",
                age: "38 ans", 
                city: "Rabat",
                title: "Résultats visibles dès la première semaine",
                review: "Je suis esthéticienne et j'étais sceptique au début. Mais ce petit appareil fait des miracles! Je le recommande maintenant à toutes mes clientes. La texture de ma peau s'est complètement transformée.",
                image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&h=60&fit=crop&crop=face",
                verified: true
              },
              {
                name: "Laila Chraibi",
                age: "52 ans",
                city: "Marrakech", 
                title: "Je parais 10 ans de moins!",
                review: "Après la ménopause, ma peau avait perdu toute sa fermeté. SkinGlow Pro m'a redonné confiance en moi. Même mon mari a remarqué la différence! C'est mon secret beauté quotidien maintenant.",
                image: "https://images.unsplash.com/photo-1542103749-8ef59b94f47e?w=60&h=60&fit=crop&crop=face",
                transformation: "52 ans"
              },
              {
                name: "Nadia Berrada",
                age: "29 ans",
                city: "Fès",
                title: "Parfait pour la prévention",
                review: "J'ai commencé tôt pour prévenir le vieillissement. À 29 ans, ma peau est plus lumineuse que jamais. C'est un investissement pour l'avenir, je le recommande à toutes les jeunes femmes!",
                image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=60&h=60&fit=crop&face",
                prevention: true
              },
              {
                name: "Fatima Zahra",
                age: "41 ans", 
                city: "Agadir",
                title: "Adieu les taches et imperfections",
                review: "J'avais des taches dues au soleil et des pores dilatés. En 6 semaines, ma peau est devenue uniforme et lisse. Je me sens tellement plus confiante sans maquillage maintenant!",
                image: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=60&h=60&fit=crop&crop=face",
                skinIssues: true
              },
                {
                name: "أم محمد",
                age: "45 سنة",
                city: "الدار البيضاء",
                title: "والله جلدي ولا فحالو زوين!",
                review: "كنت كنقول راه ديال الخريطة خلاص، بصح من بعد ما استعملت هاد الآلة 3 أسابيع، جلدي ولا ناعم وفيه إشراق. الصحابات ديالي كيسولوني شنو السر ديالي! والله منصح بيه كل وحدة",
                image: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=60&h=60&fit=crop&crop=face",
                beforeAfter: true
              },
              {
                name: "لالة خديجة",
                age: "38 سنة", 
                city: "الرباط",
                title: "شفت النتيجة من أول أسبوع!",
                review: "أنا خدامة فصالون التجميل وكنت شاكة فيه، بصح هاد الآلة الصغيرة كتعمل المعجزات! دابا كننصح بيها لكل الزبونات ديالي. الملمس ديال البشرة تبدل بلكامل",
                image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&h=60&fit=crop&crop=face",
                verified: true
              },
              {
                name: "الحاجة فاطمة",
                age: "52 سنة",
                city: "مراكش", 
                title: "كنبان صغيرة ب10 سنين!",
                review: "من بعد سن اليأس، جلدي خسر كل المرونة ديالو. SkinGlow عطاني الثقة فالنفس مرة أخرى. حتى راجلي لاحظ الفرق! ولا السر ديال الجمال ديالي كل نهار",
                image: "https://images.unsplash.com/photo-1542103749-8ef59b94f47e?w=60&h=60&fit=crop&crop=face",
                transformation: "52 سنة"
              },
              {
                name: "Samira Alaoui",
                age: "35 ans",
                city: "Tanger",
                title: "Un miracle après ma grossesse", 
                review: "Après ma grossesse, ma peau du visage était relâchée. SkinGlow Pro m'a aidée à retrouver ma peau d'avant. C'est devenu mon moment bien-être quotidien, je ne peux plus m'en passer!",
                image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&crop=face",
                postPregnancy: true
              }
            ].map((review, index) => (
              <div key={index} className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <div className="flex items-center mb-4">
           
                  <div>
                    <h4 className="font-semibold">{review.name}</h4>
                    <p className="text-sm text-gray-500">{review.age} • {review.city}</p>
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                  </div>
                  <div className="ml-auto">
                    {review.verified && (
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
                        Vérifié
                      </span>
                    )}
                    {review.beforeAfter && (
                      <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                        Avant/Après
                      </span>
                    )}
                  </div>
                </div>
                <h3 className="font-semibold text-pink-600 mb-2">"{review.title}"</h3>
                <p className="text-gray-600 italic text-sm">"{review.review}"</p>
                <div className="mt-4 pt-4 border-t border-pink-100">
                  <span className="text-xs text-gray-500">Il y a {Math.floor(Math.random() * 30) + 1} jours</span>
                </div>
              </div>
            ))}
          </div>
          
          {/* Trust badges */}
          <div className="mt-12 text-center">
            <div className="inline-flex items-center space-x-6 bg-white rounded-2xl px-8 py-4 shadow-lg">
              <div className="text-center">
                <div className="text-2xl font-bold text-pink-600">4.9/5</div>
                <div className="text-sm text-gray-600">Note moyenne</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-pink-600">98%</div>
                <div className="text-sm text-gray-600">Satisfaites</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-pink-600">50K+</div>
                <div className="text-sm text-gray-600">Clientes</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Social Proof Section */}
      <div className="bg-gradient-to-r from-pink-500 to-purple-500 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-2xl sm:text-3xl font-bold mb-8">Rejoignez des Milliers de Femmes Satisfaites</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white bg-opacity-20 rounded-xl p-6">
              <div className="text-3xl font-bold mb-2">50,000+</div>
              <div className="text-sm">Clientes satisfaites</div>
            </div>
            <div className="bg-white bg-opacity-20 rounded-xl p-6">
              <div className="text-3xl font-bold mb-2">2,847</div>
              <div className="text-sm">Avis 5 étoiles</div>
            </div>
            <div className="bg-white bg-opacity-20 rounded-xl p-6">
              <div className="text-3xl font-bold mb-2">98%</div>
              <div className="text-sm">Rachèteraient</div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section - Extended */}
      <div className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">Questions Fréquentes</h2>
          <div className="space-y-6">
            {[
              {
                q: "À partir de quel âge puis-je utiliser SkinGlow Pro™?",
                a: "SkinGlow Pro™ convient à tous les âges. Les jeunes femmes (25+) peuvent l'utiliser en prévention, tandis que les femmes plus matures verront des résultats anti-âge remarquables."
              },
              {
                q: "À quelle fréquence dois-je utiliser l'appareil?",
                a: "Pour des résultats optimaux, nous recommandons 15-20 minutes par zone, 3-4 fois par semaine. Les premiers résultats sont visibles après 2-3 semaines d'utilisation régulière."
              },
              {
                q: "SkinGlow Pro™ convient-il aux peaux sensibles?",
                a: "Absolument! L'appareil est conçu avec des matériaux hypoallergéniques et dispose de plusieurs niveaux d'intensité pour s'adapter à tous types de peau, même les plus sensibles."
              },
              {
                q: "Puis-je l'utiliser avec mes produits de soin habituels?",
                a: "Oui, SkinGlow Pro™ améliore même l'absorption de vos sérums et crèmes. Nous recommandons d'appliquer votre soin avant utilisation pour des résultats décuplés."
              },
              {
                q: "Combien de temps dure la batterie?",
                a: "La batterie lithium haute performance offre jusqu'à 3 heures d'utilisation continue. Le chargement complet se fait en 2 heures via le câble USB inclus."
              },
              {
                q: "Y a-t-il des contre-indications?",
                a: "SkinGlow Pro™ ne doit pas être utilisé par les femmes enceintes, les personnes avec des implants métalliques au visage, ou en cas de problèmes dermatologiques graves."
              },
              {
                q: "Que comprend exactement ma commande?",
                a: "Vous recevez: SkinGlow Pro™, câble de charge USB, guide d'utilisation détaillé, et actuellement nos 3 bonus gratuits d'une valeur de €93."
              },
              {
                q: "La livraison est-elle vraiment gratuite et rapide?",
                a: "Oui! Livraison gratuite dans tout le Maroc. 24-48h pour les grandes villes, 3-5 jours pour les autres régions. Suivi en temps réel de votre commande."
              },
              {
                q: "Comment fonctionne la garantie?",
                a: "Garantie satisfait ou remboursé 30 jours. Si vous n'êtes pas entièrement satisfaite, retournez l'appareil pour un remboursement complet, sans questions."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <h3 className="font-semibold mb-3 text-gray-900">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Urgency Section */}
      <div className="bg-gradient-to-r from-red-500 to-pink-500 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6">⚡ ATTENTION: Offre Limitée ⚡</h2>
          <div className="bg-white bg-opacity-20 rounded-2xl p-6 mb-8">
            <div className="grid md:grid-cols-2 gap-6 text-lg">
              <div>
                <div className="font-bold mb-2">🔥 Stock Limité</div>
                <div className="text-sm">Seulement 47 unités restantes</div>
              </div>
              <div>
                <div className="font-bold mb-2">⏰ Offre Expire</div>
                <div className="text-sm">Dans moins de 24 heures</div>
              </div>
            </div>
          </div>
          <p className="text-xl mb-6">Ne laissez pas passer cette opportunité unique de transformer votre peau à -40%</p>
          <button
            onClick={() => scrollToSection('produit')}
            className="bg-white text-red-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-colors transform hover:scale-105 shadow-lg"
          >
            PROFITER DE L'OFFRE MAINTENANT
          </button>
        </div>
      </div>

      {/* Contact Section */}
      <div id="contact" className="bg-gradient-to-r from-pink-500 to-purple-500 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl sm:text-4xl font-bold mb-8">Une Question? Nous Sommes Là Pour Vous</h2>
          <p className="text-xl mb-12">Notre équipe d'expertes beauté est disponible 7j/7 pour vous conseiller</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white bg-opacity-20 rounded-2xl p-6">
              <div className="w-16 h-16 mx-auto mb-4 bg-white bg-opacity-30 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.106"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4">WhatsApp</h3>
              <p className="text-pink-100 mb-2">+212 6XX XXX XXX</p>
              <p className="text-sm text-pink-100">Réponse immédiate 7j/7</p>
              <p className="text-sm text-pink-100">Conseils beauté personnalisés</p>
            </div>
            <div className="bg-white bg-opacity-20 rounded-2xl p-6">
              <div className="w-16 h-16 mx-auto mb-4 bg-white bg-opacity-30 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4">Email Support</h3>
              <p className="text-pink-100 mb-2">contact@skinglow-pro.ma</p>
              <p className="text-sm text-pink-100">Support technique 24h</p>
              <p className="text-sm text-pink-100">Questions sur votre commande</p>
            </div>
            <div className="bg-white bg-opacity-20 rounded-2xl p-6 sm:col-span-2 lg:col-span-1">
              <div className="w-16 h-16 mx-auto mb-4 bg-white bg-opacity-30 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4">Showroom</h3>
              <p className="text-pink-100 mb-2">Casablanca, Maroc</p>
              <p className="text-sm text-pink-100">Essai gratuit sur RDV</p>
              <p className="text-sm text-pink-100">Livraison dans tout le royaume</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-2">
              <div className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent mb-4">
                SkinGlow Pro
              </div>
              <p className="text-gray-300 mb-6">
                Révolutionnez votre routine beauté avec la technologie la plus avancée. 
                SkinGlow Pro™ : votre secret pour une peau visiblement plus jeune et éclatante.
              </p>
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center">
                  <span className="text-sm font-bold">FB</span>
                </div>
                <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center">
                  <span className="text-sm font-bold">IG</span>
                </div>
                <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center">
                  <span className="text-sm font-bold">TT</span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Garanties</h3>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li>✓ Satisfait ou remboursé 30j</li>
                <li>✓ Livraison gratuite 24-48h</li>
                <li>✓ Support expert 7j/7</li>
                <li>✓ Paiement 100% sécurisé</li>
                <li>✓ Garantie technique 2 ans</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Certifications</h3>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li>🏆 Approuvé par les dermatologues</li>
                <li>🔬 Tests cliniques validés</li>
                <li>🌿 Matériaux hypoallergéniques</li>
                <li>⭐ Prix innovation beauté 2024</li>
                <li>🛡️ Norme CE européenne</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-12 pt-8 text-center">
            <p className="text-gray-400">
              &copy; 2024 SkinGlow Pro. Tous droits réservés. 
              <span className="block mt-2">Transformez votre peau, révélez votre beauté naturelle.</span>
            </p>
          </div>
        </div>
      </footer>

          {/* Shopping Cart Sidebar */}
      {cartOpen && (
        <div className="fixed inset-0 overflow-hidden z-50">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={() => setCartOpen(false)} />
            <div className="fixed inset-y-0 right-0 pl-6 sm:pl-10 max-w-full flex">
              <div className="w-screen max-w-md">
                <div className="h-full flex flex-col bg-white shadow-xl">
                  <div className="flex-1 py-6 overflow-y-auto px-4 sm:px-6">
                    <div className="flex items-start justify-between">
                      <h2 className="text-base sm:text-lg font-medium text-gray-900">Panier</h2>
                      <button
                        onClick={() => setCartOpen(false)}
                        className="ml-3 h-7 w-7 text-gray-400 hover:text-gray-500"
                      >
                        <X className="h-5 sm:h-6 w-5 sm:w-6" />
                      </button>
                    </div>

                    <div className="mt-8">
                      <div className="flow-root">
                        <ul className="-my-6 divide-y divide-gray-200">
                          {cartItems.length === 0 ? (
                            <div className="text-center py-12">
                              <ShoppingCart className="h-10 sm:h-12 w-10 sm:w-12 text-gray-300 mx-auto mb-4" />
                              <p className="text-gray-500 text-sm sm:text-base">Votre panier est vide</p>
                            </div>
                          ) : (
                            cartItems.map((item, index) => (
                              <li key={index} className="py-6 flex">
                                <div className="flex-shrink-0 w-20 sm:w-24 h-20 sm:h-24 border border-gray-200 rounded-md overflow-hidden">
                                  <img
                                    src={item.image}
                                    alt={`Produit ${index + 1}`}
                                    className="w-full h-full object-center object-cover"
                                  />
                                </div>

                                <div className="ml-4 flex-1 flex flex-col">
                                  <div>
                                    <div className="flex justify-between text-sm sm:text-base font-medium text-gray-900">
                                      <h3>RelaxNp™ Anti-Cellulite</h3>
                                      <p className="ml-4">€{item.price}</p>
                                    </div>
                                    <p className="mt-1 text-xs sm:text-sm text-gray-500">Couleur: {item.color}</p>
                                  </div>
                                  <div className="flex-1 flex items-end justify-between text-sm">
                                    <button
                                      type="button"
                                      onClick={() => removeFromCart(index)}
                                      className="font-medium text-green-600 hover:text-green-500 text-xs sm:text-sm"
                                    >
                                      Supprimer
                                    </button>
                                  </div>
                                </div>
                              </li>
                            ))
                          )}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {cartItems.length > 0 && (
                    <div className="border-t border-gray-200 py-6 px-4 sm:px-6">
                      <div className="flex justify-between text-sm sm:text-base font-medium text-gray-900">
                        <p>Total</p>
                        <p>€{(cartItems.length * 59.00).toFixed(2)}</p>
                      </div>
                      <p className="mt-0.5 text-xs sm:text-sm text-gray-500">Frais de livraison calculés à la caisse.</p>
                      <div className="mt-6">
                        <button
                          className="w-full bg-gradient-to-r from-green-500 to-teal-500 text-white py-2 sm:py-3 px-4 sm:px-6 rounded-xl font-semibold hover:from-green-600 hover:to-teal-600 transition-all transform hover:scale-105 shadow-lg flex items-center justify-center text-sm sm:text-base"
                          onClick={() => alert('Redirection vers le paiement...')}
                        >
                          Commander Maintenant
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-40">
        <button
          onClick={() => window.open('https://wa.me/212XXXXXXXXX', '_blank')}
          className="bg-green-500 hover:bg-green-600 text-white p-3 sm:p-4 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-110 flex items-center space-x-2"
        >
          <svg className="w-5 sm:w-6 h-5 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.106"/>
          </svg>
          <span className="hidden sm:block font-medium text-sm">WhatsApp</span>
        </button>
      </div>

      {/* Urgency Banner */}
      <div className="fixed bottom-0 left-0 right-0 bg-red-600 text-white text-center py-2 sm:py-3 z-30 animate-pulse">
        <p className="text-xs sm:text-sm font-medium px-4">
          ⚡ OFFRE LIMITÉE: -40% se termine dans 24h ! Ne ratez pas cette occasion unique !
        </p>
      </div>
    </div>
  )
}

export default App;
             