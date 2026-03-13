import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "./utils";
import { base44 } from "@/api/base44Client";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Plus, Moon, Sun, LogOut, Package, Users, FileText, Building2, LayoutDashboard, Menu, X } from "lucide-react";

export default function Layout({ children, currentPageName }) {
  const [user, setUser] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const loadUser = async () => {
      try {
        const currentUser = await base44.auth.me();
        setUser(currentUser);
      } catch (e) {
        // User not logged in
      }
    };
    loadUser();
  }, []);

  const navItems = [
    { name: "מסך הבית", page: "Home", icon: LayoutDashboard },
    { name: "מוצרים", page: "Products", icon: Package },
    { name: "ספקים", page: "Suppliers", icon: Building2 },
    { name: "הצעות מחיר", page: "Quotes", icon: FileText },
    { name: "לקוחות", page: "Customers", icon: Users },
  ];

  if (currentPageName === "Login") {
    return (
      <div dir="rtl" className={`min-h-screen font-sans ${darkMode ? 'dark bg-slate-900' : 'bg-gradient-to-br from-slate-50 via-white to-orange-50'}`}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Assistant:wght@300;400;500;600;700;800&display=swap');
          :root {
            --primary: #0f172a;
            --accent: #f97316;
            --accent-hover: #ea580c;
          }
          * { font-family: 'Assistant', sans-serif; }
        `}</style>
        {children}
      </div>
    );
  }

  return (
    <div dir="rtl" className={`min-h-screen font-sans ${darkMode ? 'dark bg-slate-900 text-slate-100' : 'bg-gradient-to-br from-blue-50/20 via-white to-orange-50/20'}`}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Assistant:wght@300;400;500;600;700;800&display=swap');
        :root {
          --primary: #1e3a5f;
          --accent: #ff8c00;
          --accent-hover: #e67e00;
        }
        * { font-family: 'Assistant', sans-serif; }
        .dark { 
          --primary: #f8fafc;
        }
        .dark * {
          border-color: rgb(51 65 85) !important;
        }
        .dark input, .dark textarea, .dark select {
          background-color: rgb(30 41 59) !important;
          color: rgb(248 250 252) !important;
        }
        .dark .bg-white {
          background-color: rgb(30 41 59) !important;
        }
        .dark .text-slate-900 {
          color: rgb(248 250 252) !important;
        }
        .dark .text-slate-700 {
          color: rgb(226 232 240) !important;
        }
        .dark .text-slate-600 {
          color: rgb(203 213 225) !important;
        }
        .dark .text-slate-500 {
          color: rgb(148 163 184) !important;
        }
      `}</style>
      
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 dark:bg-slate-800/95 backdrop-blur-xl border-b border-blue-100 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Right side - Logo */}
            <div className="flex items-center gap-8">
              <Link to={createPageUrl("Home")} className="flex items-center gap-3">
                <img 
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/696cb4a48e359c27bf59f192/1ede2bbf2_Untitleddesign1.png" 
                  alt="Comvia" 
                  className="h-9 w-auto"
                />
              </Link>
              
              {/* Desktop Nav */}
              <div className="hidden lg:flex items-center gap-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentPageName === item.page;
                  return (
                    <Link
                      key={item.page}
                      to={createPageUrl(item.page)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                        isActive 
                          ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900' 
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {item.name}
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Left side - Actions */}
            <div className="flex items-center gap-3">
              <Link to={createPageUrl("NewQuote")}>
                <Button className="hidden sm:flex bg-orange-500 hover:bg-orange-600 text-white gap-2 shadow-lg shadow-orange-500/25 transition-all duration-200 hover:shadow-orange-500/40">
                  <Plus className="w-4 h-4" />
                  הצעה חדשה
                </Button>
              </Link>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center gap-2 p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                    <Avatar className="h-9 w-9 border-2 border-slate-200 dark:border-slate-700">
                      <AvatarFallback className="bg-gradient-to-br from-slate-700 to-slate-900 text-white text-sm font-semibold">
                        {user?.full_name?.charAt(0) || 'מ'}
                      </AvatarFallback>
                    </Avatar>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-48">
                  <DropdownMenuItem onClick={() => setDarkMode(!darkMode)} className="gap-2 cursor-pointer">
                    {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                    {darkMode ? 'מצב בהיר' : 'מצב כהה'}
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem 
                    onClick={() => base44.auth.logout()} 
                    className="gap-2 text-red-600 cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    התנתק
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Mobile menu button */}
              <button 
                className="lg:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPageName === item.page;
              return (
                <Link
                  key={item.page}
                  to={createPageUrl(item.page)}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                    isActive 
                      ? 'bg-slate-900 text-white' 
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {item.name}
                </Link>
              );
            })}
            <Link 
              to={createPageUrl("NewQuote")} 
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium bg-orange-500 text-white mt-2"
            >
              <Plus className="w-5 h-5" />
              הצעה חדשה
            </Link>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="min-h-[calc(100vh-4rem)]">
        {children}
      </main>
    </div>
  );
}