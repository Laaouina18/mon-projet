import React, { useState } from 'react';
import { StarIcon, ShoppingCartIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { StarIcon as StarSolid } from '@heroicons/react/24/solid';

const Product = () => {
  const [selectedColor, setSelectedColor] = useState('white');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [selectedImage, setSelectedImage] = useState('/WhatsApp Image 2025-08-01 à 20.34.22_ccf073eb.jpg');

  const productImages = [
    '/WhatsApp Image 2025-08-01 à 20.34.22_ccf073eb.jpg',
    '/WhatsApp Image 2025-08-01 à 20.34.24_6c0d77b4.jpg',
    '/WhatsApp Image 2025-08-01 à 20.34.27_2f5749f1.jpg',
    '/WhatsApp Image 2025-08-01 à 20.34.30_e2955be5.jpg',
    '/WhatsApp Image 2025-08-01 à 20.34.32_3fdde020.jpg'
  ];

  const colors = [
    { name: 'Blanc', value: 'white' },
    { name: 'Rose', value: 'pink' },
    { name: 'Bleu', value: 'blue' }
  ];

  const addToCart = () => {
    const newItem = {
      id: Date.now(),
      name: 'Masseur Express Pro',
      color: selectedColor,
      price: 129.99,
      quantity: 1,
      image: selectedImage
    };
    setCartItems([...cartItems, newItem]);
    setIsCartOpen(true);
  };

  const removeFromCart = (itemId) => {
    setCartItems(cartItems.filter(item => item.id !== itemId));
  };

  const totalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="lg:grid lg:grid-cols-2 lg:gap-x-8 lg:items-start">
        {/* Image gallery */}
        <div className="flex flex-col">
          <div className="aspect-w-1 aspect-h-1 rounded-lg overflow-hidden">
            <img
              src={selectedImage}
              alt="Masseur Express Pro"
              className="w-full h-full object-center object-cover"
            />
          </div>
          <div className="mt-4 grid grid-cols-5 gap-2">
            {productImages.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(image)}
                className={`aspect-w-1 aspect-h-1 rounded-md overflow-hidden ${selectedImage === image ? 'ring-2 ring-primary' : ''}`}
              >
                <img
                  src={image}
                  alt={`Vue ${index + 1}`}
                  className="w-full h-full object-center object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product info */}
        <div className="mt-10 px-4 sm:px-0 sm:mt-16 lg:mt-0">
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">Masseur Express Pro</h1>

          <div className="mt-3">
            <h2 className="sr-only">Product information</h2>
            <p className="text-3xl text-gray-900">129,99 €</p>
          </div>

          <div className="mt-6">
            <h3 className="sr-only">Description</h3>
            <div className="text-base text-gray-700 space-y-6">
              <p>
                Le Masseur Express Pro est votre solution complète pour un massage professionnel à domicile.
                Avec sa technologie avancée et ses multiples têtes de massage, il s'adapte parfaitement à vos besoins.
              </p>
            </div>
          </div>

          <div className="mt-6">
            <div className="mb-8">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Découvrez en vidéo</h3>
              <video
                className="w-full rounded-lg shadow-lg"
                autoPlay
                loop
                muted
                playsInline
              >
                <source src="/WhatsApp Vidéo 2025-08-02 à 20.51.05_a16a53ac.mp4" type="video/mp4" />
                Votre navigateur ne supporte pas la lecture de vidéos.
              </video>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Résultats Avant/Après</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="relative">
                  <img
                    src="https://erasaskincare.com/cdn/shop/files/XPC_Before_After_1_1024x1024.jpg?v=1614797544"
                    alt="Avant le traitement"
                    className="rounded-lg shadow-md"
                  />
                  <span className="absolute top-2 left-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded">Avant</span>
                </div>
                <div className="relative">
                  <img
                    src="https://erasaskincare.com/cdn/shop/files/XPC_Before_After_2_1024x1024.jpg?v=1614797544"
                    alt="Après le traitement"
                    className="rounded-lg shadow-md"
                  />
                  <span className="absolute top-2 left-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded">Après</span>
                </div>
              </div>
            </div>

            <div className="flex items-center">
              <h4 className="text-sm text-gray-900 font-medium">Évaluation</h4>
              <div className="ml-2 flex items-center">
                {[0, 1, 2, 3, 4].map((rating) => (
                  <StarSolid
                    key={rating}
                    className="h-5 w-5 text-yellow-400"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="ml-2 text-sm text-gray-500">(128 avis)</p>
            </div>
          </div>

          <form className="mt-6">
            <div>
              <h3 className="text-sm text-gray-900 font-medium">Couleur</h3>

              <div className="mt-2">
                <div className="flex items-center space-x-3">
                  {colors.map((color) => (
                    <button
                      key={color.value}
                      type="button"
                      className={`relative p-0.5 rounded-full flex items-center justify-center cursor-pointer focus:outline-none ${selectedColor === color.value ? 'ring-2 ring-primary' : ''}`}
                      onClick={() => setSelectedColor(color.value)}
                    >
                      <span className="sr-only">{color.name}</span>
                      <span
                        className={`h-8 w-8 border border-black border-opacity-10 rounded-full ${color.value === 'white' ? 'bg-white' : `bg-${color.value}-500`}`}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={addToCart}
              className="mt-8 w-full bg-gradient-to-r from-green-500 to-teal-500 border border-transparent rounded-md py-3 px-8 flex items-center justify-center text-base font-medium text-white hover:from-green-600 hover:to-teal-600 transform transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
            >
              Ajouter au panier
            </button>
          </form>

          <section aria-labelledby="details-heading" className="mt-12">
            <h2 id="details-heading" className="sr-only">Additional details</h2>

            <div className="border-t divide-y divide-gray-200">
              <div className="py-6">
                <h3 className="text-sm font-medium text-gray-900">Caractéristiques</h3>
                <div className="mt-4">
                  <ul className="list-disc pl-4 space-y-2 text-sm">
                    <li>6 têtes de massage interchangeables</li>
                    <li>20 niveaux d'intensité</li>
                    <li>Batterie longue durée (4-6 heures)</li>
                    <li>Écran LED tactile</li>
                    <li>Ultra silencieux</li>
                    <li>Design ergonomique</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Shopping cart */}
      {isCartOpen && (
        <div className="fixed inset-0 overflow-hidden z-50">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={() => setIsCartOpen(false)} />

            <div className="fixed inset-y-0 right-0 pl-10 max-w-full flex">
              <div className="w-screen max-w-md">
                <div className="h-full flex flex-col bg-white shadow-xl">
                  <div className="flex-1 py-6 overflow-y-auto px-4 sm:px-6">
                    <div className="flex items-start justify-between">
                      <h2 className="text-lg font-medium text-gray-900">Panier</h2>
                      <div className="ml-3 h-7 flex items-center">
                        <button
                          type="button"
                          className="-m-2 p-2 text-gray-400 hover:text-gray-500"
                          onClick={() => setIsCartOpen(false)}
                        >
                          <span className="sr-only">Fermer</span>
                          <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    <div className="mt-8">
                      <div className="flow-root">
                        <ul className="-my-6 divide-y divide-gray-200">
                          {cartItems.map((item) => (
                            <li key={item.id} className="py-6 flex">
                              <div className="flex-shrink-0 w-24 h-24 border border-gray-200 rounded-md overflow-hidden">
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  className="w-full h-full object-center object-cover"
                                />
                              </div>

                              <div className="ml-4 flex-1 flex flex-col">
                                <div>
                                  <div className="flex justify-between text-base font-medium text-gray-900">
                                    <h3>{item.name}</h3>
                                    <p className="ml-4">{item.price.toFixed(2)} €</p>
                                  </div>
                                  <p className="mt-1 text-sm text-gray-500">{item.color}</p>
                                </div>
                                <div className="flex-1 flex items-end justify-between text-sm">
                                  <p className="text-gray-500">Qté {item.quantity}</p>

                                  <div className="flex">
                                    <button
                                      type="button"
                                      className="font-medium text-primary hover:text-primary/90"
                                      onClick={() => removeFromCart(item.id)}
                                    >
                                      Supprimer
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-gray-200 py-6 px-4 sm:px-6">
                    <div className="flex justify-between text-base font-medium text-gray-900">
                      <p>Sous-total</p>
                      <p>{totalPrice.toFixed(2)} €</p>
                    </div>
                    <p className="mt-0.5 text-sm text-gray-500">Frais de livraison calculés à la commande.</p>
                    <div className="mt-6">
                      <a
                        href="#"
                        className="flex justify-center items-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-primary hover:bg-primary/90"
                      >
                        Commander
                      </a>
                    </div>
                    <div className="mt-6 flex justify-center text-sm text-center text-gray-500">
                      <p>
                        ou{' '}
                        <button
                          type="button"
                          className="text-primary font-medium hover:text-primary/90"
                          onClick={() => setIsCartOpen(false)}
                        >
                          Continuer vos achats
                          <span aria-hidden="true"> &rarr;</span>
                        </button>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Product;