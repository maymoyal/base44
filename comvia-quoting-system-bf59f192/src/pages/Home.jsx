import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import KPICard from "@/components/dashboard/KPICard";
import SalesChart from "@/components/dashboard/SalesChart";
import { FileText, Target, TrendingUp, Users, Plus, LayoutGrid } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

export default function Home() {
  const [widgets, setWidgets] = useState(['kpis', 'chart', 'recent']);

  const { data: quotes = [] } = useQuery({
    queryKey: ['quotes'],
    queryFn: () => base44.entities.Quote.list(),
  });

  const { data: customers = [] } = useQuery({
    queryKey: ['customers'],
    queryFn: () => base44.entities.Customer.list(),
  });

  const openQuotes = quotes.filter(q => q.status === 'טיוטה' || q.status === 'נשלח').length;
  const totalProfit = quotes.reduce((sum, q) => sum + (q.total_profit || 0), 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" dir="rtl">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8"
      >
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">מסך הבית</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">סקירה כללית של פעילות המערכת</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700 text-white gap-2 shadow-lg shadow-blue-500/25 border border-blue-500/30">
          <Plus className="w-4 h-4" />
          הוסף רכיב
        </Button>
      </motion.div>

      {/* Widgets Customization Notice */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="border border-blue-100 dark:border-slate-700 bg-gradient-to-l from-blue-50/50 to-white dark:from-slate-800 dark:to-slate-800/50 mb-6 shadow-sm">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
              <LayoutGrid className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-slate-900 dark:text-slate-100">התאם אישית את לוח הבקרה שלך</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">לחץ על "הוסף רכיב" כדי להוסיף גרפים, סטטיסטיקות ותצוגות נוספות</p>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <KPICard
          title="סה״כ הצעות פתוחות"
          value={openQuotes || 12}
          subtitle="מתוך 45 הצעות החודש"
          icon={FileText}
          trend="up"
          trendValue="+15% מהחודש שעבר"
          color="orange"
          index={0}
        />
        <KPICard
          title="יעד מכירות חודשי"
          value="₪125,000"
          subtitle="הושג 78%"
          icon={Target}
          trend="up"
          trendValue="₪97,500 עד כה"
          color="blue"
          index={1}
        />
        <KPICard
          title="רווח משוער"
          value={`₪${(totalProfit || 32500).toLocaleString()}`}
          subtitle="מהצעות שאושרו"
          icon={TrendingUp}
          trend="up"
          trendValue="+22% מהחודש שעבר"
          color="green"
          index={2}
        />
        <KPICard
          title="לקוחות פעילים"
          value={customers.length || 28}
          subtitle="3 לקוחות חדשים החודש"
          icon={Users}
          color="purple"
          index={3}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <SalesChart />
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.4 }}
          className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-blue-100 dark:border-slate-700 p-6"
        >
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">הצעות אחרונות</h3>
          <div className="space-y-4">
            {(quotes.length > 0 ? quotes.slice(0, 5) : [
              { quote_number: '#10024', customer_name: 'אלקטרוניקה בע״מ', total_price: 15200, status: 'נשלח' },
              { quote_number: '#10023', customer_name: 'טכנולוגיות מתקדמות', total_price: 8750, status: 'טיוטה' },
              { quote_number: '#10022', customer_name: 'חשמל ואלקטרוניקה', total_price: 22100, status: 'אושר' },
              { quote_number: '#10021', customer_name: 'מעגלים מודפסים', total_price: 5400, status: 'נשלח' },
            ]).map((quote, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors border border-blue-50 dark:border-slate-600">
                <div>
                  <p className="font-medium text-slate-900 dark:text-slate-100">{quote.customer_name}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{quote.quote_number}</p>
                </div>
                <div className="text-left">
                  <p className="font-semibold text-slate-900 dark:text-slate-100">₪{(quote.total_price || 0).toLocaleString()}</p>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    quote.status === 'אושר' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' :
                    quote.status === 'נשלח' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                    'bg-slate-200 text-slate-600 dark:bg-slate-600 dark:text-slate-300'
                  }`}>
                    {quote.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}