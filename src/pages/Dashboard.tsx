import React from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatsCard from '../components/StatsCard';

const Dashboard: React.FC = () => {

  const statsData = [
    { title: 'Documents analys?s', value: '1,247', change: '+12.5%', isPositive: true, gradient: 'bg-gradient-to-br from-[#00AEEF] to-[#002D62]' },
    { title: 'Conformit? moyenne', value: '94.8%', change: '+3.2%', isPositive: true, gradient: 'bg-gradient-to-br from-[#2E7D32] to-[#4CAF50]' },
    { title: 'Alertes critiques', value: '23', change: '-8.1%', isPositive: true, gradient: 'bg-gradient-to-br from-[#FF6600] to-[#FF9800]' },
    { title: 'Temps de traitement', value: '2.3s', change: '-15.4%', isPositive: true, gradient: 'bg-gradient-to-br from-[#7B1FA2] to-[#9C27B0]' },
  ];

  const lineChartData = [
    { name: 'Lun', conformes: 45, nonConformes: 5 },
    { name: 'Mar', conformes: 52, nonConformes: 3 },
    { name: 'Mer', conformes: 48, nonConformes: 7 },
    { name: 'Jeu', conformes: 61, nonConformes: 4 },
    { name: 'Ven', conformes: 55, nonConformes: 6 },
    { name: 'Sam', conformes: 38, nonConformes: 2 },
    { name: 'Dim', conformes: 42, nonConformes: 3 },
  ];

  const barChartData = [
    { type: 'Ordonnances', total: 450 },
    { type: 'Devis', total: 380 },
    { type: 'Mutuelles', total: 290 },
    { type: 'Prises en charge', total: 127 },
  ];

  const pieChartData = [
    { name: 'Conformes', value: 847, color: '#4CAF50' },
    { name: 'Non conformes', value: 123, color: '#FF6600' },
    { name: 'En attente', value: 277, color: '#FFD700' },
  ];

  const recentActivities = [
    { id: 1, type: 'Ordonnance', status: 'conforme', client: 'Martin Dubois', time: 'Il y a 5 min', color: 'bg-green-500' },
    { id: 2, type: 'Devis', status: 'alerte', client: 'Sophie Laurent', time: 'Il y a 12 min', color: 'bg-orange-500' },
    { id: 3, type: 'Mutuelle', status: 'conforme', client: 'Pierre Bernard', time: 'Il y a 18 min', color: 'bg-green-500' },
    { id: 4, type: 'Prise en charge', status: 'non conforme', client: 'Marie Petit', time: 'Il y a 25 min', color: 'bg-red-500' },
    { id: 5, type: 'Ordonnance', status: 'conforme', client: 'Jean Moreau', time: 'Il y a 32 min', color: 'bg-green-500' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header />

      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#002D62] mb-2">
              Tableau de bord OptiCheck
            </h2>
            <p className="text-gray-600 text-lg">
              Analyse en temps r?el de vos documents d&apos;optique
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {statsData.map((stat, index) => (
              <StatsCard key={stat.title} {...stat} delay={index * 0.1} />
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-lg"
            >
              <h3 className="text-xl font-bold text-[#002D62] mb-4">Analyses hebdomadaires</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={lineChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                  <XAxis dataKey="name" stroke="#666" />
                  <YAxis stroke="#666" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #e0e0e0', borderRadius: '8px' }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="conformes" stroke="#4CAF50" strokeWidth={3} dot={{ fill: '#4CAF50', r: 5 }} />
                  <Line type="monotone" dataKey="nonConformes" stroke="#FF6600" strokeWidth={3} dot={{ fill: '#FF6600', r: 5 }} />
                </LineChart>
              </ResponsiveContainer>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="bg-white rounded-2xl p-6 shadow-lg"
            >
              <h3 className="text-xl font-bold text-[#002D62] mb-4">R?partition</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieChartData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry: any) => `${entry.name} ${((entry.value / pieChartData.reduce((a, b) => a + b.value, 0)) * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-lg"
            >
              <h3 className="text-xl font-bold text-[#002D62] mb-4">Documents par type</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={barChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                  <XAxis dataKey="type" stroke="#666" />
                  <YAxis stroke="#666" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #e0e0e0', borderRadius: '8px' }}
                  />
                  <Bar dataKey="total" fill="url(#colorGradient)" radius={[8, 8, 0, 0]} />
                  <defs>
                    <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#00AEEF" stopOpacity={1} />
                      <stop offset="100%" stopColor="#002D62" stopOpacity={1} />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="bg-white rounded-2xl p-6 shadow-lg"
            >
              <h3 className="text-xl font-bold text-[#002D62] mb-4">Activit? r?cente</h3>
              <div className="space-y-4 max-h-[300px] overflow-y-auto">
                {recentActivities.map((activity, index) => (
                  <motion.div
                    key={activity.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.2 + index * 0.1 }}
                    whileHover={{ x: 5 }}
                    className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-300"
                  >
                    <div className={`w-3 h-3 rounded-full ${activity.color} mt-1.5 flex-shrink-0`}></div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-800 truncate">{activity.client}</p>
                      <p className="text-xs text-gray-600">{activity.type} - {activity.status}</p>
                      <p className="text-xs text-gray-400">{activity.time}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.5 }}
            className="bg-gradient-to-r from-[#002D62] to-[#00AEEF] rounded-2xl p-8 shadow-xl text-white"
          >
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="mb-6 md:mb-0">
                <h3 className="text-2xl font-bold mb-2">Intelligence Artificielle ChatGPT</h3>
                <p className="text-white/80 mb-4">
                  OCR avanc? et analyse automatique de conformit? en temps r?el
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-[#FFD700] rounded-full"></span>
                    <span>Extraction de texte sur ordonnances</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-[#FFD700] rounded-full"></span>
                    <span>V?rification automatique des mutuelles</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-[#FFD700] rounded-full"></span>
                    <span>Analyse comparative des devis</span>
                  </li>
                </ul>
              </div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex-shrink-0"
              >
                <img
                  src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=300&fit=crop"
                  alt="Intelligence Artificielle"
                  className="w-full md:w-64 h-48 object-cover rounded-lg shadow-lg"
                />
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.5 }}
            className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <motion.div
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-white rounded-2xl p-6 shadow-lg text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-[#00AEEF] to-[#002D62] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl font-bold">?</span>
              </div>
              <h4 className="text-lg font-bold text-[#002D62] mb-2">Traitement ultra-rapide</h4>
              <p className="text-gray-600 text-sm">
                Analyse moyenne en 2.3 secondes par document
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-white rounded-2xl p-6 shadow-lg text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-[#2E7D32] to-[#4CAF50] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl font-bold">??</span>
              </div>
              <h4 className="text-lg font-bold text-[#002D62] mb-2">S?curit? maximale</h4>
              <p className="text-gray-600 text-sm">
                Conformit? RGPD et chiffrement de bout en bout
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-white rounded-2xl p-6 shadow-lg text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-[#7B1FA2] to-[#9C27B0] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl font-bold">??</span>
              </div>
              <h4 className="text-lg font-bold text-[#002D62] mb-2">Statistiques d?taill?es</h4>
              <p className="text-gray-600 text-sm">
                Suivi en temps r?el de tous vos indicateurs
              </p>
            </motion.div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
