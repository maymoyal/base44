import React from "react";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";

export default function KPICard({ title, value, subtitle, icon: Icon, trend, trendValue, color = "orange", index = 0 }) {
  const colorClasses = {
    orange: "from-orange-500 to-orange-600",
    blue: "from-blue-500 to-blue-600",
    green: "from-emerald-500 to-emerald-600",
    purple: "from-purple-500 to-purple-600",
  };

  const bgClasses = {
    orange: "bg-orange-50",
    blue: "bg-blue-50",
    green: "bg-emerald-50",
    purple: "bg-purple-50",
  };

  const iconBgClasses = {
    orange: "bg-orange-500/10 text-orange-600",
    blue: "bg-blue-500/10 text-blue-600",
    green: "bg-emerald-500/10 text-emerald-600",
    purple: "bg-purple-500/10 text-purple-600",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
    >
      <Card className="relative overflow-hidden border border-blue-100 dark:border-slate-700 shadow-lg hover:shadow-xl transition-all duration-300 group dark:bg-slate-800">
        <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-l ${colorClasses[color]}`} />
        
        <div className="p-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">{title}</p>
              <h3 className="text-3xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">{value}</h3>
              {subtitle && (
                <p className="text-sm text-slate-400 dark:text-slate-500 mt-1">{subtitle}</p>
              )}
              {trend && (
                <div className={`flex items-center gap-1 mt-3 text-sm font-medium ${trend === 'up' ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500 dark:text-red-400'}`}>
                  {trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  <span>{trendValue}</span>
                </div>
              )}
            </div>
            
            <div className={`p-3 rounded-xl ${iconBgClasses[color]} transition-transform duration-300 group-hover:scale-110`}>
              <Icon className="w-6 h-6" />
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}