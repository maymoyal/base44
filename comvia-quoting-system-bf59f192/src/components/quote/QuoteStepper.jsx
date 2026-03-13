import React from "react";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

export default function QuoteStepper({ currentStep, steps }) {
  return (
    <div className="w-full mb-8">
      <div className="flex items-center justify-center">
        {steps.map((step, index) => (
          <React.Fragment key={step.id}>
            <div className="flex flex-col items-center">
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className={`w-12 h-12 rounded-full flex items-center justify-center font-semibold text-lg transition-all duration-300 ${
                  index < currentStep
                    ? "bg-orange-500 text-white shadow-lg shadow-orange-500/30"
                    : index === currentStep
                    ? "bg-slate-900 text-white shadow-lg shadow-slate-900/30"
                    : "bg-slate-100 text-slate-400"
                }`}
              >
                {index < currentStep ? (
                  <Check className="w-6 h-6" />
                ) : (
                  index + 1
                )}
              </motion.div>
              <span className={`mt-2 text-sm font-medium transition-colors ${
                index <= currentStep ? "text-slate-900" : "text-slate-400"
              }`}>
                {step.title}
              </span>
            </div>
            
            {index < steps.length - 1 && (
              <div className="flex-1 mx-4 h-1 rounded-full bg-slate-100 max-w-[100px]">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: index < currentStep ? "100%" : "0%" }}
                  transition={{ duration: 0.4 }}
                  className="h-full bg-orange-500 rounded-full"
                />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}