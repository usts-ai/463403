import React from 'react';
import { motion } from 'framer-motion';

const CallToAction: React.FC = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-blue-600 to-cyan-500 relative overflow-hidden">
      {/* Cercles décoratifs */}
      <motion.div 
        className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full"
        animate={{ 
          scale: [1, 1.2, 1],
          x: [0, 20, 0],
          y: [0, -20, 0] 
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      
      <motion.div 
        className="absolute bottom-0 left-0 w-96 h-96 bg-white opacity-10 rounded-full"
        animate={{ 
          scale: [1, 1.1, 1],
          x: [0, -10, 0],
          y: [0, 10, 0] 
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center text-white">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            Prêt à transformer votre façon de trouver des artisans ou de développer votre activité ?
          </motion.h2>
          
          <motion.p 
            className="text-lg md:text-xl opacity-90 mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Rejoignez des milliers d'utilisateurs satisfaits et commencez dès aujourd'hui. L'inscription ne prend que quelques minutes !
          </motion.p>
          
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
              className="bg-white text-blue-600 font-medium py-3 px-8 rounded-full hover:shadow-lg transition-all duration-300"
            >
              Je suis un artisan
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
              className="bg-blue-800 text-white font-medium py-3 px-8 rounded-full hover:shadow-lg transition-all duration-300"
            >
              Je cherche un artisan
            </motion.button>
          </div>
          
          <motion.div 
            className="mt-10 text-sm opacity-80"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <p>Déjà plus de 45 000 utilisateurs nous font confiance</p>
          </motion.div>
        </div>
        
        <motion.div 
          className="flex justify-center items-center mt-12 space-x-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center">
            <div className="bg-white rounded-lg p-3 shadow-lg">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10 0a10 10 0 1010 10A10.011 10.011 0 0010 0zM8.711 14.929l-4.3-4.27 1.2-1.23 3.075 3.054 5.6-5.858 1.257 1.171-6.832 7.131z" />
              </svg>
            </div>
            <div className="ml-4 text-white">
              <div className="font-semibold">Inscription gratuite</div>
              <div className="opacity-70 text-sm">Sans engagement</div>
            </div>
          </div>
          
          <div className="hidden md:flex items-center">
            <div className="bg-white rounded-lg p-3 shadow-lg">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <div className="ml-4 text-white">
              <div className="font-semibold">Sécurisé</div>
              <div className="opacity-70 text-sm">Données protégées</div>
            </div>
          </div>
          
          <div className="hidden md:flex items-center">
            <div className="bg-white rounded-lg p-3 shadow-lg">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <div className="ml-4 text-white">
              <div className="font-semibold">Efficace</div>
              <div className="opacity-70 text-sm">Résultats rapides</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CallToAction;
