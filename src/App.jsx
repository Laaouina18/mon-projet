import { useState } from 'react'
import { Star, ShoppingCart, X, Play, Check, Menu, ChevronDown, Heart, Truck, Shield, Award } from 'lucide-react'

function App() {
  const [color, setColor] = useState('White')
  const [selectedImage, setSelectedImage] = useState('https://electro-mbh.tn/uploads/products/org/produit3521.jpg')
  const [cartOpen, setCartOpen] = useState(false)
  const [cartItems, setCartItems] = useState([])
  const [playingVideo, setPlayingVideo] = useState(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [expandedFaq, setExpandedFaq] = useState(null)

  const productImages = [
    'https://electro-mbh.tn/uploads/products/org/produit3521.jpg',
    'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=500&fit=crop',
    'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=500&h=500&fit=crop',
    'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=500&fit=crop',
    'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=500&h=500&fit=crop',
    'https://images.unsplash.com/photo-1620996084460-a8ace74cf66d?w=500&h=500&fit=crop',
    'https://images.unsplash.com/photo-1594736797933-d0eac8b84fb0?w=500&h=500&fit=crop',
    'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=500&h=500&fit=crop'
  ]

  // Vidéos de transformations corporelles
  const beforeAfterVideos = [
    {
      beforeVideo: 'https://player.vimeo.com/video/123456789',
      afterVideo: 'https://player.vimeo.com/video/987654321',
      beforeImage: 'https://images.unsplash.com/photo-1594736797933-d0eac8b84fb0?w=400&h=600&fit=crop',
      afterImage: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=600&fit=crop',
      description: '8 semaines - Cuisses',
      beforeText: 'Cellulite visible',
      afterText: 'Peau lisse'
    },
    {
      beforeVideo: 'https://player.vimeo.com/video/111222333',
      afterVideo: 'https://player.vimeo.com/video/444555666',
      beforeImage: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=600&fit=crop',
      afterImage: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=600&fit=crop',
      description: '6 semaines - Fesses',
      beforeText: 'Aspect granuleux',
      afterText: 'Fermeté retrouvée'
    },
    {
      beforeVideo: 'https://player.vimeo.com/video/777888999',
      afterVideo: 'https://player.vimeo.com/video/123789456',
      beforeImage: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=400&h=600&fit=crop',
      afterImage: 'https://images.unsplash.com/photo-1594736797933-d0eac8b84fb0?w=400&h=600&fit=crop',
      description: '4 semaines - Bras',
      beforeText: 'Peau relâchée',
      afterText: 'Tonification visible'
    },
    {
      beforeVideo: 'https://player.vimeo.com/video/555666777',
      afterVideo: 'https://player.vimeo.com/video/888999000',
      beforeImage: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=600&fit=crop',
      afterImage: 'https://images.unsplash.com/photo-1594736797933-d0eac8b84fb0?w=400&h=600&fit=crop',
      description: '10 semaines - Ventre',
      beforeText: 'Vergetures',
      afterText: 'Peau uniforme'
    }
  ]

  // Vidéos promotionnelles
  const promoVideos = [
    {
      title: 'Comment utiliser RelaxNp™',
      thumbnail: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop',
      videoUrl: 'https://player.vimeo.com/video/tutorial123',
      duration: '3:45'
    },
    {
      title: 'Massage des cuisses - Technique',
      thumbnail: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=600&h=400&fit=crop',
      videoUrl: 'https://player.vimeo.com/video/tutorial456',
      duration: '2:30'
    },
    {
      title: 'Routine anti-cellulite complète',
      thumbnail: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop',
      videoUrl: 'https://player.vimeo.com/video/tutorial789',
      duration: '5:20'
    }
  ]

  const addToCart = () => {
    setCartItems([...cartItems, { color, image: selectedImage, price: 59.00 }])
    setCartOpen(true)
  }

  const removeFromCart = (index) => {
    setCartItems(cartItems.filter((_, i) => i !== index))
  }

  const playVideo = (videoUrl) => {
    setPlayingVideo(videoUrl)
    setTimeout(() => setPlayingVideo(null), 10000)
  }

  const toggleFaq = (index) => {
    setExpandedFaq(expandedFaq === index ? null : index)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-green-500 to-teal-500 text-white text-center py-2 sm:py-3 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-teal-400 opacity-20"></div>
        <p className="relative z-10 font-medium text-xs sm:text-sm">🚚 Livraison gratuite dans tout le Maroc + Garantie satisfait ou remboursé!</p>
      </div>

      {/* Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-14 sm:h-16 items-center">
            <div className="flex items-center space-x-2">
              <div className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-green-500 to-teal-500 bg-clip-text text-transparent">
                SOLUTION EXPRESS
              </div>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-6 items-center">
              <button
                onClick={() => setCartOpen(true)}
                className="relative text-gray-700 hover:text-green-500 transition-colors"
              >
                <ShoppingCart className="h-6 w-6" />
                {cartItems.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-green-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-medium">
                    {cartItems.length}
                  </span>
                )}
              </button>
              <a href="#accueil" className="text-gray-700 hover:text-green-500 font-medium transition-colors">ACCUEIL</a>
              <a href="#produit" className="text-gray-700 hover:text-green-500 font-medium transition-colors">PRODUIT</a>
              <a href="#temoignages" className="text-gray-700 hover:text-green-500 font-medium transition-colors">TÉMOIGNAGES</a>
              <a href="#suivi" className="text-gray-700 hover:text-green-500 font-medium transition-colors">FAQ</a>
              <a href="#contact" className="text-gray-700 hover:text-green-500 font-medium transition-colors">CONTACT</a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center space-x-3">
              <button
                onClick={() => setCartOpen(true)}
                className="relative text-gray-700 hover:text-green-500 transition-colors"
              >
                <ShoppingCart className="h-5 w-5" />
                {cartItems.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-green-500 text-white rounded-full w-4 h-4 flex items-center justify-center text-xs font-medium">
                    {cartItems.length}
                  </span>
                )}
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-700 hover:text-green-500 transition-colors"
              >
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t border-gray-200 py-4">
              <div className="flex flex-col space-y-3">
                <a 
                  href="#accueil" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-gray-700 hover:text-green-500 font-medium transition-colors px-2 py-1"
                >
                  ACCUEIL
                </a>
                <a 
                  href="#produit" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-gray-700 hover:text-green-500 font-medium transition-colors px-2 py-1"
                >
                  PRODUIT
                </a>
                <a 
                  href="#temoignages" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-gray-700 hover:text-green-500 font-medium transition-colors px-2 py-1"
                >
                  TÉMOIGNAGES
                </a>
                <a 
                  href="#suivi" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-gray-700 hover:text-green-500 font-medium transition-colors px-2 py-1"
                >
                  FAQ
                </a>
                <a 
                  href="#contact" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-gray-700 hover:text-green-500 font-medium transition-colors px-2 py-1"
                >
                  CONTACT
                </a>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Video Section */}
      <div id="accueil" className="bg-white py-6 sm:py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6 sm:mb-10">
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              ⭐ Découvrez la Magie du RelaxNp™ ⭐
            </h1>
            <p className="text-base sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Le masseur anti-cellulite #1 au Maroc - Plus de 10,000 femmes satisfaites !
            </p>
          </div>
          
          <div className="relative rounded-2xl overflow-hidden shadow-2xl mb-8">
            {playingVideo === 'hero' ? (
              <iframe
                src="https://player.vimeo.com/video/456789123?autoplay=1"
                className="w-full h-48 sm:h-80 md:h-96"
                frameBorder="0"
                allow="autoplay; fullscreen"
                allowFullScreen
              ></iframe>
            ) : (
              <div className="aspect-w-16 aspect-h-9 bg-gradient-to-br from-gray-900 to-gray-700">
                <div className="flex items-center justify-center h-48 sm:h-80 md:h-96 cursor-pointer" onClick={() => playVideo('hero')}>
                  <div className="text-center text-white">
                    <div className="w-12 sm:w-20 h-12 sm:h-20 mx-auto mb-4 bg-green-500 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors">
                      <Play className="h-6 sm:h-10 w-6 sm:w-10 ml-1" />
                    </div>
                    <p className="text-sm sm:text-lg">Regardez notre démonstration vidéo</p>
                    <p className="text-xs sm:text-sm text-green-300 mt-2">⏱️ 2 minutes - Découvrez comment ça marche</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-green-600">10,000+</div>
              <div className="text-xs sm:text-sm text-gray-600">Clientes satisfaites</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-green-600">4.8★</div>
              <div className="text-xs sm:text-sm text-gray-600">Note moyenne</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-green-600">95%</div>
              <div className="text-xs sm:text-sm text-gray-600">Résultats visibles</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-green-600">30j</div>
              <div className="text-xs sm:text-sm text-gray-600">Garantie retour</div>
            </div>
          </div>
        </div>
      </div>

      {/* Promotional Videos Section */}
      <div className="bg-gray-50 py-8 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-3xl font-bold text-center mb-6 sm:mb-12">Vidéos Tutoriels & Conseils</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {promoVideos.map((video, index) => (
              <div key={index} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <div className="relative cursor-pointer" onClick={() => playVideo(`promo-${index}`)}>
                  {playingVideo === `promo-${index}` ? (
                    <iframe
                      src={`${video.videoUrl}?autoplay=1`}
                      className="w-full h-32 sm:h-48"
                      frameBorder="0"
                      allow="autoplay; fullscreen"
                      allowFullScreen
                    ></iframe>
                  ) : (
                    <div className="relative">
                      <img src={video.thumbnail} alt={video.title} className="w-full h-32 sm:h-48 object-cover" />
                      <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                        <div className="w-10 sm:w-16 h-10 sm:h-16 bg-white rounded-full flex items-center justify-center">
                          <Play className="h-5 sm:h-8 w-5 sm:w-8 text-black ml-1" />
                        </div>
                      </div>
                      <div className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-xs">
                        {video.duration}
                      </div>
                    </div>
                  )}
                </div>
                <div className="p-3 sm:p-4">
                  <h3 className="font-semibold text-sm sm:text-base mb-2">{video.title}</h3>
                  <p className="text-xs sm:text-sm text-gray-600">Apprenez les meilleures techniques d'utilisation</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Before/After Results with Real Videos */}
      <div className="bg-white py-8 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-3xl font-bold text-center mb-6 sm:mb-12">
            🔥 Résultats Avant/Après Réels de nos Clientes
          </h2>
          <p className="text-center text-gray-600 mb-8 text-sm sm:text-base">
            *Résultats obtenus avec utilisation régulière du RelaxNp™ - Photos non retouchées
          </p>
          <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
            {beforeAfterVideos.map((video, index) => (
              <div key={index} className="bg-gradient-to-r from-green-50 to-teal-50 rounded-2xl p-4 sm:p-6">
                <h3 className="text-center font-semibold mb-4 text-gray-800 text-sm sm:text-lg">{video.description}</h3>
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  <div className="text-center">
                    <div className="relative overflow-hidden rounded-xl cursor-pointer" onClick={() => playVideo(video.beforeVideo)}>
                      {playingVideo === video.beforeVideo ? (
                        <iframe
                          src={`${video.beforeVideo}?autoplay=1&loop=1`}
                          className="w-full h-32 sm:h-56"
                          frameBorder="0"
                          allow="autoplay; fullscreen"
                          allowFullScreen
                        ></iframe>
                      ) : (
                        <div className="relative">
                          <img src={video.beforeImage} alt="Avant" className="w-full h-32 sm:h-56 object-cover" />
                          <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                            AVANT
                          </div>
                          <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                            <div className="w-8 sm:w-12 h-8 sm:h-12 bg-white rounded-full flex items-center justify-center">
                              <Play className="h-4 sm:h-6 w-4 sm:w-6 text-black ml-1" />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-gray-600 mt-2 font-medium">{video.beforeText}</p>
                  </div>
                  <div className="text-center">
                    <div className="relative overflow-hidden rounded-xl cursor-pointer" onClick={() => playVideo(video.afterVideo)}>
                      {playingVideo === video.afterVideo ? (
                        <iframe
                          src={`${video.afterVideo}?autoplay=1&loop=1`}
                          className="w-full h-32 sm:h-56"
                          frameBorder="0"
                          allow="autoplay; fullscreen"
                          allowFullScreen
                        ></iframe>
                      ) : (
                        <div className="relative">
                          <img src={video.afterImage} alt="Après" className="w-full h-32 sm:h-56 object-cover" />
                          <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                            APRÈS
                          </div>
                          <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                            <div className="w-8 sm:w-12 h-8 sm:h-12 bg-white rounded-full flex items-center justify-center">
                              <Play className="h-4 sm:h-6 w-4 sm:w-6 text-black ml-1" />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-green-600 mt-2 font-medium">{video.afterText}</p>
                  </div>
                </div>
                <div className="text-center mt-4">
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">
                    Transformation en {video.description.split(' - ')[0]}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* How it Works */}
      <div className="bg-gray-50 py-8 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-3xl font-bold text-center mb-6 sm:mb-12">Comment Fonctionne le RelaxNp™</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            <div className="bg-white rounded-xl p-4 sm:p-8 shadow-lg text-center hover:shadow-xl transition-shadow">
              <div className="w-12 sm:w-16 h-12 sm:h-16 bg-green-100 rounded-full mx-auto mb-4 sm:mb-6 flex items-center justify-center">
                <span className="text-lg sm:text-2xl font-bold text-green-600">1</span>
              </div>
              <h3 className="text-base sm:text-xl font-semibold mb-3 sm:mb-4">Ciblage Profond des Tissus</h3>
              <p className="text-gray-600 text-sm sm:text-base">Le RelaxNp™ pénètre en profondeur pour décomposer les dépôts de graisse et lisser la peau</p>
            </div>
            <div className="bg-white rounded-xl p-4 sm:p-8 shadow-lg text-center hover:shadow-xl transition-shadow">
              <div className="w-12 sm:w-16 h-12 sm:h-16 bg-green-100 rounded-full mx-auto mb-4 sm:mb-6 flex items-center justify-center">
                <span className="text-lg sm:text-2xl font-bold text-green-600">2</span>
              </div>
              <h3 className="text-base sm:text-xl font-semibold mb-3 sm:mb-4">Technologie Vacuum & Chaleur</h3>
              <p className="text-gray-600 text-sm sm:text-base">La combinaison d'aspiration et de chaleur stimule la circulation et raffermit la peau</p>
            </div>
            <div className="bg-white rounded-xl p-4 sm:p-8 shadow-lg text-center hover:shadow-xl transition-shadow sm:col-span-2 md:col-span-1">
              <div className="w-12 sm:w-16 h-12 sm:h-16 bg-green-100 rounded-full mx-auto mb-4 sm:mb-6 flex items-center justify-center">
                <span className="text-lg sm:text-2xl font-bold text-green-600">3</span>
              </div>
              <h3 className="text-base sm:text-xl font-semibold mb-3 sm:mb-4">Massage aux Billes d'Acier</h3>
              <p className="text-gray-600 text-sm sm:text-base">Les rouleaux intégrés améliorent la circulation et lissent efficacement la texture de la peau</p>
            </div>
          </div>
        </div>
      </div>

      {/* Product Section */}
      <div id="produit" className="bg-white py-8 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-6 sm:gap-12">
            {/* Product Images */}
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 sm:p-6 rounded-2xl shadow-lg">
                <img src={selectedImage} alt="Product" className="w-full h-48 sm:h-80 lg:h-96 object-contain rounded-xl" />
              </div>
              <div className="grid grid-cols-4 gap-2 sm:gap-3">
                {productImages.slice(0, 8).map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(image)}
                    className={`border-2 rounded-xl overflow-hidden transition-all hover:scale-105 ${
                      selectedImage === image ? 'border-green-500 shadow-lg' : 'border-transparent'
                    }`}
                  >
                    <img src={image} alt={`Vue produit ${index + 1}`} className="w-full h-12 sm:h-20 object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-4 sm:space-y-8">
              <div className="bg-gradient-to-r from-green-50 to-teal-50 p-4 sm:p-8 rounded-2xl shadow-lg">
                <div className="text-center mb-4 sm:mb-6">
                  <span className="bg-red-500 text-white px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-bold animate-pulse">
                    🔥 STOCK LIMITÉ - SE VEND RAPIDEMENT !
                  </span>
                </div>
                
                <h1 className="text-xl sm:text-3xl font-bold text-gray-900 mb-4">RelaxNp™ Anti-Cellulite Massager</h1>
                
                <div className="flex items-center mb-4 sm:mb-6">
                  <div className="flex text-yellow-400 mr-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 sm:h-5 w-4 sm:w-5 fill-current" />
                    ))}
                  </div>
                  <span className="text-gray-600 font-medium text-sm sm:text-base">4.8/5 - 2,247 Avis</span>
                </div>

                {/* Price */}
                <div className="mb-4 sm:mb-6">
                  <div className="flex items-center justify-center space-x-4 mb-2">
                    <span className="text-2xl sm:text-4xl font-bold text-green-600">59€</span>
                    <span className="text-lg sm:text-2xl text-gray-400 line-through">99€</span>
                    <span className="bg-red-100 text-red-800 px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium">
                      -40%
                    </span>
                  </div>
                  <p className="text-center text-xs sm:text-sm text-gray-600">
                    ⏰ Offre limitée - Plus que 23h 45min !
                  </p>
                </div>

                {/* Benefits */}
                <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-4 sm:mb-6">
                  <div className="flex items-center space-x-2 text-green-600">
                    <Truck className="h-4 sm:h-5 w-4 sm:w-5" />
                    <span className="text-xs sm:text-sm font-medium">Livraison gratuite</span>
                  </div>
                  <div className="flex items-center space-x-2 text-green-600">
                    <Shield className="h-4 sm:h-5 w-4 sm:w-5" />
                    <span className="text-xs sm:text-sm font-medium">Garantie 30 jours</span>
                  </div>
                  <div className="flex items-center space-x-2 text-green-600">
                    <Award className="h-4 sm:h-5 w-4 sm:w-5" />
                    <span className="text-xs sm:text-sm font-medium">Qualité premium</span>
                  </div>
                  <div className="flex items-center space-x-2 text-green-600">
                    <Heart className="h-4 sm:h-5 w-4 sm:w-5" />
                    <span className="text-xs sm:text-sm font-medium">10k+ satisfaites</span>
                  </div>
                </div>

                <div className="space-y-4 sm:space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">Couleur</label>
                    <div className="flex space-x-3">
                      <button
                        onClick={() => setColor('White')}
                        className={`px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-medium transition-all text-sm sm:text-base ${
                          color === 'White' 
                            ? 'bg-green-500 text-white shadow-lg' 
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        Blanc
                      </button>
                      <button
                        onClick={() => setColor('Green')}
                        className={`px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-medium transition-all text-sm sm:text-base ${
                          color === 'Green' 
                            ? 'bg-green-500 text-white shadow-lg' 
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        Vert
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={addToCart}
                    className="w-full bg-gradient-to-r from-green-500 to-teal-500 text-white py-3 sm:py-4 px-6 sm:px-8 rounded-xl font-semibold text-base sm:text-lg hover:from-green-600 hover:to-teal-600 transition-all transform hover:scale-105 shadow-lg flex items-center justify-center space-x-3"
                  >
                    <ShoppingCart className="h-5 sm:h-6 w-5 sm:w-6" />
                    <span>COMMANDER MAINTENANT</span>
                  </button>

                  <div className="text-center">
                    <p className="text-xs sm:text-sm text-gray-600 mb-2">Paiement sécurisé - Livraison 24-48h</p>
                    <div className="flex justify-center space-x-4">
                      <div className="bg-white px-3 py-1 rounded border text-xs font-medium">VISA</div>
                      <div className="bg-white px-3 py-1 rounded border text-xs font-medium">MASTERCARD</div>
                      <div className="bg-white px-3 py-1 rounded border text-xs font-medium">PAYPAL</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Product Features */}
              <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg">
                <h3 className="text-lg sm:text-xl font-semibold mb-4">Caractéristiques Techniques</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600 text-sm sm:text-base">Puissance</span>
                    <span className="font-medium text-sm sm:text-base">25W</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 text-sm sm:text-base">Batterie</span>
                    <span className="font-medium text-sm sm:text-base">2000mAh - 3h autonomie</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 text-sm sm:text-base">Matériaux</span>
                    <span className="font-medium text-sm sm:text-base">ABS + Acier inoxydable</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 text-sm sm:text-base">Dimensions</span>
                    <span className="font-medium text-sm sm:text-base">15×8×6 cm</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 text-sm sm:text-base">Poids</span>
                    <span className="font-medium text-sm sm:text-base">350g</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="bg-gray-50 py-8 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-3xl font-bold text-center mb-6 sm:mb-12">Pourquoi Choisir RelaxNp™ ?</h2>
          <div className="bg-white rounded-2xl p-4 sm:p-8 shadow-lg">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-4 font-semibold text-sm sm:text-base">Caractéristiques</th>
                    <th className="text-center py-4 font-semibold text-green-600 text-sm sm:text-base">RelaxNp™</th>
                    <th className="text-center py-4 font-semibold text-gray-500 text-sm sm:text-base">Concurrents</th>
                    <th className="text-center py-4 font-semibold text-gray-500 text-sm sm:text-base">Salons</th>
                  </tr>
                </thead>
                <tbody className="space-y-2">
                  {[
                    ['Ciblage Profond des Tissus', true, false, true],
                    ['Technologie Vacuum & Chaleur', true, false, true],
                    ['Massage aux Billes d\'Acier', true, false, false],
                    ['Design Portable & Léger', true, true, false],
                    ['Utilisation à Domicile', true, true, false],
                    ['Prix Abordable', true, false, false],
                    ['Garantie Satisfait ou Remboursé', true, false, false]
                  ].map((feature, index) => (
                    <tr key={index} className="border-b border-gray-100">
                      <td className="py-3 sm:py-4 font-medium text-sm sm:text-base">{feature[0]}</td>
                      <td className="text-center py-3 sm:py-4">
                        {feature[1] ? (
                          <Check className="h-5 sm:h-6 w-5 sm:w-6 text-green-500 mx-auto" />
                        ) : (
                          <span className="text-red-500 text-lg sm:text-xl">✗</span>
                        )}
                      </td>
                      <td className="text-center py-3 sm:py-4">
                        {feature[2] ? (
                          <Check className="h-5 sm:h-6 w-5 sm:w-6 text-green-500 mx-auto" />
                        ) : (
                          <span className="text-red-500 text-lg sm:text-xl">✗</span>
                        )}
                      </td>
                      <td className="text-center py-3 sm:py-4">
                        {feature[3] ? (
                          <Check className="h-5 sm:h-6 w-5 sm:w-6 text-green-500 mx-auto" />
                        ) : (
                          <span className="text-red-500 text-lg sm:text-xl">✗</span>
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

      {/* Customer Reviews */}
      <div id="temoignages" className="bg-white py-8 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-3xl font-bold text-center mb-6 sm:mb-12">
            💬 Plus de 2,000 Témoignages de nos Clientes Marocaines
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[
              {
                name: "Khadija El Mansouri",
                city: "Casablanca",
                age: "32 ans",
                title: "Walah ma kan3ref ana kifach derti hadi !",
                review: "Khti ana knt kankhef mn cellulite f rijlia, daba après 3 semaines ma bqawch ban. RelaxNp vraiment top, kanwsih biha kola nhar ! Rajlia wlaw naeim bzaf.",
                image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop&crop=face",
                rating: 5,
                verified: true
              },
              {
                name: "Aicha Benali",
                city: "Rabat",
                age: "28 ans",
                title: "Ahssan haja shrit f hayati !",
                review: "Lah i3tik saha, ana derti nafs shi massage f salon ghali bzzaf, daba dar kandir biha massage dyali f dar w nta9sa 7 kg ! Bhal hadchi ma sheft.",
                image: "https://images.unsplash.com/photo-1494790108755-2616b332c31b?w=60&h=60&fit=crop&crop=face",
                rating: 5,
                verified: true
              },
              {
                name: "Fatima Zahra Amri",
                city: "Marrakech",
                age: "35 ans",
                title: "Bssah katwli !",
                review: "Smiti 3liha mn khtini w galt njarrbha, wallah ma ndmt ! Daba rajli w yddi bhal qbl ma nzid f wazn. Mercii bzaf ! Kanwsih biha l jamii3.",
                image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=60&h=60&fit=crop&crop=face",
                rating: 5,
                verified: true
              },
              {
                name: "Meryem Tazi",
                city: "Fès",
                age: "30 ans",
                title: "Ma ka tsadq3 !",
                review: "Ana knt kan3ani mn cellulite f bras dyali, daba après shhar w nos ma bqat kayban. Kanbghi nshriha mara okhra l khti ! 3ajiba hadechi bzaf.",
                image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&crop=face",
                rating: 5,
                verified: true
              },
              {
                name: "Salma Idrissi",
                city: "Tanger",
                age: "26 ans",
                title: "Top top !",
                review: "Lah iba3d 3lik shaytan, ana ma knt kanamen bhal had lhadra, lakn tlaqt bssah kaykhdem. Rajli wlaw naeim w smooth ! Ma kantsenna bhal hadechi.",
                image: "https://images.unsplash.com/photo-1499952127939-4bb7ef50e493?w=60&h=60&fit=crop&crop=face",
                rating: 5,
                verified: true
              },
              {
                name: "Zineb Alaoui",
                city: "Agadir",
                age: "29 ans",
                title: "Rebi ykhalik lina !",
                review: "Khti ana drtha 3la janbat dyali w 3la yddi, fiha thermostat lli kaysakhn w vibration top. Bhal massage f spa ! Ma ghadi nwqf mn lstimaal.",
                image: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=60&h=60&fit=crop&crop=face",
                rating: 5,
                verified: true
              },
              {
                name: "Hayat Benjelloun",
                city: "Meknès",
                age: "33 ans",
                title: "3jiba hadechi !",
                review: "Ma kan3refch chno fih hadi lakn kaykhdem 3la sah. Ana drtha kola sbah w lil, w daba peau dyali rah wlat lisse ! Kanshkrek kola wahd.",
                image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&h=60&fit=crop&crop=face",
                rating: 5,
                verified: true
              },
              {
                name: "Laila Chraibi",
                city: "Oujda",
                age: "31 ans",
                title: "Rah hna kayban lfarq !",
                review: "Sbhan lah, ana jrbt bzaf d7wayj lakn RelaxNp howa lli 3tani natayj. Rajli wlaw nakdhin w lisse bhal qbl ! Flus lli srift ma ndmtsh 3lihom.",
                image: "https://images.unsplash.com/photo-1542103749-8ef59b94f47e?w=60&h=60&fit=crop&crop=face",
                rating: 5,
                verified: true
              },
              {
                name: "Nadia Berrada",
                city: "Salé",
                age: "27 ans",
                title: "Hadchi 3jib !",
                review: "Wallah ila ma knt msadqa, ana jrbt f 2 simana w lwla kayban lfarq. Massage dyalo rayh w ja rah bhal lli f spa ! Kandir biha selfie daba hhhh.",
                image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=60&h=60&fit=crop&crop=face",
                rating: 5,
                verified: true
              },
              {
                name: "Sanaa El Idrissi",
                city: "Tétouan",
                age: "34 ans",
                title: "Ma bghit nghyyerha !",
                review: "Ana knt kankhef nlebss maillot de bain, daba wallah ma kankhafsh. RelaxNp ghlbat 3la cellulite dyali f 6 simana ! Nass kay2olouli kifach derti haka.",
                image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=60&h=60&fit=crop&crop=face",
                rating: 5,
                verified: true
              },
              {
                name: "Imane Taoufik",
                city: "Kenitra",
                age: "25 ans",
                title: "Golt njarreb w ma ndmtsh !",
                review: "Khti ana student w ma 3ndish bzaf lflus, lakn hadi tstahal. Drt biha 1 mois w daba jddi wld 3ammti kay2oli chhal nqsti mn wazn hhhhh ma nqstsh walou ghir relaxnp.",
                image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=60&h=60&fit=crop&crop=face",
                rating: 5,
                verified: true
              },
              {
                name: "Rachida Benkirane",
                city: "Safi",
                age: "38 ans",
                title: "B3d 3 wlad hadi 3awntni !",
                review: "Ana 3ndi 3 drari w jismi tghyyer bzaf b3d lwladat. RelaxNp 3awntni nrj3 confident f jismi. Daba kanlebss lli bghit w ma kankhafsh mn hta haja !",
                image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=60&h=60&fit=crop&crop=face",
                rating: 5,
                verified: true
              },
              {
                name: "Kenza Amellal",
                city: "Al Hoceima",
                age: "29 ans",
                title: "Flus mzyana sriftihom !",
                review: "Kankhdem f bureau w ma 3ndish waqt l sport. RelaxNp kaydir liya exercise w massage f nafs lwaqt ! 3la sah hadi technique wla hanya ma kaykhdem.",
                image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=60&h=60&fit=crop&crop=face",
                rating: 5,
                verified: true
              },
              {
                name: "Amina Semlali",
                city: "Beni Mellal",
                age: "36 ans",
                title: "Shahadat mn qalb !",
                review: "Ana jrbt creams ghalia w spa sessions, walakinn walo ma 3ta natayj bhal RelaxNp. Daba 3ndi confidence f jismi w kandir sport b motivation aktar !",
                image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=60&h=60&fit=crop&crop=face",
                rating: 5,
                verified: true
              },
              {
                name: "Siham Kartit",
                city: "Larache",
                age: "32 ans",
                title: "Kanwssi biha kola nhar !",
                review: "Hadi wireless w portable, kandirha m3aya hta lmaktab. Massage relax w kaydir liya good mood kola nhar ! W katsharrg b USB très pratique.",
                image: "https://images.unsplash.com/photo-1592124549473-a86f5896c69f?w=60&h=60&fit=crop&crop=face",
                rating: 5,
                verified: true
              }
            ].map((review, index) => (
              <div key={index} className="bg-gradient-to-r from-green-50 to-teal-50 rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-shadow">
                <div className="flex items-center mb-4">
                  <img src={review.image} alt={review.name} className="w-10 sm:w-12 h-10 sm:h-12 rounded-full mr-3 sm:mr-4" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold text-sm sm:text-base">{review.name}</h4>
                      {review.verified && (
                        <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">✓ Vérifié</span>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-gray-500">{review.city} • {review.age}</p>
                    <div className="flex text-yellow-400 mt-1">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="h-3 sm:h-4 w-3 sm:w-4 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
                <h3 className="font-semibold text-green-600 mb-2 text-sm sm:text-base">"{review.title}"</h3>
                <p className="text-gray-600 italic text-xs sm:text-sm leading-relaxed">"{review.review}"</p>
                <div className="mt-3 text-xs text-gray-500">
                  Il y a {Math.floor(Math.random() * 30) + 1} jours
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <p className="text-gray-600 mb-4 text-sm sm:text-base">Plus de témoignages disponibles sur notre page Facebook</p>
            <button className="bg-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors">
              Voir Plus de Témoignages
            </button>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div id="suivi" className="bg-gray-50 py-8 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-3xl font-bold text-center mb-6 sm:mb-12">Questions Fréquentes</h2>
          <div className="space-y-3 sm:space-y-4">
            {[
              {
                q: "À quelle fréquence dois-je utiliser le RelaxNp™ ?",
                a: "Pour des résultats optimaux, utilisez l'appareil 15-20 minutes par zone, 2-3 fois par semaine. Vous pouvez l'utiliser quotidiennement si votre peau le tolère bien."
              },
              {
                q: "Le RelaxNp™ peut-il être utilisé sur peau sensible ?",
                a: "Oui, l'appareil est conçu avec des matériaux hypoallergéniques et convient à tous types de peau. Commencez par des sessions courtes pour tester la réaction de votre peau."
              },
              {
                q: "Combien de temps pour voir les résultats ?",
                a: "Les premiers résultats sont généralement visibles après 3-4 semaines d'utilisation régulière. Des améliorations significatives apparaissent après 6-8 semaines."
              },
              {
                q: "Comment recharger l'appareil ?",
                a: "Le RelaxNp™ se recharge via câble USB inclus. Charge complète en 2h pour 3h d'autonomie. Indicateur LED pour le niveau de batterie."
              },
              {
                q: "Y a-t-il une garantie ?",
                a: "Nous offrons une garantie satisfait ou remboursé de 30 jours, ainsi qu'une garantie technique de 12 mois contre les défauts de fabrication."
              },
              {
                q: "La livraison est-elle vraiment gratuite ?",
                a: "Oui, nous livrons gratuitement dans tout le Maroc. Livraison en 24-48h dans les grandes villes, 2-4 jours pour les autres régions."
              },
              {
                q: "Puis-je utiliser RelaxNp™ pendant la grossesse ?",
                a: "Par précaution, nous déconseillons l'utilisation pendant la grossesse et l'allaitement. Consultez votre médecin pour plus d'informations."
              },
              {
                q: "Le produit est-il étanche ?",
                a: "RelaxNp™ a une protection IPX4 contre les éclaboussures, mais n'est pas complètement étanche. Évitez l'immersion dans l'eau."
              },
              {
                q: "Comment nettoyer l'appareil ?",
                a: "Nettoyez avec un chiffon humide et du savon doux après chaque utilisation. Séchez complètement avant rangement. Ne pas immerger dans l'eau."
              },
              {
                q: "Puis-je utiliser des crèmes avec l'appareil ?",
                a: "Oui, vous pouvez utiliser votre crème anti-cellulite habituelle pour améliorer l'efficacité. Évitez les huiles qui peuvent endommager l'appareil."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full p-4 sm:p-6 text-left hover:bg-gray-50 transition-colors flex justify-between items-center"
                >
                  <h3 className="font-semibold text-gray-900 text-sm sm:text-base pr-4">{faq.q}</h3>
                  <ChevronDown 
                    className={`h-5 w-5 text-gray-500 transition-transform ${
                      expandedFaq === index ? 'transform rotate-180' : ''
                    }`} 
                  />
                </button>
                {expandedFaq === index && (
                  <div className="px-4 sm:px-6 pb-4 sm:pb-6">
                    <p className="text-gray-600 text-sm sm:text-base leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Limited Time Offer */}
      <div className="bg-gradient-to-r from-red-500 to-pink-500 py-8 sm:py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-2xl sm:text-4xl font-bold mb-4 sm:mb-6">🔥 OFFRE FLASH - DERNIÈRES HEURES !</h2>
          <p className="text-lg sm:text-xl mb-6 sm:mb-8">
            Plus que <span className="font-bold text-yellow-300">23h 45min</span> pour profiter de -40% !
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
            <div className="bg-white bg-opacity-20 rounded-xl p-3 sm:p-4">
              <div className="text-2xl sm:text-3xl font-bold text-yellow-300">23</div>
              <div className="text-xs sm:text-sm">Heures</div>
            </div>
            <div className="bg-white bg-opacity-20 rounded-xl p-3 sm:p-4">
              <div className="text-2xl sm:text-3xl font-bold text-yellow-300">45</div>
              <div className="text-xs sm:text-sm">Minutes</div>
            </div>
            <div className="bg-white bg-opacity-20 rounded-xl p-3 sm:p-4">
              <div className="text-2xl sm:text-3xl font-bold text-yellow-300">32</div>
              <div className="text-xs sm:text-sm">Secondes</div>
            </div>
            <div className="bg-white bg-opacity-20 rounded-xl p-3 sm:p-4">
              <div className="text-2xl sm:text-3xl font-bold text-yellow-300">157</div>
              <div className="text-xs sm:text-sm">En Stock</div>
            </div>
          </div>
          <button
            onClick={addToCart}
            className="bg-white text-red-500 px-8 sm:px-12 py-3 sm:py-4 rounded-xl font-bold text-lg sm:text-xl hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
          >
            PROFITER DE L'OFFRE MAINTENANT !
          </button>
        </div>
      </div>

      {/* Contact Section */}
      <div id="contact" className="bg-gradient-to-r from-green-500 to-teal-500 py-8 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-xl sm:text-3xl font-bold mb-6 sm:mb-8">Contactez-Nous</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="bg-white bg-opacity-10 rounded-xl p-4 sm:p-6">
              <h3 className="text-lg sm:text-xl font-semibold mb-4">WhatsApp 24/7</h3>
              <p className="text-green-100 font-medium text-base sm:text-lg">+212 6XX XXX XXX</p>
              <p className="text-sm text-green-100 mt-2">Réponse immédiate</p>
              <button className="mt-3 bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                Contacter
              </button>
            </div>
            <div className="bg-white bg-opacity-10 rounded-xl p-4 sm:p-6">
              <h3 className="text-lg sm:text-xl font-semibold mb-4">Email Support</h3>
              <p className="text-green-100">contact@solutionexpress.ma</p>
              <p className="text-sm text-green-100 mt-2">Support technique disponible</p>
              <button className="mt-3 bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                Envoyer Email
              </button>
            </div>
            <div className="bg-white bg-opacity-10 rounded-xl p-4 sm:p-6 sm:col-span-2 lg:col-span-1">
              <h3 className="text-lg sm:text-xl font-semibold mb-4">Adresse</h3>
              <p className="text-green-100">Casablanca, Maroc</p>
              <p className="text-sm text-green-100 mt-2">Livraison dans tout le royaume</p>
              <div className="mt-3 flex justify-center space-x-2">
                <span className="bg-green-600 px-2 py-1 rounded text-xs">24-48h</span>
                <span className="bg-green-600 px-2 py-1 rounded text-xs">Gratuit</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 sm:py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <div className="text-center lg:text-left">
              <div className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-green-500 to-teal-500 bg-clip-text text-transparent mb-4">
                SOLUTION EXPRESS
              </div>
              <p className="text-gray-300 text-sm sm:text-base mb-4">
                Votre partenaire beauté et bien-être au Maroc
              </p>
              <div className="flex justify-center lg:justify-start space-x-4">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-sm">FB</div>
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-sm">IG</div>
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-sm">YT</div>
              </div>
            </div>
            
            <div className="text-center lg:text-left">
              <h3 className="text-base sm:text-lg font-semibold mb-4">Liens Rapides</h3>
              <div className="space-y-2">
                <a href="#accueil" className="block text-gray-300 hover:text-white transition-colors text-sm sm:text-base">Accueil</a>
                <a href="#produit" className="block text-gray-300 hover:text-white transition-colors text-sm sm:text-base">Produit</a>
                <a href="#temoignages" className="block text-gray-300 hover:text-white transition-colors text-sm sm:text-base">Témoignages</a>
                <a href="#contact" className="block text-gray-300 hover:text-white transition-colors text-sm sm:text-base">Contact</a>
              </div>
            </div>
            
            <div className="text-center lg:text-left">
              <h3 className="text-base sm:text-lg font-semibold mb-4">Informations</h3>
              <div className="space-y-2">
                <p className="text-gray-300 text-sm sm:text-base">Livraison gratuite</p>
                <p className="text-gray-300 text-sm sm:text-base">Garantie 30 jours</p>
                <p className="text-gray-300 text-sm sm:text-base">Support 24/7</p>
                <p className="text-gray-300 text-sm sm:text-base">Paiement sécurisé</p>
              </div>
            </div>
            
            <div className="text-center lg:text-left">
              <h3 className="text-base sm:text-lg font-semibold mb-4">Newsletter</h3>
              <p className="text-gray-300 text-sm mb-4">Recevez nos offres exclusives</p>
              <div className="flex flex-col sm:flex-row gap-2">
                <input 
                  type="email" 
                  placeholder="Votre email" 
                  className="flex-1 px-3 py-2 rounded-lg text-black text-sm"
                />
                <button className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  S'inscrire
                </button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 sm:mt-12 pt-6 sm:pt-8">
            <div className="flex flex-col sm:flex-row justify-between items-center">
              <p className="text-gray-400 text-xs sm:text-sm mb-4 sm:mb-0">
                &copy; 2024 Solution Express. Tous droits réservés. Transformez votre silhouette naturellement.
              </p>
              <div className="flex space-x-4 text-xs sm:text-sm">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">Mentions légales</a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">CGV</a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">Confidentialité</a>
              </div>
            </div>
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
                      <h2 className="text-base sm:text-lg font-medium text-gray-900">Panier ({cartItems.length})</h2>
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
                              <button
                                onClick={() => setCartOpen(false)}
                                className="mt-4 bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition-colors"
                              >
                                Continuer les achats
                              </button>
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
                                    <div className="mt-2 flex items-center space-x-2">
                                      <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                                        -40% appliquée
                                      </span>
                                    </div>
                                  </div>
                                  <div className="flex-1 flex items-end justify-between text-sm">
                                    <div className="flex items-center space-x-2">
                                      <button className="text-gray-400 hover:text-gray-500">
                                        <span className="sr-only">Diminuer</span>
                                        -
                                      </button>
                                      <span className="text-gray-700">1</span>
                                      <button className="text-gray-400 hover:text-gray-500">
                                        <span className="sr-only">Augmenter</span>
                                        +
                                      </button>
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => removeFromCart(index)}
                                      className="font-medium text-red-600 hover:text-red-500 text-xs sm:text-sm"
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
                      <div className="bg-green-50 p-4 rounded-lg mb-4">
                        <div className="flex items-center">
                          <Truck className="h-5 w-5 text-green-600 mr-2" />
                          <span className="text-sm text-green-800 font-medium">
                            Livraison gratuite incluse !
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex justify-between text-sm font-medium text-gray-900 mb-2">
                        <p>Sous-total</p>
                        <p>€{(cartItems.length * 99.00).toFixed(2)}</p>
                      </div>
                      <div className="flex justify-between text-sm font-medium text-green-600 mb-2">
                        <p>Remise (-40%)</p>
                        <p>-€{(cartItems.length * 40.00).toFixed(2)}</p>
                      </div>
                      <div className="flex justify-between text-base font-bold text-gray-900 mb-4">
                        <p>Total</p>
                        <p>€{(cartItems.length * 59.00).toFixed(2)}</p>
                      </div>
                      
                      <p className="mt-0.5 text-xs sm:text-sm text-gray-500 mb-4">
                        Livraison gratuite • Garantie 30 jours
                      </p>
                      
                      <div className="space-y-3">
                        <button
                          className="w-full bg-gradient-to-r from-green-500 to-teal-500 text-white py-3 px-6 rounded-xl font-semibold hover:from-green-600 hover:to-teal-600 transition-all transform hover:scale-105 shadow-lg text-sm sm:text-base"
                          onClick={() => alert('Redirection vers le paiement sécurisé...')}
                        >
                          Passer Commande - €{(cartItems.length * 59.00).toFixed(2)}
                        </button>
                        
                        <button
                          onClick={() => setCartOpen(false)}
                          className="w-full bg-gray-100 text-gray-800 py-2 px-6 rounded-xl font-medium hover:bg-gray-200 transition-colors text-sm"
                        >
                          Continuer les achats
                        </button>
                      </div>
                      
                      <div className="mt-4 flex justify-center space-x-4">
                        <div className="flex items-center space-x-1">
                          <Shield className="h-4 w-4 text-gray-400" />
                          <span className="text-xs text-gray-500">Paiement sécurisé</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Truck className="h-4 w-4 text-gray-400" />
                          <span className="text-xs text-gray-500">Livraison 24-48h</span>
                        </div>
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
          onClick={() => window.open('https://wa.me/212XXXXXXXXX?text=Salam, bghit n3ref aktar 3la RelaxNp™ massager', '_blank')}
          className="bg-green-500 hover:bg-green-600 text-white p-3 sm:p-4 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-110 flex items-center space-x-2 animate-pulse"
        >
          <svg className="w-5 sm:w-6 h-5 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.106"/>
          </svg>
          <span className="hidden sm:block font-medium text-sm">Commandez maintenant</span>
        </button>
      </div>

      {/* Urgency Banner */}
      <div className="fixed bottom-0 left-0 right-0 bg-red-600 text-white text-center py-2 sm:py-3 z-30">
        <div className="flex items-center justify-center space-x-4">
          <span className="animate-pulse text-xs sm:text-sm font-medium px-4">
            ⚡ OFFRE LIMITÉE: -40% se termine dans 24h ! Plus que 157 en stock !
          </span>
          <button
            onClick={addToCart}
            className="bg-white text-red-600 px-3 py-1 rounded-full text-xs font-bold hover:bg-gray-100 transition-colors"
          >
            COMMANDER
          </button>
        </div>
      </div>
    </div>
  )
}

export default App