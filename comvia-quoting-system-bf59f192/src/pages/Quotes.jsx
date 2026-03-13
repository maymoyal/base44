import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Search, Eye, Trash2, FileText, Download, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { format } from "date-fns";
import QuoteDetailModal from "@/components/quotes/QuoteDetailModal";

const statusColors = {
  "טיוטה": "bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300",
  "נשלח": "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  "אושר": "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  "נדחה": "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  "בוטל": "bg-slate-200 text-slate-500 dark:bg-slate-600 dark:text-slate-400"
};

export default function Quotes() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedQuote, setSelectedQuote] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const queryClient = useQueryClient();

  const { data: quotes = [] } = useQuery({
    queryKey: ['quotes'],
    queryFn: () => base44.entities.Quote.list('-created_date'),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.Quote.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['quotes'] });
    },
  });

  const updateStatusMutation = useMutation({
    mutationFn: ({ id, status }) => base44.entities.Quote.update(id, { status }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['quotes'] });
    },
  });

  const filteredQuotes = quotes.filter(q => {
    const matchesSearch = q.customer_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.quote_number?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || q.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleViewDetails = (quote) => {
    setSelectedQuote(quote);
    setIsDetailOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" dir="rtl">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8"
      >
        <div>
          <h1 className="text-2xl font-bold text-slate-900">הצעות מחיר</h1>
          <p className="text-slate-500 mt-1">ניהול וצפייה בהצעות מחיר</p>
        </div>
        <Link to={createPageUrl("NewQuote")}>
          <Button className="bg-orange-500 hover:bg-orange-600 text-white gap-2 shadow-lg shadow-orange-500/25">
            <Plus className="w-4 h-4" />
            הצעה חדשה
          </Button>
        </Link>
      </motion.div>

      <Card className="border-0 shadow-lg shadow-slate-900/5">
        <CardHeader className="pb-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                placeholder="חיפוש הצעות..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pr-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="כל הסטטוסים" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">כל הסטטוסים</SelectItem>
                <SelectItem value="טיוטה">טיוטה</SelectItem>
                <SelectItem value="נשלח">נשלח</SelectItem>
                <SelectItem value="אושר">אושר</SelectItem>
                <SelectItem value="נדחה">נדחה</SelectItem>
                <SelectItem value="בוטל">בוטל</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          {filteredQuotes.length > 0 ? (
            <div className="rounded-xl border border-slate-200 overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-slate-50">
                    <TableHead className="text-right font-semibold">מספר הצעה</TableHead>
                    <TableHead className="text-right font-semibold">לקוח</TableHead>
                    <TableHead className="text-right font-semibold">תאריך</TableHead>
                    <TableHead className="text-right font-semibold">סכום</TableHead>
                    <TableHead className="text-right font-semibold">רווח</TableHead>
                    <TableHead className="text-right font-semibold">סטטוס</TableHead>
                    <TableHead className="w-40"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredQuotes.map((quote) => (
                    <TableRow 
                      key={quote.id} 
                      className="hover:bg-slate-50/50 dark:hover:bg-slate-700/30 cursor-pointer"
                      onClick={() => handleViewDetails(quote)}
                    >
                      <TableCell className="font-mono font-medium dark:text-slate-200">{quote.quote_number}</TableCell>
                      <TableCell className="font-medium dark:text-slate-200">{quote.customer_name}</TableCell>
                      <TableCell className="text-slate-500 dark:text-slate-400">
                        {quote.created_date ? format(new Date(quote.created_date), 'dd/MM/yyyy') : '-'}
                      </TableCell>
                      <TableCell className="font-semibold dark:text-slate-200">
                        ${(quote.total_price || 0).toFixed(2)}
                      </TableCell>
                      <TableCell className="text-emerald-600 dark:text-emerald-400 font-semibold">
                        ${(quote.total_profit || 0).toFixed(2)}
                      </TableCell>
                      <TableCell onClick={(e) => e.stopPropagation()}>
                        <Select 
                          value={quote.status} 
                          onValueChange={(value) => updateStatusMutation.mutate({ id: quote.id, status: value })}
                        >
                          <SelectTrigger className="h-8 w-28 border-0">
                            <Badge className={`${statusColors[quote.status] || statusColors["טיוטה"]} border-0`}>
                              {quote.status}
                            </Badge>
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="טיוטה">טיוטה</SelectItem>
                            <SelectItem value="נשלח">נשלח</SelectItem>
                            <SelectItem value="אושר">אושר</SelectItem>
                            <SelectItem value="נדחה">נדחה</SelectItem>
                            <SelectItem value="בוטל">בוטל</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell onClick={(e) => e.stopPropagation()}>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="icon" title="צפה בפרטים" onClick={() => handleViewDetails(quote)}>
                            <Eye className="w-4 h-4 text-blue-500 dark:text-blue-400" />
                          </Button>
                          <Button variant="ghost" size="icon" title="הורד PDF">
                            <Download className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                          </Button>
                          <Button variant="ghost" size="icon" title="שלח במייל">
                            <Mail className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteMutation.mutate(quote.id);
                            }}
                            title="מחק"
                          >
                            <Trash2 className="w-4 h-4 text-red-500 dark:text-red-400" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="text-center py-12">
              <FileText className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-500">אין הצעות מחיר להצגה</p>
              <Link to={createPageUrl("NewQuote")}>
                <Button className="mt-4 bg-orange-500 hover:bg-orange-600 text-white gap-2">
                  <Plus className="w-4 h-4" />
                  צור הצעה ראשונה
                </Button>
              </Link>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quote Detail Modal */}
      <QuoteDetailModal
        quote={selectedQuote}
        open={isDetailOpen}
        onOpenChange={setIsDetailOpen}
      />
    </div>
  );
}