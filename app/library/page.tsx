"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Filter,
  Grid3X3,
  List,
  TrendingUp,
  Clock,
  Star,
  ChevronDown,
  Sparkles,
  BookOpen,
  Download,
  Heart,
  Layers,
} from "lucide-react";
import Link from "next/link";
import { Navigation } from "@/components/navigation";
import { books, categories } from "@/lib/books-data";

type ViewMode = "grid" | "list";
type SortOption = "popular" | "recent" | "rating" | "title";

const sortOptions: { value: SortOption; label: string; icon: typeof TrendingUp }[] = [
  { value: "popular", label: "Most Popular", icon: TrendingUp },
  { value: "recent", label: "Recently Added", icon: Clock },
  { value: "rating", label: "Highest Rated", icon: Star },
  { value: "title", label: "Title A-Z", icon: Layers },
];

const categoryIcons: Record<string, typeof BookOpen> = {
  All: Layers,
  Fiction: BookOpen,
  "Non-Fiction": TrendingUp,
  Science: Sparkles,
  History: Clock,
  Biography: Heart,
  Technology: Download,
};

export default function LibraryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [sortBy, setSortBy] = useState<SortOption>("popular");
  const [showFilters, setShowFilters] = useState(true);

  const filteredBooks = useMemo(() => {
    let result = [...books];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (book) =>
          book.title.toLowerCase().includes(query) ||
          book.author.toLowerCase().includes(query) ||
          book.category.toLowerCase().includes(query)
      );
    }

    if (selectedCategory !== "All") {
      result = result.filter((book) => book.category === selectedCategory);
    }

    switch (sortBy) {
      case "popular":
        result.sort((a, b) => b.downloadCount - a.downloadCount);
        break;
      case "recent":
        result.sort((a, b) => b.publishedYear - a.publishedYear);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "title":
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
    }

    return result;
  }, [searchQuery, selectedCategory, sortBy]);

  return (
    <div className="min-h-screen relative">
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-indigo-600/20 rounded-full blur-[150px]"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          className="absolute bottom-0 -left-40 w-[500px] h-[500px] bg-purple-600/15 rounded-full blur-[120px]"
        />
      </div>

      <Navigation
        user={{ name: "Reader", email: "reader@example.com" }}
        onLogout={() => {}}
      />

      <main className="pt-28 pb-16 px-4 md:px-8 max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
          >
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span className="text-sm text-slate-300">{books.length} books in your library</span>
          </motion.div>
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-4">
            Your Digital <span className="text-gradient-primary">Library</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl">
            Explore our vast collection of e-books across every genre. Find your next great read.
          </p>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glass-card-premium rounded-3xl p-8 mb-10 noise"
        >
          {/* Search Bar */}
          <div className="flex flex-col lg:flex-row gap-4 mb-8">
            <div className="flex-1 relative group">
              <motion.div
                className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500/50 to-purple-500/50 rounded-2xl blur opacity-0 group-focus-within:opacity-100 transition-opacity"
              />
              <div className="relative">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by title, author, or category..."
                  className="w-full glass-input rounded-xl pl-14 pr-5 py-4 text-white placeholder:text-slate-500 focus:outline-none transition-all text-lg"
                />
              </div>
            </div>
            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowFilters(!showFilters)}
                className={`glass-card px-6 py-4 rounded-xl flex items-center gap-3 transition-all ${
                  showFilters ? "ring-2 ring-indigo-500/50 bg-indigo-500/10" : ""
                }`}
              >
                <Filter className={`w-5 h-5 ${showFilters ? "text-indigo-400" : "text-slate-400"}`} />
                <span className={`font-medium hidden sm:inline ${showFilters ? "text-indigo-300" : "text-slate-300"}`}>
                  Filters
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform ${
                    showFilters ? "rotate-180" : ""
                  }`}
                />
              </motion.button>
              <div className="flex glass-card rounded-xl overflow-hidden">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setViewMode("grid")}
                  className={`p-4 transition-all ${
                    viewMode === "grid"
                      ? "bg-indigo-500/20 text-indigo-400"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <Grid3X3 className="w-5 h-5" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setViewMode("list")}
                  className={`p-4 transition-all ${
                    viewMode === "list"
                      ? "bg-indigo-500/20 text-indigo-400"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <List className="w-5 h-5" />
                </motion.button>
              </div>
            </div>
          </div>

          {/* Expandable Filters */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="pt-8 border-t border-white/5">
                  {/* Categories */}
                  <div className="mb-8">
                    <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-indigo-400" />
                      Categories
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {categories.map((category) => {
                        const Icon = categoryIcons[category] || BookOpen;
                        return (
                          <motion.button
                            key={category}
                            whileHover={{ scale: 1.02, y: -2 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setSelectedCategory(category)}
                            className={`px-5 py-3 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
                              selectedCategory === category
                                ? "glass-button text-white shadow-lg shadow-indigo-500/20"
                                : "glass text-slate-400 hover:text-white hover:bg-white/5"
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                            {category}
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Sort Options */}
                  <div>
                    <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-indigo-400" />
                      Sort By
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {sortOptions.map((option) => (
                        <motion.button
                          key={option.value}
                          whileHover={{ scale: 1.02, y: -2 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setSortBy(option.value)}
                          className={`px-5 py-3 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
                            sortBy === option.value
                              ? "glass-button text-white shadow-lg shadow-indigo-500/20"
                              : "glass text-slate-400 hover:text-white hover:bg-white/5"
                          }`}
                        >
                          <option.icon className="w-4 h-4" />
                          {option.label}
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Results Count */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center justify-between mb-8"
        >
          <p className="text-slate-400 text-lg">
            Showing <span className="text-white font-semibold">{filteredBooks.length}</span> of{" "}
            <span className="text-white font-semibold">{books.length}</span> books
          </p>
          {searchQuery && (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSearchQuery("")}
              className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-2"
            >
              <span>Clear search</span>
            </motion.button>
          )}
        </motion.div>

        {/* Books Grid/List */}
        <AnimatePresence mode="wait">
          {filteredBooks.length > 0 ? (
            <motion.div
              key={viewMode}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className={
                viewMode === "grid"
                  ? "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
                  : "flex flex-col gap-4"
              }
            >
              {filteredBooks.map((book, index) =>
                viewMode === "grid" ? (
                  <BookGridCard key={book.id} book={book} index={index} />
                ) : (
                  <BookListItem key={book.id} book={book} index={index} />
                )
              )}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card-premium rounded-3xl p-16 text-center"
            >
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-700 flex items-center justify-center mx-auto mb-8">
                <Search className="w-12 h-12 text-slate-600" />
              </div>
              <h3 className="text-2xl font-serif font-semibold text-white mb-3">
                No books found
              </h3>
              <p className="text-slate-400 mb-8 text-lg">
                Try adjusting your search or filter criteria
              </p>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                }}
                className="glass-button px-8 py-4 rounded-xl text-white font-semibold"
              >
                Reset Filters
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

function BookGridCard({ book, index }: { book: typeof books[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group"
    >
      <Link href={`/book/${book.id}`}>
        <motion.div
          whileHover={{ y: -10 }}
          className="relative"
        >
          <div className="absolute -inset-2 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="glass-card rounded-2xl overflow-hidden relative">
            <div className="aspect-[3/4] overflow-hidden relative">
              <img
                src={book.coverUrl}
                alt={book.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
              
              {/* Rating Badge */}
              <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full glass">
                <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                <span className="text-xs font-semibold text-white">{book.rating}</span>
              </div>

              {/* Category Badge */}
              <div className="absolute bottom-3 left-3">
                <span className="px-3 py-1.5 rounded-full text-xs font-medium bg-indigo-500/30 text-indigo-300 backdrop-blur-sm">
                  {book.category}
                </span>
              </div>

              {/* Quick Actions on Hover */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <motion.div
                  initial={{ scale: 0.8 }}
                  whileHover={{ scale: 1 }}
                  className="glass-button px-6 py-3 rounded-xl text-sm font-medium text-white flex items-center gap-2"
                >
                  <BookOpen className="w-4 h-4" />
                  Read Now
                </motion.div>
              </div>
            </div>
            <div className="p-5">
              <h3 className="font-serif font-semibold text-white line-clamp-1 group-hover:text-gradient-primary transition-all text-lg">
                {book.title}
              </h3>
              <p className="text-sm text-slate-500 mt-1">{book.author}</p>
              <div className="flex items-center gap-3 mt-3 text-xs text-slate-500">
                <span>{book.pages} pages</span>
                <span className="w-1 h-1 rounded-full bg-slate-600" />
                <span>{book.downloadCount.toLocaleString()} reads</span>
              </div>
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}

function BookListItem({ book, index }: { book: typeof books[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Link href={`/book/${book.id}`}>
        <motion.div
          whileHover={{ x: 8, scale: 1.01 }}
          className="glass-card rounded-2xl p-5 flex gap-6 group relative overflow-hidden"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative w-24 h-32 rounded-xl overflow-hidden flex-shrink-0">
            <img
              src={book.coverUrl}
              alt={book.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>
          <div className="flex-1 min-w-0 relative">
            <div className="flex items-start justify-between gap-4 mb-3">
              <div>
                <h3 className="font-serif font-semibold text-white group-hover:text-gradient-primary transition-all text-lg line-clamp-1">
                  {book.title}
                </h3>
                <p className="text-slate-400">{book.author}</p>
              </div>
              <span className="px-3 py-1.5 rounded-full text-xs font-medium bg-indigo-500/20 text-indigo-300 flex-shrink-0">
                {book.category}
              </span>
            </div>
            <p className="text-sm text-slate-500 line-clamp-2 mb-4">{book.description}</p>
            <div className="flex items-center gap-6 text-sm">
              <div className="flex items-center gap-1.5">
                <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                <span className="text-white font-medium">{book.rating}</span>
              </div>
              <span className="text-slate-600">|</span>
              <span className="text-slate-400">{book.pages} pages</span>
              <span className="text-slate-600">|</span>
              <span className="text-slate-400">{book.downloadCount.toLocaleString()} downloads</span>
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}
