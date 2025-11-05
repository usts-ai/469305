import React from 'react';
import { motion } from 'framer-motion';

interface StatsCardProps {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  delay: number;
  gradient: string;
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value, change, isPositive, delay, gradient }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ scale: 1.05, y: -5 }}
      className={`${gradient} rounded-2xl p-6 shadow-xl relative overflow-hidden`}
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
      <div className="relative z-10">
        <h3 className="text-white/80 text-sm font-medium mb-2">{title}</h3>
        <p className="text-white text-3xl font-bold mb-2">{value}</p>
        <div className="flex items-center space-x-2">
          <span className={`text-sm font-semibold ${isPositive ? 'text-green-300' : 'text-red-300'}`}>
            {isPositive ? '?' : '?'} {change}
          </span>
          <span className="text-white/60 text-xs">vs mois dernier</span>
        </div>
      </div>
    </motion.div>
  );
};

export default StatsCard;
