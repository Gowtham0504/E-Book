"use client";

import { motion } from "framer-motion";
import { Star, Download, BookOpen } from "lucide-react";
import Link from "next/link";
import type { Book } from "@/lib/books-data";

interface BookCardProps {
  book: Book;
  index?: number;
}

export function BookCard({ book, index = 0 }: BookCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group"
    >
      <Link href={`/book/${book.id}`}>
        <div className="glass-card rounded-2xl overflow-hidden transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-indigo-500/20">
          {/* Cover Image */}
          <div className="relative aspect-[3/4] overflow-hidden">
            <img
              src={book.coverUrl}
              alt={book.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
            
            {/* Availability Badge */}
            <div className="absolute top-3 right-3">
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium backdrop-blur-md ${
                  book.available
                    ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                    : "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                }`}
              >
                {book.available ? "Available" : "Coming Soon"}
              </span>
            </div>

            {/* Category Badge */}
            <div className="absolute top-3 left-3">
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 backdrop-blur-md">
                {book.category}
              </span>
            </div>

            {/* Quick Actions Overlay */}
            <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-12 h-12 rounded-full glass flex items-center justify-center text-white hover:bg-indigo-500/50 transition-colors"
                onClick={(e) => {
                  e.preventDefault();
                  // Download action
                }}
              >
                <Download className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-12 h-12 rounded-full glass flex items-center justify-center text-white hover:bg-indigo-500/50 transition-colors"
                onClick={(e) => {
                  e.preventDefault();
                  // Read action
                }}
              >
                <BookOpen className="w-5 h-5" />
              </motion.button>
            </div>
          </div>

          {/* Content */}
          <div className="p-5">
            <h3 className="font-serif text-lg font-semibold text-white mb-1 line-clamp-1 group-hover:text-gradient-primary transition-all">
              {book.title}
            </h3>
            <p className="text-sm text-slate-400 mb-3">{book.author}</p>

            {/* Rating & Stats */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                <span className="text-sm font-medium text-white">{book.rating}</span>
                <span className="text-xs text-slate-500">({book.reviewCount.toLocaleString()})</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-500">
                <Download className="w-3.5 h-3.5" />
                <span className="text-xs">{book.downloadCount.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
