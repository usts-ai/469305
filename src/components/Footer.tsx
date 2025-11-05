import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const socialLinks = [
    { name: 'LinkedIn', icon: 'L' },
    { name: 'Twitter', icon: 'T' },
    { name: 'Facebook', icon: 'F' },
  ];

  return (
    <footer className="bg-gradient-to-r from-[#002D62] to-[#00AEEF] text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">OptiCheck</h3>
            <p className="text-sm text-gray-200">
              Solution innovante pour la v?rification automatique de conformit? dans le secteur de l&apos;optique.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2">
              {['Accueil', 'Fonctionnalit?s', 'Tarifs', 'Contact'].map((item) => (
                <motion.li
                  key={item}
                  whileHover={{ x: 5 }}
                  className="transition-transform duration-300"
                >
                  <a href={`#${item.toLowerCase()}`} className="text-sm hover:text-[#FFD700] transition-colors duration-300">
                    {item}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">L?gal</h4>
            <ul className="space-y-2">
              {['Mentions l?gales', 'Politique de confidentialit?', 'CGU', 'RGPD'].map((item) => (
                <motion.li
                  key={item}
                  whileHover={{ x: 5 }}
                  className="transition-transform duration-300"
                >
                  <a href={`#${item.toLowerCase()}`} className="text-sm hover:text-[#FFD700] transition-colors duration-300">
                    {item}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Suivez-nous</h4>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={`#${social.name.toLowerCase()}`}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-white text-[#002D62] rounded-full flex items-center justify-center font-bold hover:bg-[#FFD700] transition-colors duration-300"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
            <div className="mt-6">
              <p className="text-sm mb-2">Newsletter</p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Votre email"
                  className="px-3 py-2 rounded-l-lg text-gray-800 text-sm flex-1"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-2 bg-[#FFD700] text-[#002D62] rounded-r-lg font-semibold text-sm"
                >
                  OK
                </motion.button>
              </div>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="border-t border-white/20 pt-8 text-center text-sm"
        >
          <p>&copy; 2025 OptiCheck. Tous droits r?serv?s.</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
