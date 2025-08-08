import React from 'react';

const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-center mb-8">À propos de nous</h1>

      {/* Histoire de l'entreprise */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Notre Histoire</h2>
        <p className="text-gray-600 mb-4">
          Fondée en 2020, notre entreprise est née d'une vision simple : rendre accessible à tous des solutions de bien-être innovantes et de qualité. Depuis nos débuts, nous nous sommes engagés à développer des produits qui améliorent réellement la qualité de vie de nos clients.
        </p>
        <p className="text-gray-600">
          Notre parcours a été marqué par une croissance constante, alimentée par l'innovation continue et l'écoute attentive des besoins de notre communauté. Aujourd'hui, nous sommes fiers de servir des milliers de clients satisfaits à travers la France.
        </p>
      </div>

      {/* Nos valeurs */}
      <div className="grid md:grid-cols-3 gap-8 mb-12">
        <div className="bg-white rounded-lg shadow-lg p-6 transform transition-all duration-300 hover:scale-105">
          <div className="h-12 w-12 text-green-500 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold mb-2">Qualité</h3>
          <p className="text-gray-600">
            Nous nous engageons à fournir uniquement des produits de la plus haute qualité, testés et approuvés selon les normes les plus strictes.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="h-12 w-12 text-primary mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold mb-2">Innovation</h3>
          <p className="text-gray-600">
            L'innovation est au cœur de notre démarche. Nous recherchons constamment de nouvelles solutions pour améliorer nos produits.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="h-12 w-12 text-primary mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold mb-2">Satisfaction Client</h3>
          <p className="text-gray-600">
            La satisfaction de nos clients est notre priorité absolue. Nous offrons un service client réactif et personnalisé.
          </p>
        </div>
      </div>

      {/* Notre équipe */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">Notre Équipe</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {/* Membre 1 */}
          <div className="text-center">
            <img src="/team/sophie.jpg" alt="Sophie Martin" className="w-32 h-32 mx-auto rounded-full object-cover mb-4 shadow-lg" />
            <h3 className="font-semibold">Sophie Martin</h3>
            <p className="text-gray-600">Directrice Générale</p>
          </div>

          {/* Membre 2 */}
          <div className="text-center">
            <img src="/team/thomas.jpg" alt="Thomas Bernard" className="w-32 h-32 mx-auto rounded-full object-cover mb-4 shadow-lg" />
            <h3 className="font-semibold">Thomas Bernard</h3>
            <p className="text-gray-600">Responsable R&D</p>
          </div>

          {/* Membre 3 */}
          <div className="text-center">
            <img src="/team/marie.jpg" alt="Marie Dubois" className="w-32 h-32 mx-auto rounded-full object-cover mb-4 shadow-lg" />
            <h3 className="font-semibold">Marie Dubois</h3>
            <p className="text-gray-600">Responsable Marketing</p>
          </div>

          {/* Membre 4 */}
          <div className="text-center">
            <img src="/team/lucas.jpg" alt="Lucas Petit" className="w-32 h-32 mx-auto rounded-full object-cover mb-4 shadow-lg" />
            <h3 className="font-semibold">Lucas Petit</h3>
            <p className="text-gray-600">Service Client</p>
          </div>
        </div>
      </div>

      {/* Engagement qualité */}
      <div className="bg-white rounded-lg shadow-lg p-8 transform transition-all duration-300 hover:scale-105">
        <h2 className="text-2xl font-semibold mb-4">Notre Engagement Qualité</h2>
        <p className="text-gray-600 mb-4">
          Chaque produit que nous proposons est soumis à des tests rigoureux pour garantir sa qualité et sa sécurité. Nous travaillons exclusivement avec des fournisseurs certifiés et utilisons des matériaux de première qualité.
        </p>
        <div className="grid md:grid-cols-3 gap-4 mt-6">
          <div className="flex items-center">
            <svg className="h-6 w-6 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>Certifié CE</span>
          </div>
          <div className="flex items-center">
            <svg className="h-6 w-6 text-primary mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>Matériaux premium</span>
          </div>
          <div className="flex items-center">
            <svg className="h-6 w-6 text-primary mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>Tests qualité stricts</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;