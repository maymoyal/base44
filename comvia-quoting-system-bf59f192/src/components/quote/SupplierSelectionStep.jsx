import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Separator } from "@/components/ui/separator";
import { ChevronDown, ChevronUp, Check, ArrowLeft, ArrowRight, Clock, Lightbulb, AlertCircle, Users } from "lucide-react";
import { motion } from "framer-motion";

const mockSuppliers = [
  { name: "ספק אלקטרוניקה בע״מ", price: 2.45, competitorPrice: 2.60, availability: "במלאי", delivery_days: 3 },
  { name: "רכיבים גלובל", price: 2.68, competitorPrice: 2.50, availability: "במלאי", delivery_days: 5 },
  { name: "טק-סורס", price: 2.32, competitorPrice: 2.45, availability: "זמין להזמנה", delivery_days: 7 },
  { name: "אלקטרו-פארטס", price: 2.55, competitorPrice: 2.70, availability: "במלאי", delivery_days: 2 },
];

const mockSavingOpportunities = {
  0: [
    { type: 'bulk', desc: 'קנה גלילה (5000 יח\') וחסוך 20%', savings: '$15.00', newPrice: '$0.12' },
    { type: 'packaging', desc: 'עבור למגש במקום גלילה - חיסכון 12%', savings: '$9.00', newPrice: '$0.132' },
  ],
  2: [
    { type: 'alternative', desc: 'שנה ל-CAP-220UF - ביצועים דומים, 25% זול יותר', savings: '$20.00', newPrice: '$0.095' },
  ],
};

export default function SupplierSelectionStep({ onNext, onBack, quoteData, setQuoteData }) {
  const [expandedRows, setExpandedRows] = useState({});
  const [selectedSuppliers, setSelectedSuppliers] = useState({});

  // Auto-populate items with mock supplier data if not already set
  React.useEffect(() => {
    if (quoteData.items.length > 0 && !quoteData.items[0].supplier_name) {
      const newItems = quoteData.items.map((item, index) => {
        const supplier = mockSuppliers[index % mockSuppliers.length];
        const profitPercent = 25;
        const unitPrice = supplier.price;
        const finalPrice = unitPrice * (1 + profitPercent / 100);
        
        return {
          ...item,
          supplier_name: supplier.name,
          unit_price: unitPrice,
          profit_percent: profitPercent,
          final_price: finalPrice
        };
      });
      setQuoteData({ ...quoteData, items: newItems });
    }
  }, []);

  const toggleRow = (index) => {
    setExpandedRows({
      ...expandedRows,
      [index]: !expandedRows[index]
    });
  };

  const selectSupplier = (itemIndex, supplier) => {
    setSelectedSuppliers({
      ...selectedSuppliers,
      [itemIndex]: supplier
    });

    const newItems = [...quoteData.items];
    const profitPercent = 25;
    const unitPrice = supplier.price;
    const finalPrice = unitPrice * (1 + profitPercent / 100);
    
    newItems[itemIndex] = {
      ...newItems[itemIndex],
      supplier_name: supplier.name,
      unit_price: unitPrice,
      profit_percent: profitPercent,
      final_price: finalPrice
    };
    
    setQuoteData({ ...quoteData, items: newItems });
  };

  const updateProfitPercent = (index, value) => {
    const newItems = [...quoteData.items];
    const profitPercent = parseFloat(value) || 0;
    const unitPrice = newItems[index].unit_price || 0;
    newItems[index] = {
      ...newItems[index],
      profit_percent: profitPercent,
      final_price: unitPrice * (1 + profitPercent / 100)
    };
    setQuoteData({ ...quoteData, items: newItems });
  };

  const totalCost = quoteData.items.reduce((sum, item) => sum + (item.unit_price || 0) * item.quantity, 0);
  const totalFinal = quoteData.items.reduce((sum, item) => sum + (item.final_price || 0) * item.quantity, 0);
  const totalProfit = totalFinal - totalCost;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="border-0 shadow-lg shadow-slate-900/5 dark:bg-slate-800">
        <CardContent className="p-6">
          <div className="rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-slate-50 dark:bg-slate-700">
                  <TableHead className="w-10"></TableHead>
                  <TableHead className="text-right font-semibold dark:text-slate-300">מק״ט</TableHead>
                  <TableHead className="text-right font-semibold dark:text-slate-300">תיאור פריט</TableHead>
                  <TableHead className="text-right font-semibold dark:text-slate-300">כמות</TableHead>
                  <TableHead className="text-right font-semibold dark:text-slate-300">ספק נבחר</TableHead>
                  <TableHead className="text-right font-semibold dark:text-slate-300">תצורת אספקה</TableHead>
                  <TableHead className="text-right font-semibold dark:text-slate-300">מחיר יחידה</TableHead>
                  <TableHead className="text-right font-semibold dark:text-slate-300">מחיר מתחרים</TableHead>
                  <TableHead className="text-right font-semibold dark:text-slate-300">רווח %</TableHead>
                  <TableHead className="text-right font-semibold dark:text-slate-300">מחיר סופי</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {quoteData.items.map((item, index) => (
                  <Collapsible key={index} open={expandedRows[index]} asChild>
                    <>
                      <TableRow 
                        className="hover:bg-slate-50/50 dark:hover:bg-slate-700/50 cursor-pointer transition-colors"
                        onClick={() => toggleRow(index)}
                      >
                        <TableCell>
                          <CollapsibleTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              {expandedRows[index] ? (
                                <ChevronUp className="w-4 h-4" />
                              ) : (
                                <ChevronDown className="w-4 h-4" />
                              )}
                            </Button>
                          </CollapsibleTrigger>
                        </TableCell>
                        <TableCell className="font-mono text-slate-900 dark:text-slate-200">{item.sku || "-"}</TableCell>
                        <TableCell className="text-slate-600 dark:text-slate-400">{item.description || `רכיב אלקטרוני ${item.sku}`}</TableCell>
                        <TableCell className="dark:text-slate-200">{item.quantity}</TableCell>
                        <TableCell>
                          {item.supplier_name ? (
                            <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 border-0">
                              <Check className="w-3 h-3 mr-1" />
                              {item.supplier_name}
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="text-slate-500 dark:text-slate-400">לא נבחר</Badge>
                          )}
                        </TableCell>
                        <TableCell className="dark:text-slate-200">{item.delivery_format}</TableCell>
                        <TableCell className="font-semibold dark:text-slate-200">
                          <div className="flex items-center gap-2">
                            {item.unit_price ? `$${item.unit_price.toFixed(2)}` : "-"}
                            {mockSavingOpportunities[index] && (
                              <Badge className="bg-orange-500 hover:bg-orange-600 text-white border-0 w-6 h-6 rounded-full p-0 flex items-center justify-center animate-pulse" title="קיימות חלופות חיסכון">
                                <Lightbulb className="w-3 h-3" />
                              </Badge>
                            )}
                          </div>
                        </TableCell>
                        <TableCell className="text-slate-500 dark:text-slate-400">
                          {mockSuppliers[index % mockSuppliers.length]?.competitorPrice 
                            ? `$${mockSuppliers[index % mockSuppliers.length].competitorPrice.toFixed(2)}` 
                            : "-"}
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            value={item.profit_percent || ""}
                            onChange={(e) => updateProfitPercent(index, e.target.value)}
                            onClick={(e) => e.stopPropagation()}
                            className="w-20 h-8 text-center dark:bg-slate-700 dark:text-slate-200"
                            placeholder="25"
                          />
                        </TableCell>
                        <TableCell className="font-bold text-orange-600 dark:text-orange-400">
                          {item.final_price ? `$${item.final_price.toFixed(2)}` : "-"}
                        </TableCell>
                      </TableRow>
                      
                      <CollapsibleContent asChild>
                        <TableRow className="bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-800/50 dark:to-slate-800/30">
                          <TableCell colSpan={10} className="p-0">
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="p-6"
                            >
                              {/* Saving Opportunities Section */}
                              {mockSavingOpportunities[index] && (
                                <div className="mb-6">
                                  <div className="flex items-center gap-2 mb-3">
                                    <div className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center">
                                      <Lightbulb className="w-4 h-4 text-white" />
                                    </div>
                                    <h4 className="font-bold text-base text-slate-900 dark:text-slate-100">
                                      הזדמנויות לחיסכון
                                    </h4>
                                  </div>
                                  <div className="space-y-2">
                                    {mockSavingOpportunities[index].map((opportunity, idx) => (
                                      <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.1 }}
                                        className="p-3 rounded-lg bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 flex items-center justify-between hover:shadow-md transition-shadow"
                                      >
                                        <div className="flex items-start gap-3">
                                          <AlertCircle className="w-5 h-5 text-orange-600 dark:text-orange-400 flex-shrink-0 mt-0.5" />
                                          <div>
                                            <p className="font-semibold text-slate-900 dark:text-slate-100">{opportunity.desc}</p>
                                            <p className="text-sm text-slate-600 dark:text-slate-400">מחיר חדש: <span className="font-bold text-emerald-600 dark:text-emerald-400">{opportunity.newPrice}</span></p>
                                          </div>
                                        </div>
                                        <div className="text-left">
                                          <Badge className="bg-emerald-500 text-white border-0">
                                            חיסכון {opportunity.savings}
                                          </Badge>
                                        </div>
                                      </motion.div>
                                    ))}
                                  </div>
                                </div>
                              )}

                              <Separator className="my-4 dark:bg-slate-700" />

                              {/* Alternative Suppliers Section */}
                              <div>
                                <div className="flex items-center gap-2 mb-3">
                                  <Users className="w-5 h-5 text-blue-500 dark:text-blue-400" />
                                  <h4 className="font-semibold text-sm text-slate-900 dark:text-slate-100">ספקים אלטרנטיביים</h4>
                                </div>
                                <div className="rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden bg-white dark:bg-slate-800">
                                  <Table>
                                    <TableHeader>
                                      <TableRow className="bg-slate-100 dark:bg-slate-700/50">
                                       <TableHead className="text-right text-xs dark:text-slate-300">שם ספק</TableHead>
                                       <TableHead className="text-right text-xs dark:text-slate-300">מחיר</TableHead>
                                       <TableHead className="text-right text-xs dark:text-slate-300">מחיר מתחרים</TableHead>
                                       <TableHead className="text-right text-xs dark:text-slate-300">זמינות</TableHead>
                                       <TableHead className="text-right text-xs dark:text-slate-300">זמן אספקה</TableHead>
                                       <TableHead className="w-32"></TableHead>
                                      </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                      {mockSuppliers.map((supplier, sIndex) => (
                                        <TableRow key={sIndex} className="hover:bg-slate-50 dark:hover:bg-slate-700/30">
                                         <TableCell className="font-medium dark:text-slate-200">{supplier.name}</TableCell>
                                         <TableCell className="font-semibold text-blue-600 dark:text-blue-400">
                                           ${supplier.price.toFixed(2)}
                                         </TableCell>
                                         <TableCell className="text-slate-500 dark:text-slate-400">
                                           ${supplier.competitorPrice.toFixed(2)}
                                         </TableCell>
                                         <TableCell>
                                           <Badge className={
                                             supplier.availability === "במלאי" 
                                               ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 border-0" 
                                               : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400 border-0"
                                           }>
                                             {supplier.availability}
                                           </Badge>
                                         </TableCell>
                                          <TableCell>
                                            <span className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
                                              <Clock className="w-3 h-3" />
                                              {supplier.delivery_days} ימים
                                            </span>
                                          </TableCell>
                                          <TableCell>
                                            <Button
                                              size="sm"
                                              onClick={(e) => {
                                                e.stopPropagation();
                                                selectSupplier(index, supplier);
                                              }}
                                              className={
                                                selectedSuppliers[index]?.name === supplier.name
                                                  ? "bg-emerald-500 hover:bg-emerald-600"
                                                  : "bg-blue-600 hover:bg-blue-700"
                                              }
                                            >
                                              {selectedSuppliers[index]?.name === supplier.name ? (
                                                <>
                                                  <Check className="w-4 h-4 mr-1" />
                                                  נבחר
                                                </>
                                              ) : (
                                                "בחר ספק זה"
                                              )}
                                            </Button>
                                          </TableCell>
                                        </TableRow>
                                      ))}
                                    </TableBody>
                                  </Table>
                                </div>
                              </div>
                            </motion.div>
                          </TableCell>
                        </TableRow>
                      </CollapsibleContent>
                    </>
                  </Collapsible>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Summary Footer */}
          <div className="mt-6 bg-gradient-to-l from-slate-900 to-slate-800 dark:from-slate-700 dark:to-slate-800 rounded-xl p-6 text-white">
            <div className="grid grid-cols-3 gap-8">
              <div className="text-center">
                <p className="text-slate-400 dark:text-slate-300 text-sm mb-1">סה״כ עלות</p>
                <p className="text-2xl font-bold">${totalCost.toFixed(2)}</p>
              </div>
              <div className="text-center border-x border-slate-700 dark:border-slate-600">
                <p className="text-slate-400 dark:text-slate-300 text-sm mb-1">סה״כ רווח</p>
                <p className="text-2xl font-bold text-emerald-400">${totalProfit.toFixed(2)}</p>
              </div>
              <div className="text-center">
                <p className="text-slate-400 dark:text-slate-300 text-sm mb-1">סה״כ להצעה</p>
                <p className="text-2xl font-bold text-orange-400">${totalFinal.toFixed(2)}</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-between mt-8">
            <Button
              variant="outline"
              onClick={onBack}
              className="gap-2 px-6 h-12"
            >
              <ArrowRight className="w-5 h-5" />
              חזור
            </Button>
            <Button
              onClick={onNext}
              disabled={!quoteData.items.every(item => item.supplier_name)}
              className="bg-orange-500 hover:bg-orange-600 text-white gap-2 px-8 h-12 shadow-lg shadow-orange-500/25"
            >
              צור הצעה סופית
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}