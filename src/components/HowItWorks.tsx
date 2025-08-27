import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'framer-motion';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
      title: "Créez votre profil",
      description: "Inscrivez-vous en quelques minutes et créez votre profil détaillé, qu'importe si vous êtes artisan ou client."
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      ),
      title: "Trouvez le bon artisan",
      description: "Utilisez notre moteur de recherche avancé pour trouver le professionnel qui correspond exactement à vos besoins."
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      ),
      title: "Communiquez directement",
      description: "Échangez via notre système de messagerie sécurisée pour discuter des détails de votre projet."
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "Finalisez votre projet",
      description: "Une fois le travail terminé, évaluez et commentez le service pour aider la communauté."
    }
  ];

  const stats = [
    { value: "12K+", label: "Artisans qualifiés" },
    { value: "35K+", label: "Clients satisfaits" },
    { value: "98%", label: "Taux de satisfaction" },
    { value: "25K+", label: "Projets réalisés" }
  ];

  // Animation de compteur pour les statistiques
  const useCountAnimation = (value: string) => {
    const controls = useAnimation();
    const ref = React.useRef(null);
    const isInView = useInView(ref);
    
    const numericValue = parseInt(value.replace(/[^\d]/g, ''));
    
    useEffect(() => {
      if (isInView) {
        controls.start({
          opacity: 1,
          scale: 1,
          transition: { duration: 0.5 }
        });
      }
    }, [controls, isInView]);
    
    return { ref, controls };
  };

  const lineVariants = {
    hidden: { width: 0 },
    visible: { width: '100%', transition: { duration: 0.8 } }
  };

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        {/* Stats section */}
        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl p-8 mb-20 shadow-xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-white text-center">
            {stats.map((stat, index) => {
              const { ref, controls } = useCountAnimation(stat.value);
              return (
                <motion.div
                  key={index}
                  ref={ref}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={controls}
                  className="flex flex-col items-center"
                >
                  <motion.div 
                    className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    viewport={{ once: true }}
                  >
                    {stat.value}
                  </motion.div>
                  <motion.div 
                    className="text-sm md:text-base opacity-90"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
                    viewport={{ once: true }}
                  >
                    {stat.label}
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* How it works section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold mb-4">Comment ça marche</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            En quelques étapes simples, trouvez l'artisan parfait pour votre projet ou développez votre activité professionnelle.
          </p>
        </motion.div>

        <div className="relative">
          {/* Ligne de connexion */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gray-200 transform -translate-y-1/2 z-0">
            <motion.div 
              className="h-full bg-gradient-to-r from-blue-500 to-cyan-400"
              variants={lineVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: index * 0.2 }}
                viewport={{ once: true, margin: "-100px" }}
                className="flex flex-col items-center text-center"
              >
                <motion.div
                  whileHover={{ 
                    scale: 1.1,
                    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
                  }}
                  className="bg-white w-20 h-20 rounded-full flex items-center justify-center text-blue-500 shadow-lg mb-6 relative"
                >
                  {step.icon}
                  <div className="absolute top-0 right-0 bg-blue-500 w-6 h-6 rounded-full flex items-center justify-center text-white text-sm font-medium">
                    {index + 1}
                  </div>
                </motion.div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-3 px-8 rounded-full font-medium hover:shadow-lg transition-all duration-300"
          >
            Commencer maintenant
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
