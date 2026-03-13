import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, FileText, FileSpreadsheet, Mail, Save, X } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function ExportStep({ quoteNumber, onSave, onCancel }) {
  const exportOptions = [
    {
      title: "ייצוא ל-PDF",
      description: "הורד את ההצעה כקובץ PDF",
      icon: FileText,
      color: "text-red-500",
      bgColor: "bg-red-50 hover:bg-red-100",
    },
    {
      title: "ייצוא ל-Excel",
      description: "הורד את ההצעה כקובץ Excel",
      icon: FileSpreadsheet,
      color: "text-emerald-500",
      bgColor: "bg-emerald-50 hover:bg-emerald-100",
    },
    {
      title: "שליחה במייל",
      description: "שלח את ההצעה ישירות ללקוח",
      icon: Mail,
      color: "text-blue-500",
      bgColor: "bg-blue-50 hover:bg-blue-100",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
    >
      <Card className="border-0 shadow-lg shadow-slate-900/5">
        <CardContent className="p-10">
          {/* Success Message */}
          <div className="text-center mb-10">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <CheckCircle2 className="w-10 h-10 text-emerald-500" />
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-2xl font-bold text-slate-900 mb-2"
            >
              הצעה מספר {quoteNumber} נוצרה בהצלחה!
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-slate-500"
            >
              בחר את אפשרות הייצוא הרצויה או שמור למודול הצעות
            </motion.p>
          </div>

          {/* Export Options */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
            {exportOptions.map((option, index) => (
              <motion.button
                key={option.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className={`p-6 rounded-xl ${option.bgColor} transition-all duration-200 group text-center`}
              >
                <div className={`w-14 h-14 rounded-xl bg-white flex items-center justify-center mx-auto mb-4 shadow-sm group-hover:scale-110 transition-transform`}>
                  <option.icon className={`w-7 h-7 ${option.color}`} />
                </div>
                <h3 className="font-semibold text-slate-900 mb-1">{option.title}</h3>
                <p className="text-sm text-slate-500">{option.description}</p>
              </motion.button>
            ))}
          </div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="flex justify-center gap-4"
          >
            <Button
              variant="outline"
              onClick={onCancel}
              className="gap-2 px-6 h-12 border-slate-300"
            >
              <X className="w-4 h-4" />
              ביטול
            </Button>
            <Link to={createPageUrl("Quotes")}>
              <Button
                onClick={onSave}
                className="bg-orange-500 hover:bg-orange-600 text-white gap-2 px-8 h-12 shadow-lg shadow-orange-500/25"
              >
                <Save className="w-4 h-4" />
                שמור למודול הצעות
              </Button>
            </Link>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  );
}