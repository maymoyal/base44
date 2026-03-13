import React from "react";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, Mail, Phone, MapPin, FileText } from "lucide-react";
import { format } from "date-fns";
import { motion } from "framer-motion";

const statusColors = {
  "טיוטה": "bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300",
  "נשלח": "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  "אושר": "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  "נדחה": "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  "בוטל": "bg-slate-200 text-slate-500 dark:bg-slate-600 dark:text-slate-400"
};

export default function CustomerDetailModal({ customer, open, onOpenChange }) {
  const { data: allQuotes = [] } = useQuery({
    queryKey: ['quotes'],
    queryFn: () => base44.entities.Quote.list(),
    enabled: open,
  });

  const customerQuotes = allQuotes.filter(q => 
    q.customer_id === customer?.id || q.customer_name === customer?.name
  );

  if (!customer) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto dark:bg-slate-800 dark:text-slate-100" dir="rtl">
        <DialogHeader>
          <DialogTitle className="text-2xl dark:text-slate-100">פרטי לקוח</DialogTitle>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* Customer Details */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="border-blue-100 dark:border-slate-700 shadow-sm dark:bg-slate-800">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2 dark:text-slate-100">
                  <Building2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  פרטי התקשרות
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-700/50 border border-slate-100 dark:border-slate-600">
                    <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
                      <Building2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">שם איש קשר</p>
                      <p className="font-semibold text-slate-900 dark:text-slate-100 truncate">{customer.name}</p>
                    </div>
                  </div>

                  {customer.company && (
                    <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-700/50 border border-slate-100 dark:border-slate-600">
                      <div className="w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center flex-shrink-0">
                        <Building2 className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">שם החברה</p>
                        <p className="font-semibold text-slate-900 dark:text-slate-100 truncate">{customer.company}</p>
                      </div>
                    </div>
                  )}

                  {customer.email && (
                    <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-700/50 border border-slate-100 dark:border-slate-600">
                      <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center flex-shrink-0">
                        <Mail className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">אימייל</p>
                        <p className="font-semibold text-slate-900 dark:text-slate-100 truncate">{customer.email}</p>
                      </div>
                    </div>
                  )}

                  {customer.phone && (
                    <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-700/50 border border-slate-100 dark:border-slate-600">
                      <div className="w-10 h-10 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center flex-shrink-0">
                        <Phone className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">טלפון</p>
                        <p className="font-semibold text-slate-900 dark:text-slate-100">{customer.phone}</p>
                      </div>
                    </div>
                  )}

                  {customer.address && (
                    <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-700/50 border border-slate-100 dark:border-slate-600 md:col-span-2">
                      <div className="w-10 h-10 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-5 h-5 text-red-600 dark:text-red-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">כתובת</p>
                        <p className="font-semibold text-slate-900 dark:text-slate-100">{customer.address}</p>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Linked Quotes */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="border-blue-100 dark:border-slate-700 shadow-sm dark:bg-slate-800">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2 dark:text-slate-100">
                  <FileText className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                  הצעות מחיר משויכות
                  <Badge className="mr-2 bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                    {customerQuotes.length} הצעות
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {customerQuotes.length > 0 ? (
                  <div className="rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-slate-50 dark:bg-slate-700/50">
                          <TableHead className="text-right font-semibold dark:text-slate-300">מספר הצעה</TableHead>
                          <TableHead className="text-right font-semibold dark:text-slate-300">תאריך</TableHead>
                          <TableHead className="text-right font-semibold dark:text-slate-300">סטטוס</TableHead>
                          <TableHead className="text-right font-semibold dark:text-slate-300">סה״כ לתשלום</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {customerQuotes.map((quote) => (
                          <TableRow key={quote.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30">
                            <TableCell className="font-mono font-medium dark:text-slate-200">{quote.quote_number}</TableCell>
                            <TableCell className="text-slate-500 dark:text-slate-400">
                              {quote.created_date ? format(new Date(quote.created_date), 'dd/MM/yyyy') : '-'}
                            </TableCell>
                            <TableCell>
                              <Badge className={`${statusColors[quote.status] || statusColors["טיוטה"]} border-0`}>
                                {quote.status}
                              </Badge>
                            </TableCell>
                            <TableCell className="font-bold text-slate-900 dark:text-slate-100">
                              ₪{(quote.total_price || 0).toLocaleString()}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <FileText className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
                    <p className="text-slate-500 dark:text-slate-400">אין הצעות מחיר משויכות ללקוח זה</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </DialogContent>
    </Dialog>
  );
}