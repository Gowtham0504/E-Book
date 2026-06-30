"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  Settings,
  Sun,
  Moon,
  Type,
  Minus,
  Plus,
  List,
  X,
  Home,
  Check,
} from "lucide-react";
import { books } from "@/lib/books-data";

type Theme = "dark" | "sepia" | "light";

export default function ReaderPage() {
  const params = useParams();
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [showToc, setShowToc] = useState(false);
  const [fontSize, setFontSize] = useState(18);
  const [theme, setTheme] = useState<Theme>("dark");
  const [bookmarkedPages, setBookmarkedPages] = useState<number[]>([]);
  const [bookmarkSaved, setBookmarkSaved] = useState(false);

  const book = books.find((b) => b.id === params.id);

  useEffect(() => {
    // Load reading progress
    const saved = localStorage.getItem(`reading-progress-${params.id}`);
    if (saved) {
      setCurrentPage(parseInt(saved, 10));
    }

    // Load bookmarks
    const savedBookmarks = localStorage.getItem(`bookmarks-${params.id}`);
    if (savedBookmarks) {
      setBookmarkedPages(JSON.parse(savedBookmarks));
    }

    // Auto-hide controls
    let timeout: NodeJS.Timeout;
    const handleMouseMove = () => {
      setShowControls(true);
      clearTimeout(timeout);
      timeout = setTimeout(() => setShowControls(false), 3000);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      clearTimeout(timeout);
    };
  }, [params.id]);

  useEffect(() => {
    // Save reading progress
    localStorage.setItem(`reading-progress-${params.id}`, currentPage.toString());
  }, [currentPage, params.id]);

  const goToPage = useCallback(
    (page: number) => {
      if (book && page >= 0 && page < book.content.length) {
        setCurrentPage(page);
      }
    },
    [book]
  );

  const toggleBookmark = () => {
    const updated = bookmarkedPages.includes(currentPage)
      ? bookmarkedPages.filter((p) => p !== currentPage)
      : [...bookmarkedPages, currentPage];
    setBookmarkedPages(updated);
    localStorage.setItem(`bookmarks-${params.id}`, JSON.stringify(updated));
    setBookmarkSaved(true);
    setTimeout(() => setBookmarkSaved(false), 2000);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        goToPage(currentPage + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goToPage(currentPage - 1);
      } else if (e.key === "Escape") {
        setShowSettings(false);
        setShowToc(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentPage, goToPage]);

  if (!book) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-serif font-bold text-white mb-4">Book not found</h1>
          <Link href="/library" className="glass-button px-6 py-3 rounded-xl text-white">
            Back to Library
          </Link>
        </div>
      </div>
    );
  }

  const themeStyles = {
    dark: {
      bg: "bg-slate-950",
      text: "text-slate-200",
      secondary: "text-slate-400",
    },
    sepia: {
      bg: "bg-amber-50",
      text: "text-amber-950",
      secondary: "text-amber-800",
    },
    light: {
      bg: "bg-white",
      text: "text-slate-900",
      secondary: "text-slate-600",
    },
  };

  const currentTheme = themeStyles[theme];

  return (
    <div className={`min-h-screen ${currentTheme.bg} transition-colors duration-500`}>
      {/* Top Bar */}
      <AnimatePresence>
        {showControls && (
          <motion.header
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 left-0 right-0 z-50 glass"
          >
            <div className="flex items-center justify-between px-4 py-3">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => router.back()}
                  className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-all"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <div className="hidden sm:block">
                  <h1 className="font-serif font-semibold text-white line-clamp-1">
                    {book.title}
                  </h1>
                  <p className="text-xs text-slate-500">{book.author}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowToc(true)}
                  className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-all"
                  title="Table of Contents"
                >
                  <List className="w-5 h-5" />
                </button>
                <button
                  onClick={toggleBookmark}
                  className={`p-2 rounded-xl transition-all ${
                    bookmarkedPages.includes(currentPage)
                      ? "text-indigo-400 bg-indigo-500/20"
                      : "text-slate-400 hover:text-white hover:bg-white/10"
                  }`}
                  title="Bookmark this page"
                >
                  <Bookmark
                    className={`w-5 h-5 ${
                      bookmarkedPages.includes(currentPage) ? "fill-current" : ""
                    }`}
                  />
                </button>
                <button
                  onClick={() => setShowSettings(true)}
                  className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-all"
                  title="Settings"
                >
                  <Settings className="w-5 h-5" />
                </button>
                <Link
                  href="/library"
                  className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-all"
                  title="Back to Library"
                >
                  <Home className="w-5 h-5" />
                </Link>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="h-1 bg-slate-800">
              <motion.div
                className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
                initial={false}
                animate={{
                  width: `${((currentPage + 1) / book.content.length) * 100}%`,
                }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      {/* Bookmark Saved Toast */}
      <AnimatePresence>
        {bookmarkSaved && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 glass-card px-6 py-3 rounded-full flex items-center gap-2"
          >
            <Check className="w-5 h-5 text-emerald-400" />
            <span className="text-white font-medium">
              {bookmarkedPages.includes(currentPage) ? "Bookmark added" : "Bookmark removed"}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main
        className="min-h-screen pt-20 pb-24 px-4 md:px-8 flex items-center justify-center"
        onClick={() => setShowControls(!showControls)}
      >
        <motion.article
          key={currentPage}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
          className="max-w-2xl mx-auto"
          style={{ fontSize: `${fontSize}px` }}
        >
          <div className={`${currentTheme.text} leading-relaxed whitespace-pre-wrap font-serif`}>
            {book.content[currentPage]}
          </div>
        </motion.article>
      </main>

      {/* Bottom Bar */}
      <AnimatePresence>
        {showControls && (
          <motion.footer
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-0 left-0 right-0 z-50 glass"
          >
            <div className="flex items-center justify-between px-4 py-4">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  goToPage(currentPage - 1);
                }}
                disabled={currentPage === 0}
                className="p-3 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <div className="flex items-center gap-4">
                <span className={`text-sm ${currentTheme.secondary}`}>
                  Page {currentPage + 1} of {book.content.length}
                </span>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  goToPage(currentPage + 1);
                }}
                disabled={currentPage === book.content.length - 1}
                className="p-3 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </motion.footer>
        )}
      </AnimatePresence>

      {/* Settings Panel */}
      <AnimatePresence>
        {showSettings && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
              onClick={() => setShowSettings(false)}
            />
            <motion.div
              initial={{ opacity: 0, x: 300 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 300 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-sm glass z-50 overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-xl font-serif font-semibold text-white">Settings</h2>
                  <button
                    onClick={() => setShowSettings(false)}
                    className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-all"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Theme */}
                <div className="mb-8">
                  <h3 className="text-sm font-medium text-slate-400 mb-4">Theme</h3>
                  <div className="grid grid-cols-3 gap-3">
                    <button
                      onClick={() => setTheme("dark")}
                      className={`p-4 rounded-xl flex flex-col items-center gap-2 transition-all ${
                        theme === "dark"
                          ? "ring-2 ring-indigo-500 bg-slate-800"
                          : "glass hover:bg-white/10"
                      }`}
                    >
                      <Moon className="w-5 h-5 text-slate-300" />
                      <span className="text-xs text-slate-300">Dark</span>
                    </button>
                    <button
                      onClick={() => setTheme("sepia")}
                      className={`p-4 rounded-xl flex flex-col items-center gap-2 transition-all ${
                        theme === "sepia"
                          ? "ring-2 ring-indigo-500 bg-amber-100"
                          : "glass hover:bg-white/10"
                      }`}
                    >
                      <div className="w-5 h-5 rounded-full bg-amber-200" />
                      <span className="text-xs text-slate-300">Sepia</span>
                    </button>
                    <button
                      onClick={() => setTheme("light")}
                      className={`p-4 rounded-xl flex flex-col items-center gap-2 transition-all ${
                        theme === "light"
                          ? "ring-2 ring-indigo-500 bg-white"
                          : "glass hover:bg-white/10"
                      }`}
                    >
                      <Sun className="w-5 h-5 text-slate-300" />
                      <span className="text-xs text-slate-300">Light</span>
                    </button>
                  </div>
                </div>

                {/* Font Size */}
                <div className="mb-8">
                  <h3 className="text-sm font-medium text-slate-400 mb-4 flex items-center gap-2">
                    <Type className="w-4 h-4" />
                    Font Size
                  </h3>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setFontSize(Math.max(14, fontSize - 2))}
                      className="p-3 rounded-xl glass text-slate-300 hover:text-white hover:bg-white/10 transition-all"
                    >
                      <Minus className="w-5 h-5" />
                    </button>
                    <div className="flex-1 text-center">
                      <span className="text-2xl font-semibold text-white">{fontSize}px</span>
                    </div>
                    <button
                      onClick={() => setFontSize(Math.min(32, fontSize + 2))}
                      className="p-3 rounded-xl glass text-slate-300 hover:text-white hover:bg-white/10 transition-all"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Bookmarked Pages */}
                {bookmarkedPages.length > 0 && (
                  <div>
                    <h3 className="text-sm font-medium text-slate-400 mb-4 flex items-center gap-2">
                      <Bookmark className="w-4 h-4" />
                      Bookmarked Pages
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {bookmarkedPages.sort((a, b) => a - b).map((page) => (
                        <button
                          key={page}
                          onClick={() => {
                            goToPage(page);
                            setShowSettings(false);
                          }}
                          className={`px-4 py-2 rounded-xl text-sm transition-all ${
                            page === currentPage
                              ? "glass-button text-white"
                              : "glass text-slate-300 hover:text-white"
                          }`}
                        >
                          Page {page + 1}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Table of Contents */}
      <AnimatePresence>
        {showToc && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
              onClick={() => setShowToc(false)}
            />
            <motion.div
              initial={{ opacity: 0, x: -300 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -300 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed top-0 left-0 bottom-0 w-full max-w-sm glass z-50 overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-xl font-serif font-semibold text-white">Contents</h2>
                  <button
                    onClick={() => setShowToc(false)}
                    className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-all"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-2">
                  {book.content.map((content, index) => {
                    const title = content.split("\n")[0].replace(/^(Chapter \d+:|Prologue:|Introduction:)\s*/, "");
                    const isBookmarked = bookmarkedPages.includes(index);
                    return (
                      <button
                        key={index}
                        onClick={() => {
                          goToPage(index);
                          setShowToc(false);
                        }}
                        className={`w-full p-4 rounded-xl text-left transition-all flex items-center justify-between ${
                          currentPage === index
                            ? "glass-button text-white"
                            : "glass text-slate-300 hover:text-white hover:bg-white/10"
                        }`}
                      >
                        <div>
                          <p className="font-medium line-clamp-1">{title}</p>
                          <p className="text-xs text-slate-500 mt-1">Page {index + 1}</p>
                        </div>
                        {isBookmarked && (
                          <Bookmark className="w-4 h-4 text-indigo-400 fill-current flex-shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
