import React, { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import QuoteStepper from "@/components/quote/QuoteStepper";
import DataEntryStep from "@/components/quote/DataEntryStep";
import SupplierSelectionStep from "@/components/quote/SupplierSelectionStep";
import ExportStep from "@/components/quote/ExportStep";
import { motion } from "framer-motion";

const steps = [
  { id: 1, title: "נתונים" },
  { id: 2, title: "בחירת ספקים" },
  { id: 3, title: "סיום וייצוא" },
];

export default function NewQuote() {
  const [currentStep, setCurrentStep] = useState(0);
  const [quoteData, setQuoteData] = useState({
    customer_id: "",
    customer_name: "",
    items: [{ sku: "", quantity: 1, delivery_format: "גלילה" }],
    status: "טיוטה"
  });
  const [createdQuoteNumber, setCreatedQuoteNumber] = useState(null);

  const queryClient = useQueryClient();

  const createQuoteMutation = useMutation({
    mutationFn: (data) => base44.entities.Quote.create(data),
    onSuccess: (result) => {
      queryClient.invalidateQueries({ queryKey: ['quotes'] });
      setCreatedQuoteNumber(`#${10000 + Math.floor(Math.random() * 1000)}`);
    },
  });

  const handleNext = () => {
    if (currentStep === 1) {
      // Calculate totals before creating
      const totalCost = quoteData.items.reduce((sum, item) => sum + (item.unit_price || 0) * item.quantity, 0);
      const totalFinal = quoteData.items.reduce((sum, item) => sum + (item.final_price || 0) * item.quantity, 0);
      const totalProfit = totalFinal - totalCost;

      const quoteToCreate = {
        ...quoteData,
        quote_number: `#${10000 + Math.floor(Math.random() * 1000)}`,
        total_cost: totalCost,
        total_profit: totalProfit,
        total_price: totalFinal,
      };

      createQuoteMutation.mutate(quoteToCreate);
    }
    setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleSave = () => {
    // Already saved via mutation
  };

  const handleCancel = () => {
    setCurrentStep(0);
    setQuoteData({
      customer_id: "",
      customer_name: "",
      items: [{ sku: "", quantity: 1, delivery_format: "גלילה" }],
      status: "טיוטה"
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-2xl font-bold text-slate-900">יצירת הצעת מחיר חדשה</h1>
        <p className="text-slate-500 mt-1">מלא את הפרטים ליצירת הצעה מותאמת אישית</p>
      </motion.div>

      <QuoteStepper currentStep={currentStep} steps={steps} />

      <div className="mt-8">
        {currentStep === 0 && (
          <DataEntryStep
            onNext={handleNext}
            quoteData={quoteData}
            setQuoteData={setQuoteData}
          />
        )}
        {currentStep === 1 && (
          <SupplierSelectionStep
            onNext={handleNext}
            onBack={handleBack}
            quoteData={quoteData}
            setQuoteData={setQuoteData}
          />
        )}
        {currentStep === 2 && (
          <ExportStep
            quoteNumber={createdQuoteNumber || quoteData.quote_number}
            onSave={handleSave}
            onCancel={handleCancel}
          />
        )}
      </div>
    </div>
  );
}