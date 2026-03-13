import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, User, Calendar, DollarSign, Package, TrendingUp, ShoppingCart } from "lucide-react";
import { format } from "date-fns";
import { motion } from "framer-motion";

const statusColors = {
  "טיוטה": "bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300",
  "נשלח": "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  "אושר": "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  "נדחה": "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  "בוטל": "bg-slate-200 text-slate-500 dark:bg-slate-600 dark:text-slate-400"
};

export default function QuoteDetailModal({ quote, open, onOpenChange }) {
  if (!quote) return null;

  const items = quote.items || [];
  const totalCost = quote.total_cost || 0;
  const totalProfit = quote.total_profit || 0;
  const totalPrice = quote.total_price || 0;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto dark:bg-slate-800 dark:text-slate-100" dir="rtl">
        <DialogHeader>
          <DialogTitle className="text-2xl dark:text-slate-100">פרטי הצעת מחיר</DialogTitle>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* Quote Header Details */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="border-blue-100 dark:border-slate-700 shadow-sm dark:bg-slate-800">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2 dark:text-slate-100">
                  <FileText className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                  פרטי ההצעה
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-700/50 border border-slate-100 dark:border-slate-600">
                    <div className="w-10 h-10 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center flex-shrink-0">
                      <FileText className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">מספר הצעה</p>
                      <p className="font-bold text-slate-900 dark:text-slate-100 font-mono">{quote.quote_number}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-700/50 border border-slate-100 dark:border-slate-600">
                    <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
                      <User className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">לקוח</p>
                      <p className="font-semibold text-slate-900 dark:text-slate-100 truncate">{quote.customer_name}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-700/50 border border-slate-100 dark:border-slate-600">
                    <div className="w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">תאריך יצירה</p>
                      <p className="font-semibold text-slate-900 dark:text-slate-100">
                        {quote.created_date ? format(new Date(quote.created_date), 'dd/MM/yyyy') : '-'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-700/50 border border-slate-100 dark:border-slate-600">
                    <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center flex-shrink-0">
                      <Badge className={`${statusColors[quote.status] || statusColors["טיוטה"]}`}>
                        {quote.status}
                      </Badge>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">סטטוס</p>
                      <p className="font-semibold text-slate-900 dark:text-slate-100">{quote.status}</p>
                    </div>
                  </div>
                </div>

                {quote.notes && (
                  <div className="mt-4 p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800">
                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-1 font-medium">הערות</p>
                    <p className="text-sm text-slate-700 dark:text-slate-300">{quote.notes}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Quote Items */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="border-blue-100 dark:border-slate-700 shadow-sm dark:bg-slate-800">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2 dark:text-slate-100">
                  <Package className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  פריטי ההצעה
                  <Badge className="mr-2 bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                    {items.length} פריטים
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {items.length > 0 ? (
                  <div className="rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-slate-50 dark:bg-slate-700/50">
                          <TableHead className="text-right font-semibold dark:text-slate-300">מק״ט</TableHead>
                          <TableHead className="text-right font-semibold dark:text-slate-300">תיאור פריט</TableHead>
                          <TableHead className="text-right font-semibold dark:text-slate-300">כמות</TableHead>
                          <TableHead className="text-right font-semibold dark:text-slate-300">תצורת אספקה</TableHead>
                          <TableHead className="text-right font-semibold dark:text-slate-300">ספק</TableHead>
                          <TableHead className="text-right font-semibold dark:text-slate-300">מחיר יחידה</TableHead>
                          <TableHead className="text-right font-semibold dark:text-slate-300">רווח %</TableHead>
                          <TableHead className="text-right font-semibold dark:text-slate-300">מחיר סופי</TableHead>
                          <TableHead className="text-right font-semibold dark:text-slate-300">סה״כ</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {items.map((item, index) => (
                          <TableRow key={index} className="hover:bg-slate-50 dark:hover:bg-slate-700/30">
                            <TableCell className="font-mono font-medium dark:text-slate-200">{item.sku || '-'}</TableCell>
                            <TableCell className="dark:text-slate-200">{item.description || `רכיב ${item.sku}`}</TableCell>
                            <TableCell className="dark:text-slate-200">{item.quantity}</TableCell>
                            <TableCell>
                              <Badge variant="outline" className="dark:border-slate-600 dark:text-slate-300">
                                {item.delivery_format || '-'}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-slate-600 dark:text-slate-400 text-sm">
                              {item.supplier_name || '-'}
                            </TableCell>
                            <TableCell className="font-semibold dark:text-slate-200">
                              ${(item.unit_price || 0).toFixed(2)}
                            </TableCell>
                            <TableCell>
                              <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 border-0">
                                {item.profit_percent || 0}%
                              </Badge>
                            </TableCell>
                            <TableCell className="font-semibold text-orange-600 dark:text-orange-400">
                              ${(item.final_price || 0).toFixed(2)}
                            </TableCell>
                            <TableCell className="font-bold text-slate-900 dark:text-slate-100">
                              ${((item.final_price || 0) * item.quantity).toFixed(2)}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <ShoppingCart className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
                    <p className="text-slate-500 dark:text-slate-400">אין פריטים בהצעה זו</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Summary Section */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="border-0 bg-gradient-to-l from-slate-900 to-slate-800 dark:from-slate-700 dark:to-slate-800 text-white shadow-xl">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2 text-white">
                  <DollarSign className="w-5 h-5" />
                  סיכום כספי
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <Package className="w-5 h-5 text-slate-300" />
                      <p className="text-slate-300 text-sm font-medium">סה״כ עלות</p>
                    </div>
                    <p className="text-3xl font-bold text-white">${totalCost.toFixed(2)}</p>
                    <p className="text-xs text-slate-400 mt-1">מחיר רכישה מספקים</p>
                  </div>

                  <div className="text-center p-4 rounded-xl bg-emerald-500/20 backdrop-blur-sm border border-emerald-400/30">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <TrendingUp className="w-5 h-5 text-emerald-300" />
                      <p className="text-emerald-100 text-sm font-medium">סה״כ רווח</p>
                    </div>
                    <p className="text-3xl font-bold text-emerald-300">${totalProfit.toFixed(2)}</p>
                    <p className="text-xs text-emerald-200 mt-1">
                      {totalCost > 0 ? `${((totalProfit / totalCost) * 100).toFixed(1)}% מרווח` : '0%'}
                    </p>
                  </div>

                  <div className="text-center p-4 rounded-xl bg-orange-500/20 backdrop-blur-sm border border-orange-400/30">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <DollarSign className="w-5 h-5 text-orange-300" />
                      <p className="text-orange-100 text-sm font-medium">סה״כ להצעה</p>
                    </div>
                    <p className="text-3xl font-bold text-orange-300">${totalPrice.toFixed(2)}</p>
                    <p className="text-xs text-orange-200 mt-1">מחיר ללקוח</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </DialogContent>
    </Dialog>
  );
}