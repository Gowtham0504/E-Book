"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bookmark,
  BookOpen,
  Clock,
  Trash2,
  ChevronRight,
  Search,
  Filter,
} from "lucide-react";
import Link from "next/link";
import { Navigation } from "@/components/navigation";
import { books } from "@/lib/books-data";

interface SavedBookmark {
  bookId: string;
  page: number;
  savedAt: string;
}

interface ReadingProgress {
  bookId: string;
  page: number;
  lastRead: string;
}

export default function BookmarksPage() {
  const [bookmarks, setBookmarks] = useState<SavedBookmark[]>([]);
  const [readingProgress, setReadingProgress] = useState<ReadingProgress[]>([]);
  const [activeTab, setActiveTab] = useState<"bookmarks" | "progress">("bookmarks");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    // Load all bookmarks and reading progress from localStorage
    const loadedBookmarks: SavedBookmark[] = [];
    const loadedProgress: ReadingProgress[] = [];

    books.forEach((book) => {
      // Load bookmarks
      const savedBookmarks = localStorage.getItem(`bookmarks-${book.id}`);
      if (savedBookmarks) {
        const pages = JSON.parse(savedBookmarks) as number[];
        pages.forEach((page) => {
          loadedBookmarks.push({
            bookId: book.id,
            page,
            savedAt: new Date().toISOString(),
          });
        });
      }

      // Load reading progress
      const progress = localStorage.getItem(`reading-progress-${book.id}`);
      if (progress) {
        loadedProgress.push({
          bookId: book.id,
          page: parseInt(progress, 10),
          lastRead: new Date().toISOString(),
        });
      }
    });

    setBookmarks(loadedBookmarks);
    setReadingProgress(loadedProgress);
  }, []);

  const removeBookmark = (bookId: string, page: number) => {
    const savedBookmarks = localStorage.getItem(`bookmarks-${bookId}`);
    if (savedBookmarks) {
      const pages = (JSON.parse(savedBookmarks) as number[]).filter((p) => p !== page);
      if (pages.length > 0) {
        localStorage.setItem(`bookmarks-${bookId}`, JSON.stringify(pages));
      } else {
        localStorage.removeItem(`bookmarks-${bookId}`);
      }
    }
    setBookmarks(bookmarks.filter((b) => !(b.bookId === bookId && b.page === page)));
  };

  const clearReadingProgress = (bookId: string) => {
    localStorage.removeItem(`reading-progress-${bookId}`);
    setReadingProgress(readingProgress.filter((p) => p.bookId !== bookId));
  };

  const getBookById = (id: string) => books.find((b) => b.id === id);

  const filteredBookmarks = searchQuery
    ? bookmarks.filter((b) => {
        const book = getBookById(b.bookId);
        return (
          book?.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          book?.author.toLowerCase().includes(searchQuery.toLowerCase())
        );
      })
    : bookmarks;

  const filteredProgress = searchQuery
    ? readingProgress.filter((p) => {
        const book = getBookById(p.bookId);
        return (
          book?.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          book?.author.toLowerCase().includes(searchQuery.toLowerCase())
        );
      })
    : readingProgress;

  return (
    <div className="min-h-screen">
      <Navigation
        user={{ name: "Reader", email: "reader@example.com" }}
        onLogout={() => {}}
      />

      <main className="pt-28 pb-16 px-4 md:px-8 max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4 text-balance">
            Your Bookmarks
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl text-pretty">
            Keep track of your favorite passages and reading progress across all your books.
          </p>
        </motion.div>

        {/* Tabs and Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glass-card rounded-2xl p-4 mb-8"
        >
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Tabs */}
            <div className="flex glass rounded-xl p-1">
              <button
                onClick={() => setActiveTab("bookmarks")}
                className={`flex-1 px-4 py-2.5 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                  activeTab === "bookmarks"
                    ? "bg-indigo-500/20 text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <Bookmark className="w-4 h-4" />
                Bookmarks
                {bookmarks.length > 0 && (
                  <span className="px-2 py-0.5 rounded-full text-xs bg-indigo-500/30">
                    {bookmarks.length}
                  </span>
                )}
              </button>
              <button
                onClick={() => setActiveTab("progress")}
                className={`flex-1 px-4 py-2.5 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                  activeTab === "progress"
                    ? "bg-indigo-500/20 text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <Clock className="w-4 h-4" />
                Continue Reading
                {readingProgress.length > 0 && (
                  <span className="px-2 py-0.5 rounded-full text-xs bg-indigo-500/30">
                    {readingProgress.length}
                  </span>
                )}
              </button>
            </div>

            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search your bookmarks..."
                className="w-full glass-input rounded-xl pl-12 pr-4 py-2.5 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              />
            </div>
          </div>
        </motion.div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {activeTab === "bookmarks" ? (
            <motion.div
              key="bookmarks"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {filteredBookmarks.length > 0 ? (
                <div className="space-y-4">
                  {filteredBookmarks.map((bookmark, index) => {
                    const book = getBookById(bookmark.bookId);
                    if (!book) return null;

                    return (
                      <motion.div
                        key={`${bookmark.bookId}-${bookmark.page}`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="glass-card rounded-xl p-4 flex gap-4 group"
                      >
                        <Link href={`/book/${book.id}`} className="flex-shrink-0">
                          <img
                            src={book.coverUrl}
                            alt={book.title}
                            className="w-16 h-24 object-cover rounded-lg"
                          />
                        </Link>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <Link
                                href={`/book/${book.id}`}
                                className="font-serif font-semibold text-white hover:text-indigo-400 transition-colors line-clamp-1"
                              >
                                {book.title}
                              </Link>
                              <p className="text-sm text-slate-400">{book.author}</p>
                            </div>
                            <button
                              onClick={() => removeBookmark(bookmark.bookId, bookmark.page)}
                              className="p-2 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-all opacity-0 group-hover:opacity-100"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <div className="flex items-center gap-4 mt-3">
                            <span className="px-3 py-1 rounded-full text-xs font-medium bg-indigo-500/20 text-indigo-300">
                              Page {bookmark.page + 1}
                            </span>
                            <Link
                              href={`/read/${book.id}?page=${bookmark.page}`}
                              className="text-sm text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors"
                            >
                              Continue reading <ChevronRight className="w-4 h-4" />
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              ) : (
                <EmptyState
                  icon={Bookmark}
                  title="No bookmarks yet"
                  description="Start reading and bookmark your favorite pages to find them here."
                  actionLabel="Browse Library"
                  actionHref="/library"
                />
              )}
            </motion.div>
          ) : (
            <motion.div
              key="progress"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {filteredProgress.length > 0 ? (
                <div className="space-y-4">
                  {filteredProgress.map((progress, index) => {
                    const book = getBookById(progress.bookId);
                    if (!book) return null;

                    const progressPercent = Math.round(
                      ((progress.page + 1) / book.content.length) * 100
                    );

                    return (
                      <motion.div
                        key={progress.bookId}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="glass-card rounded-xl p-4 flex gap-4 group"
                      >
                        <Link href={`/book/${book.id}`} className="flex-shrink-0">
                          <img
                            src={book.coverUrl}
                            alt={book.title}
                            className="w-16 h-24 object-cover rounded-lg"
                          />
                        </Link>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <Link
                                href={`/book/${book.id}`}
                                className="font-serif font-semibold text-white hover:text-indigo-400 transition-colors line-clamp-1"
                              >
                                {book.title}
                              </Link>
                              <p className="text-sm text-slate-400">{book.author}</p>
                            </div>
                            <button
                              onClick={() => clearReadingProgress(progress.bookId)}
                              className="p-2 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-all opacity-0 group-hover:opacity-100"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          
                          {/* Progress Bar */}
                          <div className="mt-3">
                            <div className="flex items-center justify-between text-sm mb-2">
                              <span className="text-slate-400">
                                Page {progress.page + 1} of {book.content.length}
                              </span>
                              <span className="text-indigo-400 font-medium">{progressPercent}%</span>
                            </div>
                            <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${progressPercent}%` }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                              />
                            </div>
                          </div>

                          <Link
                            href={`/read/${book.id}`}
                            className="mt-3 inline-flex items-center gap-2 text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
                          >
                            <BookOpen className="w-4 h-4" />
                            Continue reading
                          </Link>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              ) : (
                <EmptyState
                  icon={Clock}
                  title="No reading history"
                  description="Start reading a book and your progress will be saved automatically."
                  actionLabel="Browse Library"
                  actionHref="/library"
                />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  actionHref,
}: {
  icon: typeof Bookmark;
  title: string;
  description: string;
  actionLabel: string;
  actionHref: string;
}) {
  return (
    <div className="glass-card rounded-2xl p-12 text-center">
      <div className="w-20 h-20 rounded-full bg-slate-800 flex items-center justify-center mx-auto mb-6">
        <Icon className="w-10 h-10 text-slate-600" />
      </div>
      <h3 className="text-xl font-serif font-semibold text-white mb-2">{title}</h3>
      <p className="text-slate-400 mb-6 max-w-md mx-auto">{description}</p>
      <Link href={actionHref} className="glass-button px-6 py-3 rounded-xl text-white font-medium">
        {actionLabel}
      </Link>
    </div>
  );
}
