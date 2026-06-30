"use client";

import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  X,
  TrendingUp,
  History,
  Sparkles,
  ArrowRight,
  BookOpen,
} from "lucide-react";
import { Navigation } from "@/components/navigation";
import { BookCard } from "@/components/book-card";
import { books, categories } from "@/lib/books-data";
import Link from "next/link";

const trendingSearches = [
  "Programming",
  "Science Fiction",
  "Self Improvement",
  "History",
  "Philosophy",
  "Technology",
];

const featuredCollections = [
  {
    id: "tech",
    title: "Tech & Programming",
    description: "Master the digital world",
    color: "from-blue-500/20 to-cyan-500/20",
    count: 12,
  },
  {
    id: "fiction",
    title: "Fiction Favorites",
    description: "Escape into new worlds",
    color: "from-purple-500/20 to-pink-500/20",
    count: 18,
  },
  {
    id: "growth",
    title: "Personal Growth",
    description: "Become your best self",
    color: "from-amber-500/20 to-orange-500/20",
    count: 15,
  },
  {
    id: "science",
    title: "Science & Nature",
    description: "Explore the universe",
    color: "from-emerald-500/20 to-teal-500/20",
    count: 10,
  },
];

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    // Load recent searches from localStorage
    const saved = localStorage.getItem("recentSearches");
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    }
  }, []);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query && !recentSearches.includes(query)) {
      const updated = [query, ...recentSearches.slice(0, 4)];
      setRecentSearches(updated);
      localStorage.setItem("recentSearches", JSON.stringify(updated));
    }
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    localStorage.removeItem("recentSearches");
  };

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase();
    return books.filter(
      (book) =>
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query) ||
        book.category.toLowerCase().includes(query) ||
        book.description.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const suggestions = useMemo(() => {
    if (!searchQuery.trim() || searchQuery.length < 2) return [];
    const query = searchQuery.toLowerCase();
    const titleMatches = books
      .filter((b) => b.title.toLowerCase().includes(query))
      .slice(0, 3)
      .map((b) => ({ type: "book" as const, text: b.title, id: b.id }));
    const authorMatches = [
      ...new Set(
        books
          .filter((b) => b.author.toLowerCase().includes(query))
          .map((b) => b.author)
      ),
    ]
      .slice(0, 2)
      .map((author) => ({ type: "author" as const, text: author, id: author }));
    const categoryMatches = categories
      .filter((c) => c.toLowerCase().includes(query) && c !== "All")
      .slice(0, 2)
      .map((cat) => ({ type: "category" as const, text: cat, id: cat }));
    return [...titleMatches, ...authorMatches, ...categoryMatches];
  }, [searchQuery]);

  return (
    <div className="min-h-screen">
      <Navigation
        user={{ name: "Reader", email: "reader@example.com" }}
        onLogout={() => {}}
      />

      <main className="pt-28 pb-16 px-4 md:px-8 max-w-5xl mx-auto">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4 text-balance">
            Discover Your Next Read
          </h1>
          <p className="text-lg text-slate-400 max-w-xl mx-auto text-pretty">
            Search through thousands of e-books by title, author, or category
          </p>
        </motion.div>

        {/* Search Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative mb-12"
        >
          <div
            className={`glass-card rounded-2xl transition-all duration-300 ${
              isFocused ? "ring-2 ring-indigo-500/50 shadow-2xl shadow-indigo-500/20" : ""
            }`}
          >
            <div className="flex items-center p-2">
              <div className="flex items-center flex-1 px-4">
                <Search className="w-6 h-6 text-slate-500 mr-3" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setTimeout(() => setIsFocused(false), 200)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleSearch(searchQuery);
                  }}
                  placeholder="Search for books, authors, or genres..."
                  className="flex-1 bg-transparent py-4 text-lg text-white placeholder:text-slate-500 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="p-2 text-slate-500 hover:text-white transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleSearch(searchQuery)}
                className="glass-button px-8 py-4 rounded-xl text-white font-semibold flex items-center gap-2"
              >
                Search
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </div>
          </div>

          {/* Suggestions Dropdown */}
          <AnimatePresence>
            {isFocused && suggestions.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute top-full left-0 right-0 mt-2 glass-card rounded-2xl overflow-hidden z-50"
              >
                {suggestions.map((suggestion, index) => (
                  <button
                    key={suggestion.id}
                    onClick={() => {
                      if (suggestion.type === "book") {
                        window.location.href = `/book/${suggestion.id}`;
                      } else {
                        setSearchQuery(suggestion.text);
                        handleSearch(suggestion.text);
                      }
                    }}
                    className="w-full px-6 py-3 flex items-center gap-3 hover:bg-white/5 transition-colors text-left"
                  >
                    {suggestion.type === "book" && <BookOpen className="w-4 h-4 text-indigo-400" />}
                    {suggestion.type === "author" && (
                      <span className="w-4 h-4 rounded-full bg-purple-500/20 flex items-center justify-center text-xs text-purple-400">
                        A
                      </span>
                    )}
                    {suggestion.type === "category" && (
                      <span className="w-4 h-4 rounded-full bg-amber-500/20 flex items-center justify-center text-xs text-amber-400">
                        C
                      </span>
                    )}
                    <span className="text-white">{suggestion.text}</span>
                    <span className="text-xs text-slate-500 ml-auto capitalize">
                      {suggestion.type}
                    </span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Search Results or Browse Content */}
        <AnimatePresence mode="wait">
          {searchQuery && searchResults.length > 0 ? (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <div className="flex items-center justify-between mb-6">
                <p className="text-slate-400">
                  Found <span className="text-white font-medium">{searchResults.length}</span>{" "}
                  results for &quot;{searchQuery}&quot;
                </p>
                <Link
                  href="/library"
                  className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
                >
                  View all books
                </Link>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {searchResults.map((book, index) => (
                  <BookCard key={book.id} book={book} index={index} />
                ))}
              </div>
            </motion.div>
          ) : searchQuery ? (
            <motion.div
              key="no-results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="glass-card rounded-2xl p-12 text-center"
            >
              <div className="w-20 h-20 rounded-full bg-slate-800 flex items-center justify-center mx-auto mb-6">
                <Search className="w-10 h-10 text-slate-600" />
              </div>
              <h3 className="text-xl font-serif font-semibold text-white mb-2">
                No results found
              </h3>
              <p className="text-slate-400 mb-6">
                Try searching with different keywords or browse our collections
              </p>
              <button
                onClick={() => setSearchQuery("")}
                className="glass-button px-6 py-3 rounded-xl text-white font-medium"
              >
                Clear Search
              </button>
            </motion.div>
          ) : (
            <motion.div key="browse" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {/* Recent Searches */}
              {recentSearches.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="mb-10"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                      <History className="w-5 h-5 text-slate-400" />
                      Recent Searches
                    </h2>
                    <button
                      onClick={clearRecentSearches}
                      className="text-sm text-slate-500 hover:text-slate-300 transition-colors"
                    >
                      Clear all
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {recentSearches.map((search) => (
                      <button
                        key={search}
                        onClick={() => {
                          setSearchQuery(search);
                          handleSearch(search);
                        }}
                        className="glass px-4 py-2 rounded-xl text-sm text-slate-300 hover:text-white hover:bg-white/10 transition-all"
                      >
                        {search}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Trending Searches */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mb-10"
              >
                <h2 className="text-lg font-semibold text-white flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-indigo-400" />
                  Trending Searches
                </h2>
                <div className="flex flex-wrap gap-2">
                  {trendingSearches.map((search, index) => (
                    <motion.button
                      key={search}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 + index * 0.05 }}
                      onClick={() => {
                        setSearchQuery(search);
                        handleSearch(search);
                      }}
                      className="glass-card px-4 py-2 rounded-xl text-sm text-slate-300 hover:text-white hover:ring-2 hover:ring-indigo-500/30 transition-all flex items-center gap-2"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                      {search}
                    </motion.button>
                  ))}
                </div>
              </motion.div>

              {/* Featured Collections */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <h2 className="text-lg font-semibold text-white mb-4">Browse Collections</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {featuredCollections.map((collection, index) => (
                    <motion.button
                      key={collection.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      whileHover={{ scale: 1.02, y: -4 }}
                      onClick={() => {
                        setSearchQuery(collection.title.split(" ")[0]);
                        handleSearch(collection.title.split(" ")[0]);
                      }}
                      className={`glass-card rounded-2xl p-6 text-left bg-gradient-to-br ${collection.color} hover:shadow-xl transition-all`}
                    >
                      <h3 className="text-xl font-serif font-semibold text-white mb-1">
                        {collection.title}
                      </h3>
                      <p className="text-sm text-slate-400 mb-3">{collection.description}</p>
                      <p className="text-xs text-slate-500">{collection.count} books</p>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
