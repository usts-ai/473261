import React from 'react';
import { motion } from 'framer-motion';

const Features: React.FC = () => {
  const features = [
    {
      title: 'Évolution des dossiers',
      description: 'Suivi détaillé et traçabilité complète de chaque étape de traitement de vos dossiers clients.',
      stats: '100%',
      label: 'Traçabilité',
    },
    {
      title: 'Communication unifiée',
      description: 'Système intégré de communication entre opérateurs et clients avec notifications en temps réel.',
      stats: '24/7',
      label: 'Disponibilité',
    },
    {
      title: 'Intégration API',
      description: 'Connexion sécurisée avec votre portail web et autres services externes via API REST.',
      stats: '100%',
      label: 'Sécurisé',
    },
  ];

  const workflowSteps = [
    {
      step: '01',
      title: 'Analyse du cahier des charges',
      description: 'Étude approfondie de vos besoins et définition des spécifications techniques.',
    },
    {
      step: '02',
      title: 'Paramétrage Odoo',
      description: 'Configuration complète selon vos fonctionnalités requises et développement des intégrations.',
    },
    {
      step: '03',
      title: 'Tests & Validation',
      description: 'Phase de test complète avec validation client et ajustements si nécessaire.',
    },
    {
      step: '04',
      title: 'Formation Odoo Studio',
      description: 'Formation de votre équipe pour une autonomie totale sur la personnalisation des pages.',
    },
  ];

  return (
    <section id="fonctionnalites" className="py-20 sm:py-24 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#002D62] mb-4">
            Fonctionnalités Principales
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Des outils puissants pour transformer votre gestion d'entreprise
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-t-4 border-[#00AEEF]"
            >
              <div className="text-5xl font-bold text-[#00AEEF] mb-2">{feature.stats}</div>
              <div className="text-sm text-gray-500 mb-4">{feature.label}</div>
              <h3 className="text-xl font-bold text-[#002D62] mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-[#002D62] mb-4">
              Notre Processus
            </h3>
            <p className="text-gray-600">
              Un accompagnement structuré pour garantir le succès de votre projet
            </p>
          </motion.div>

          <div className="relative">
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-[#002D62] via-[#00AEEF] to-[#002D62] transform -translate-y-1/2" />
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {workflowSteps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.6 }}
                  className="relative"
                >
                  <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-[#00AEEF]">
                    <div className="w-16 h-16 bg-gradient-to-br from-[#002D62] to-[#00AEEF] rounded-full flex items-center justify-center text-white font-bold text-xl mb-4 mx-auto">
                      {step.step}
                    </div>
                    <h4 className="text-lg font-bold text-[#002D62] mb-3 text-center">
                      {step.title}
                    </h4>
                    <p className="text-gray-600 text-sm text-center leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
