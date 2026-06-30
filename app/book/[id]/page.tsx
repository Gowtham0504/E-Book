"use client";

import { useState, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Star,
  Download,
  BookOpen,
  Bookmark,
  Share2,
  Clock,
  Globe,
  Calendar,
  Users,
  Heart,
  MessageSquare,
  ChevronRight,
  Check,
  Sparkles,
  Play,
  Award,
  TrendingUp,
} from "lucide-react";
import { Navigation } from "@/components/navigation";
import { books, reviews as allReviews } from "@/lib/books-data";

export default function BookDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadComplete, setDownloadComplete] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);

  const book = books.find((b) => b.id === id);
  const bookReviews = allReviews.filter((r) => r.bookId === id);

  if (!book) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center glass-card-premium rounded-3xl p-12"
        >
          <div className="w-20 h-20 rounded-2xl bg-slate-800 flex items-center justify-center mx-auto mb-6">
            <BookOpen className="w-10 h-10 text-slate-600" />
          </div>
          <h1 className="text-2xl font-serif font-bold text-white mb-4">Book not found</h1>
          <p className="text-slate-400 mb-6">The book you&apos;re looking for doesn&apos;t exist.</p>
          <Link href="/library" className="glass-button px-8 py-4 rounded-xl text-white font-semibold inline-flex items-center gap-2">
            <ArrowLeft className="w-5 h-5" />
            Back to Library
          </Link>
        </motion.div>
      </div>
    );
  }

  const handleDownload = async () => {
    setIsDownloading(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsDownloading(false);
    setDownloadComplete(true);
    setTimeout(() => setDownloadComplete(false), 3000);
  };

  const relatedBooks = books.filter((b) => b.category === book.category && b.id !== book.id).slice(0, 4);

  return (
    <div className="min-h-screen relative">
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 right-0 w-[800px] h-[800px] bg-indigo-600/15 rounded-full blur-[200px]"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.08, 0.15, 0.08],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[150px]"
        />
      </div>

      <Navigation
        user={{ name: "Reader", email: "reader@example.com" }}
        onLogout={() => {}}
      />

      <main className="pt-28 pb-16 px-4 md:px-8 max-w-7xl mx-auto relative z-10">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ x: -5 }}
          onClick={() => router.back()}
          className="flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Library</span>
        </motion.button>

        <div className="grid lg:grid-cols-[400px_1fr] gap-10 lg:gap-16">
          {/* Left Column - Book Cover */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="sticky top-28">
              {/* Cover Image */}
              <div className="relative mb-8">
                <motion.div
                  whileHover={{ scale: 1.02, y: -5 }}
                  transition={{ duration: 0.3 }}
                  className="relative rounded-3xl overflow-hidden shadow-2xl"
                >
                  {/* Glow Effect */}
                  <div className="absolute -inset-4 bg-gradient-to-br from-indigo-500/30 via-purple-500/20 to-pink-500/30 rounded-[2rem] blur-2xl -z-10" />
                  
                  <img
                    src={book.coverUrl}
                    alt={book.title}
                    className="w-full aspect-[3/4] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                  
                  {/* Availability Badge */}
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="absolute top-5 right-5"
                  >
                    <span
                      className={`px-4 py-2 rounded-full text-sm font-semibold backdrop-blur-md flex items-center gap-2 ${
                        book.available
                          ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                          : "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                      }`}
                    >
                      {book.available ? (
                        <>
                          <Check className="w-4 h-4" />
                          Available
                        </>
                      ) : (
                        <>
                          <Clock className="w-4 h-4" />
                          Coming Soon
                        </>
                      )}
                    </span>
                  </motion.div>

                  {/* Best Seller Badge */}
                  {book.rating >= 4.5 && (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 }}
                      className="absolute top-5 left-5"
                    >
                      <span className="px-4 py-2 rounded-full text-sm font-semibold bg-gradient-to-r from-amber-500/30 to-orange-500/30 text-amber-300 border border-amber-500/30 backdrop-blur-md flex items-center gap-2">
                        <Award className="w-4 h-4" />
                        Bestseller
                      </span>
                    </motion.div>
                  )}

                  {/* Play Button Overlay */}
                  <Link
                    href={`/read/${book.id}`}
                    className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300 bg-slate-950/40"
                  >
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center shadow-2xl shadow-indigo-500/50"
                    >
                      <Play className="w-8 h-8 text-white ml-1" />
                    </motion.div>
                  </Link>
                </motion.div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <motion.button
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleDownload}
                    disabled={isDownloading || !book.available}
                    className="relative group"
                  >
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl blur opacity-50 group-hover:opacity-70 transition-opacity" />
                    <div className="relative glass-button py-4 rounded-xl text-white font-semibold flex items-center justify-center gap-3">
                      {isDownloading ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        >
                          <Download className="w-5 h-5" />
                        </motion.div>
                      ) : downloadComplete ? (
                        <>
                          <Check className="w-5 h-5" />
                          Downloaded
                        </>
                      ) : (
                        <>
                          <Download className="w-5 h-5" />
                          Download
                        </>
                      )}
                    </div>
                  </motion.button>
                  
                  <motion.div whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }}>
                    <Link
                      href={`/read/${book.id}`}
                      className="w-full glass-card py-4 rounded-xl text-white font-semibold flex items-center justify-center gap-3 hover:bg-white/10 transition-colors"
                    >
                      <BookOpen className="w-5 h-5" />
                      Read Online
                    </Link>
                  </motion.div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsBookmarked(!isBookmarked)}
                    className={`glass-card py-4 rounded-xl flex items-center justify-center gap-2 transition-all ${
                      isBookmarked ? "text-indigo-400 ring-2 ring-indigo-500/50 bg-indigo-500/10" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    <Bookmark className={`w-5 h-5 ${isBookmarked ? "fill-current" : ""}`} />
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsLiked(!isLiked)}
                    className={`glass-card py-4 rounded-xl flex items-center justify-center gap-2 transition-all ${
                      isLiked ? "text-red-400 ring-2 ring-red-500/50 bg-red-500/10" : "text-slate-400 hover:text-red-400"
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${isLiked ? "fill-current" : ""}`} />
                  </motion.button>
                  
                  <div className="relative">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setShowShareMenu(!showShareMenu)}
                      className={`w-full glass-card py-4 rounded-xl flex items-center justify-center gap-2 transition-all ${
                        showShareMenu ? "text-indigo-400 ring-2 ring-indigo-500/50" : "text-slate-400 hover:text-white"
                      }`}
                    >
                      <Share2 className="w-5 h-5" />
                    </motion.button>
                    
                    <AnimatePresence>
                      {showShareMenu && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          className="absolute bottom-full left-0 right-0 mb-3 glass-card-premium rounded-xl p-2 z-10"
                        >
                          {["Twitter", "Facebook", "Copy Link"].map((platform) => (
                            <button
                              key={platform}
                              onClick={() => setShowShareMenu(false)}
                              className="w-full px-4 py-3 text-sm text-left text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                            >
                              {platform}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Book Details */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {/* Category & Trending Badge */}
              <div className="flex items-center gap-3 mb-6">
                <span className="px-4 py-2 rounded-full text-sm font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  {book.category}
                </span>
                {book.downloadCount > 5000 && (
                  <span className="px-4 py-2 rounded-full text-sm font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" />
                    Trending
                  </span>
                )}
              </div>

              {/* Title & Author */}
              <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-4 leading-tight">
                {book.title}
              </h1>
              <p className="text-2xl text-slate-400 mb-8">
                by <span className="text-slate-300">{book.author}</span>
              </p>

              {/* Rating */}
              <div className="flex items-center gap-6 mb-10">
                <div className="flex items-center gap-2">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 + i * 0.1 }}
                    >
                      <Star
                        className={`w-6 h-6 ${
                          i < Math.floor(book.rating)
                            ? "text-amber-400 fill-amber-400"
                            : "text-slate-700"
                        }`}
                      />
                    </motion.div>
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-3xl font-bold text-white">{book.rating}</span>
                  <div className="text-slate-500">
                    <span className="block text-sm">out of 5</span>
                    <span className="text-xs">{book.reviewCount.toLocaleString()} reviews</span>
                  </div>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                {[
                  { icon: Clock, label: "Pages", value: book.pages, color: "text-indigo-400" },
                  { icon: Globe, label: "Language", value: book.language, color: "text-emerald-400" },
                  { icon: Calendar, label: "Published", value: book.publishedYear, color: "text-amber-400" },
                  { icon: Users, label: "Readers", value: `${(book.downloadCount / 1000).toFixed(1)}K`, color: "text-pink-400" },
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    whileHover={{ y: -3 }}
                    className="glass-card rounded-2xl p-5 group"
                  >
                    <stat.icon className={`w-6 h-6 ${stat.color} mb-3 group-hover:scale-110 transition-transform`} />
                    <p className="text-sm text-slate-500 mb-1">{stat.label}</p>
                    <p className="text-xl font-bold text-white">{stat.value}</p>
                  </motion.div>
                ))}
              </div>

              {/* Description */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="glass-card-premium rounded-3xl p-8 mb-10 noise"
              >
                <h2 className="text-xl font-serif font-semibold text-white mb-5 flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-indigo-400" />
                  About this book
                </h2>
                <p className="text-slate-300 leading-relaxed text-lg">{book.description}</p>
              </motion.div>

              {/* Reviews Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="glass-card rounded-3xl p-8 mb-10"
              >
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-xl font-serif font-semibold text-white flex items-center gap-3">
                    <MessageSquare className="w-5 h-5 text-indigo-400" />
                    Reader Reviews
                  </h2>
                  <Link
                    href={`/book/${book.id}/reviews`}
                    className="text-sm text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors group"
                  >
                    See all
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

                {bookReviews.length > 0 ? (
                  <div className="space-y-6">
                    {bookReviews.slice(0, 3).map((review, index) => (
                      <motion.div
                        key={review.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.7 + index * 0.1 }}
                        className="pb-6 border-b border-white/5 last:border-0 last:pb-0"
                      >
                        <div className="flex items-start gap-4">
                          <img
                            src={review.userAvatar}
                            alt={review.userName}
                            className="w-12 h-12 rounded-full ring-2 ring-indigo-500/20"
                          />
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-semibold text-white">{review.userName}</span>
                              <div className="flex items-center gap-1">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`w-4 h-4 ${
                                      i < review.rating
                                        ? "text-amber-400 fill-amber-400"
                                        : "text-slate-700"
                                    }`}
                                  />
                                ))}
                              </div>
                            </div>
                            <p className="text-slate-400 leading-relaxed">{review.comment}</p>
                            <p className="text-xs text-slate-600 mt-3">{review.date}</p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <MessageSquare className="w-12 h-12 text-slate-700 mx-auto mb-4" />
                    <p className="text-slate-500">No reviews yet. Be the first to review!</p>
                  </div>
                )}

                <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                  <Link
                    href={`/book/${book.id}/review`}
                    className="mt-6 w-full glass py-4 rounded-xl text-slate-300 hover:text-white font-semibold flex items-center justify-center gap-3 transition-colors"
                  >
                    <Star className="w-5 h-5" />
                    Write a Review
                  </Link>
                </motion.div>
              </motion.div>

              {/* Related Books */}
              {relatedBooks.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                >
                  <h2 className="text-xl font-serif font-semibold text-white mb-6 flex items-center gap-3">
                    <BookOpen className="w-5 h-5 text-indigo-400" />
                    More in {book.category}
                  </h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                    {relatedBooks.map((relatedBook, index) => (
                      <motion.div
                        key={relatedBook.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 + index * 0.1 }}
                        whileHover={{ y: -8 }}
                        className="group"
                      >
                        <Link href={`/book/${relatedBook.id}`}>
                          <div className="glass-card rounded-2xl overflow-hidden">
                            <div className="relative">
                              <img
                                src={relatedBook.coverUrl}
                                alt={relatedBook.title}
                                className="w-full aspect-[3/4] object-cover group-hover:scale-105 transition-transform duration-500"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                          </div>
                          <p className="mt-3 font-semibold text-white line-clamp-1 group-hover:text-indigo-400 transition-colors">
                            {relatedBook.title}
                          </p>
                          <p className="text-sm text-slate-500">{relatedBook.author}</p>
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
