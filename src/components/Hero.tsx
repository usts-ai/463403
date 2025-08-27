import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchRef.current) {
      searchRef.current.focus();
    }
  }, []);

  return (
    <section className="relative h-screen flex items-center">
      {/* Image d'arrière-plan avec effet de parallaxe */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ 
            y: [0, -15, 0],
            scale: 1
          }}
          transition={{ 
            y: {
              duration: 8,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut"
            },
            scale: { duration: 1.5 }
          }}
          className="w-full h-full"
        >
          <img 
            src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80" 
            alt="Artisan au travail" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-blue-900/80 via-blue-900/70 to-slate-900/90"></div>
        </motion.div>
      </div>
      
      <div className="container mx-auto px-4 z-10 text-center text-white">
        <motion.h1 
          className="text-4xl md:text-5xl font-bold mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Trouvez l'artisan idéal <br className="hidden sm:block" />
          <motion.span 
            className="text-blue-300"
            animate={{ 
              color: ['#60A5FA', '#93C5FD', '#60A5FA']
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity
            }}
          >
            en quelques clics
          </motion.span>
        </motion.h1>
        
        <motion.p 
          className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Mettez en relation avec des professionnels qualifiés près de chez vous pour tous vos projets.
        </motion.p>
        
        <motion.div 
          className="max-w-md mx-auto mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="relative flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute left-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              ref={searchRef}
              type="text"
              placeholder="De quel artisan avez-vous besoin ?"
              className="w-full py-3 pl-10 pr-24 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="absolute right-1 bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 text-white font-medium py-2 px-4 rounded-full"
            >
              Rechercher
            </motion.button>
          </div>
          
          <div className="flex flex-wrap justify-center mt-4 gap-2">
            {['Plombier', 'Électricien', 'Menuisier', 'Peintre'].map((tag, index) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + (index * 0.1) }}
                whileHover={{ scale: 1.1, backgroundColor: '#3B82F6' }}
                className="bg-white/20 text-sm text-white px-3 py-1 rounded-full cursor-pointer backdrop-blur-sm"
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </motion.div>
        
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ 
            y: [0, 10, 0],
          }}
          transition={{ 
            duration: 1.5,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white opacity-70 cursor-pointer" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
