import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Trash2, Upload, FileSpreadsheet, Search, ArrowLeft, Briefcase } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const mockOwners = [
  { id: '1', name: 'דני כהן', role: 'מנהל מכירות', avatar: 'ד' },
  { id: '2', name: 'שרה לוי', role: 'נציגת לקוחות', avatar: 'ש' },
  { id: '3', name: 'יוסי אברהם', role: 'מומחה טכני', avatar: 'י' },
];



export default function DataEntryStep({ onNext, quoteData, setQuoteData }) {
  const [activeTab, setActiveTab] = useState("manual");
  const [customerSearch, setCustomerSearch] = useState("");
  const [showCustomerDropdown, setShowCustomerDropdown] = useState(false);
  const [ownerOpen, setOwnerOpen] = useState(false);
  const [selectedOwner, setSelectedOwner] = useState(mockOwners[0]);
  const [dragActive, setDragActive] = useState(false);
  const [fileSelected, setFileSelected] = useState(false);

  const { data: customers = [] } = useQuery({
    queryKey: ['customers'],
    queryFn: () => base44.entities.Customer.list(),
  });

  const filteredCustomers = customers.filter(c => 
    c.name?.toLowerCase().includes(customerSearch.toLowerCase()) ||
    c.company?.toLowerCase().includes(customerSearch.toLowerCase())
  );

  const addRow = () => {
    setQuoteData({
      ...quoteData,
      items: [...quoteData.items, { sku: "", quantity: 1, delivery_format: "גלילה" }]
    });
  };

  const removeRow = (index) => {
    setQuoteData({
      ...quoteData,
      items: quoteData.items.filter((_, i) => i !== index)
    });
  };

  const updateRow = (index, field, value) => {
    const newItems = [...quoteData.items];
    newItems[index] = { ...newItems[index], [field]: value };
    setQuoteData({ ...quoteData, items: newItems });
  };

  const selectCustomer = (customer) => {
    setQuoteData({ ...quoteData, customer_id: customer.id, customer_name: customer.name });
    setCustomerSearch(customer.name);
    setShowCustomerDropdown(false);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    setFileSelected(true);
  };

  const handleFileSelect = () => {
    setFileSelected(true);
  };

  const excelColumns = ["עמודה A", "עמודה B", "עמודה C", "עמודה D", "עמודה E"];
  const systemColumns = ["מק״ט", "כמות", "תצורת אספקה"];

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="border-0 shadow-lg shadow-slate-900/5 dark:bg-slate-800">
        <CardContent className="p-6">
          {/* Customer and Owner Selection */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <Label className="text-slate-700 dark:text-slate-300 font-medium mb-2 block">בחירת לקוח</Label>
              <div className="relative">
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <Input
                  value={customerSearch}
                  onChange={(e) => {
                    setCustomerSearch(e.target.value);
                    setShowCustomerDropdown(true);
                  }}
                  onFocus={() => setShowCustomerDropdown(true)}
                  placeholder="חפש או צור לקוח"
                  className="h-12 pr-10 bg-slate-50 dark:bg-slate-700 border-slate-200 dark:border-slate-600 focus:border-orange-500"
                />
                <AnimatePresence>
                  {showCustomerDropdown && customerSearch && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute z-20 w-full mt-1 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 max-h-60 overflow-auto"
                    >
                      {filteredCustomers.length > 0 ? (
                        filteredCustomers.map((customer) => (
                          <div
                            key={customer.id}
                            onClick={() => selectCustomer(customer)}
                            className="px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer transition-colors"
                          >
                            <p className="font-medium text-slate-900 dark:text-slate-100">{customer.name}</p>
                            {customer.company && (
                              <p className="text-sm text-slate-500 dark:text-slate-400">{customer.company}</p>
                            )}
                          </div>
                        ))
                      ) : (
                        <div className="px-4 py-3">
                          <p className="text-slate-500 dark:text-slate-400">לא נמצאו תוצאות</p>
                          <Button variant="link" className="p-0 h-auto text-orange-500">
                            + צור לקוח חדש "{customerSearch}"
                          </Button>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Owner Selection */}
            <div>
              <Label className="text-slate-700 dark:text-slate-300 font-medium mb-2 block flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-orange-500" />
                מתמחר
              </Label>
              <Popover open={ownerOpen} onOpenChange={setOwnerOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={ownerOpen}
                    className="w-full justify-between h-12 text-right bg-slate-50 dark:bg-slate-700 border-slate-200 dark:border-slate-600"
                  >
                    {selectedOwner ? (
                      <span className="flex items-center gap-3">
                        <Avatar className="h-7 w-7 border-2 border-orange-200 dark:border-orange-600">
                          <AvatarFallback className="bg-gradient-to-br from-orange-400 to-orange-600 text-white text-xs font-semibold">
                            {selectedOwner.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div className="text-right">
                          <div className="font-semibold dark:text-slate-100">{selectedOwner.name}</div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">{selectedOwner.role}</div>
                        </div>
                      </span>
                    ) : (
                      <span>בחר אחראי...</span>
                    )}
                    <Search className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-80 p-0 dark:bg-slate-800 dark:border-slate-700" align="start">
                  <Command className="dark:bg-slate-800">
                    <CommandInput placeholder="חפש אחראי..." className="dark:bg-slate-800" />
                    <CommandList>
                      <CommandEmpty>לא נמצאו תוצאות</CommandEmpty>
                      <CommandGroup>
                        {mockOwners.map((owner) => (
                          <CommandItem
                            key={owner.id}
                            onSelect={() => {
                              setSelectedOwner(owner);
                              setOwnerOpen(false);
                            }}
                            className="flex items-center gap-3 cursor-pointer dark:hover:bg-slate-700"
                          >
                            <Avatar className="h-8 w-8 border-2 border-orange-200 dark:border-orange-600">
                              <AvatarFallback className="bg-gradient-to-br from-orange-400 to-orange-600 text-white text-sm font-semibold">
                                {owner.avatar}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 text-right">
                              <div className="font-semibold dark:text-slate-100">{owner.name}</div>
                              <div className="text-xs text-slate-500 dark:text-slate-400">{owner.role}</div>
                            </div>
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>
            </div>
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="w-full bg-slate-100 dark:bg-slate-700 p-1 rounded-xl h-auto">
              <TabsTrigger 
                value="manual" 
                className="flex-1 py-3 rounded-lg data-[state=active]:bg-white dark:data-[state=active]:bg-slate-800 data-[state=active]:shadow-sm"
              >
                הזנה ידנית
              </TabsTrigger>
              <TabsTrigger 
                value="import" 
                className="flex-1 py-3 rounded-lg data-[state=active]:bg-white dark:data-[state=active]:bg-slate-800 data-[state=active]:shadow-sm"
              >
                ייבוא מאקסל
              </TabsTrigger>
            </TabsList>

            <TabsContent value="manual" className="mt-6">
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden" dir="rtl">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-slate-50 dark:bg-slate-700">
                      <TableHead className="text-right font-semibold dark:text-slate-300">מק״ט</TableHead>
                      <TableHead className="text-right font-semibold dark:text-slate-300">כמות</TableHead>
                      <TableHead className="text-right font-semibold dark:text-slate-300">תצורת אספקה</TableHead>
                      <TableHead className="w-12"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {quoteData.items.map((item, index) => (
                      <TableRow key={index} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/50">
                        <TableCell>
                          <Input
                            value={item.sku}
                            onChange={(e) => updateRow(index, "sku", e.target.value)}
                            placeholder="הזן מק״ט"
                            className="bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 focus:ring-2 focus:ring-orange-500 dark:text-slate-200"
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            value={item.quantity}
                            onChange={(e) => updateRow(index, "quantity", parseInt(e.target.value) || 1)}
                            min="1"
                            className="w-24 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 focus:ring-2 focus:ring-orange-500 dark:text-slate-200"
                          />
                        </TableCell>
                        <TableCell>
                          <Select
                            value={item.delivery_format}
                            onValueChange={(value) => updateRow(index, "delivery_format", value)}
                          >
                            <SelectTrigger className="bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 focus:ring-2 focus:ring-orange-500 dark:text-slate-200">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="גלילה">גלילה</SelectItem>
                              <SelectItem value="מגש">מגש</SelectItem>
                              <SelectItem value="בודדים">בודדים</SelectItem>
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeRow(index)}
                            className="text-slate-400 hover:text-red-500"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              
              <Button
                variant="outline"
                onClick={addRow}
                className="mt-4 gap-2 border-dashed border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:border-orange-500 hover:text-orange-500"
              >
                <Plus className="w-4 h-4" />
                הוסף שורה
              </Button>
            </TabsContent>

            <TabsContent value="import" className="mt-6 space-y-6">
              {/* Drag & Drop Zone */}
              <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-xl p-10 text-center transition-all ${
                  dragActive
                    ? "border-orange-500 bg-orange-50 dark:bg-orange-900/20"
                    : "border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600"
                }`}
              >
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center mb-4">
                    <FileSpreadsheet className="w-8 h-8 text-slate-400 dark:text-slate-500" />
                  </div>
                  <p className="text-lg font-medium text-slate-700 dark:text-slate-300 mb-1">גרור קובץ אקסל לכאן</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">או</p>
                  <Button variant="outline" className="gap-2" onClick={handleFileSelect}>
                    <Upload className="w-4 h-4" />
                    בחר קובץ
                  </Button>
                </div>
              </div>

              {/* Column Mapping */}
              {fileSelected && (
                <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6">
                  <h4 className="font-semibold text-slate-900 dark:text-slate-100 mb-4">מיפוי עמודות</h4>
                  <div className="space-y-4">
                    {systemColumns.map((sysCol, index) => (
                      <div key={index} className="flex items-center gap-4">
                        <Select>
                          <SelectTrigger className="w-48 bg-white dark:bg-slate-800">
                            <SelectValue placeholder="עמודת מקור (Excel)" />
                          </SelectTrigger>
                          <SelectContent>
                            {excelColumns.map((col) => (
                              <SelectItem key={col} value={col}>{col}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <ArrowLeft className="w-5 h-5 text-slate-400" />
                        <div className="flex-1 px-4 py-2 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300">
                          {sysCol}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </TabsContent>
          </Tabs>

          {/* Action Button */}
          <div className="flex justify-start mt-8">
            <Button
              onClick={() => {
                // Auto-populate mock data for demonstration
                if (quoteData.items.length === 0 || !quoteData.items.some(i => i.sku)) {
                  setQuoteData({
                    ...quoteData,
                    owner_id: selectedOwner.id,
                    owner_name: selectedOwner.name,
                    items: [
                      { sku: "RES-10K", description: "נגד 10K אוהם", quantity: 100, delivery_format: "גלילה" },
                      { sku: "IC-STM32", description: "מיקרובקר STM32F103", quantity: 50, delivery_format: "מגש" },
                      { sku: "CAP-100UF", description: "קבל 100uF", quantity: 200, delivery_format: "גלילה" },
                    ]
                  });
                }
                onNext();
              }}
              className="bg-orange-500 hover:bg-orange-600 text-white gap-2 px-8 h-12 shadow-lg shadow-orange-500/25"
            >
              המשך לחיפוש ספקים
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}