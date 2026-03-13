import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { motion } from "framer-motion";

const data = [
  { month: "ינואר", sales: 4200, target: 5000 },
  { month: "פברואר", sales: 5800, target: 5000 },
  { month: "מרץ", sales: 4900, target: 5500 },
  { month: "אפריל", sales: 6100, target: 5500 },
  { month: "מאי", sales: 5400, target: 6000 },
  { month: "יוני", sales: 7200, target: 6000 },
  { month: "יולי", sales: 6800, target: 6500 },
  { month: "אוגוסט", sales: 7500, target: 6500 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-4 rounded-xl shadow-xl border border-slate-100">
        <p className="font-semibold text-slate-900 mb-2">{label}</p>
        <div className="space-y-1">
          <p className="text-sm flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-orange-500"></span>
            <span className="text-slate-600">מכירות:</span>
            <span className="font-semibold">₪{payload[0].value.toLocaleString()}</span>
          </p>
          <p className="text-sm flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-slate-300"></span>
            <span className="text-slate-600">יעד:</span>
            <span className="font-semibold">₪{payload[1].value.toLocaleString()}</span>
          </p>
        </div>
      </div>
    );
  }
  return null;
};

export default function SalesChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.4 }}
    >
      <Card className="border border-blue-100 dark:border-slate-700 shadow-lg dark:bg-slate-800">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-semibold text-slate-900 dark:text-slate-100">ביצועי מכירות לפי חודש</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} margin={{ top: 20, right: 20, left: 20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis 
                  dataKey="month" 
                  tick={{ fill: '#64748b', fontSize: 12 }}
                  axisLine={{ stroke: '#e2e8f0' }}
                  tickLine={false}
                />
                <YAxis 
                  tick={{ fill: '#64748b', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(value) => `₪${value / 1000}K`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend 
                  formatter={(value) => value === 'sales' ? 'מכירות' : 'יעד'}
                  wrapperStyle={{ paddingTop: '20px' }}
                />
                <Bar 
                  dataKey="sales" 
                  fill="#f97316" 
                  radius={[6, 6, 0, 0]}
                  maxBarSize={40}
                />
                <Bar 
                  dataKey="target" 
                  fill="#cbd5e1" 
                  radius={[6, 6, 0, 0]}
                  maxBarSize={40}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}