import { motion } from 'motion/react';
import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  trend: number;
  isPositive: boolean;
  delay?: number;
}

export default function StatCard({ icon: Icon, label, value, trend, isPositive, delay = 0 }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="glass-panel p-8 border border-white/5 hover:border-zurk-gold/20 transition-all group relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-zurk-gold/5 blur-[40px] rounded-full -z-10 group-hover:bg-zurk-gold/10 transition-all" />
      
      <div className="flex items-center justify-between mb-6">
        <div className="w-12 h-12 rounded-xl bg-zurk-purple border border-white/10 flex items-center justify-center text-zurk-gold group-hover:scale-110 transition-transform">
          <Icon size={24} />
        </div>
        <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${
          isPositive ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'
        }`}>
          {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {trend}%
        </div>
      </div>

      <p className="text-white/40 text-xs font-bold uppercase tracking-widest mb-1">{label}</p>
      <h3 className="text-3xl font-bold tracking-tight">{value}</h3>
    </motion.div>
  );
}
