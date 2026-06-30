"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Star,
  Send,
  Sparkles,
  Check,
  AlertCircle,
} from "lucide-react";
import { Navigation } from "@/components/navigation";
import { books } from "@/lib/books-data";

const ratingLabels = [
  "Select a rating",
  "Poor - Not recommended",
  "Fair - Has some issues",
  "Good - Enjoyable read",
  "Great - Highly recommended",
  "Excellent - A masterpiece",
];

export default function ReviewPage() {
  const params = useParams();
  const router = useRouter();
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const book = books.find((b) => b.id === params.id);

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (rating === 0) {
      setError("Please select a rating");
      return;
    }

    if (content.length < 20) {
      setError("Please write at least 20 characters in your review");
      return;
    }

    setIsSubmitting(true);

    // Simulate submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setSubmitted(true);

    // Redirect after showing success
    setTimeout(() => {
      router.push(`/book/${book.id}`);
    }, 2000);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card rounded-2xl p-12 text-center max-w-md"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", bounce: 0.5 }}
            className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-6"
          >
            <Check className="w-10 h-10 text-emerald-400" />
          </motion.div>
          <h2 className="text-2xl font-serif font-bold text-white mb-2">
            Review Submitted
          </h2>
          <p className="text-slate-400">
            Thank you for sharing your thoughts. Redirecting you back to the book...
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navigation
        user={{ name: "Reader", email: "reader@example.com" }}
        onLogout={() => {}}
      />

      <main className="pt-28 pb-16 px-4 md:px-8 max-w-3xl mx-auto">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => router.back()}
          className="flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to book
        </motion.button>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4 text-balance">
            Write a Review
          </h1>
          <p className="text-slate-400">
            Share your thoughts about &quot;{book.title}&quot;
          </p>
        </motion.div>

        {/* Book Preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glass-card rounded-2xl p-4 mb-8 flex gap-4"
        >
          <img
            src={book.coverUrl}
            alt={book.title}
            className="w-20 h-28 object-cover rounded-lg"
          />
          <div>
            <h2 className="font-serif font-semibold text-white">{book.title}</h2>
            <p className="text-sm text-slate-400 mb-2">{book.author}</p>
            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(book.rating)
                        ? "text-amber-400 fill-amber-400"
                        : "text-slate-600"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-slate-400">
                {book.rating} ({book.reviewCount.toLocaleString()} reviews)
              </span>
            </div>
          </div>
        </motion.div>

        {/* Review Form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          {/* Rating Selection */}
          <div className="glass-card rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Your Rating</h3>
            <div className="flex flex-col items-center">
              <div className="flex gap-2 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <motion.button
                    key={star}
                    type="button"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => setRating(star)}
                    className="p-2 transition-colors"
                  >
                    <Star
                      className={`w-10 h-10 transition-colors ${
                        star <= (hoverRating || rating)
                          ? "text-amber-400 fill-amber-400"
                          : "text-slate-600"
                      }`}
                    />
                  </motion.button>
                ))}
              </div>
              <p className="text-sm text-slate-400">
                {ratingLabels[hoverRating || rating]}
              </p>
            </div>
          </div>

          {/* Review Title */}
          <div className="glass-card rounded-2xl p-6">
            <label htmlFor="title" className="block text-lg font-semibold text-white mb-4">
              Review Title <span className="text-slate-500 font-normal text-sm">(Optional)</span>
            </label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Summarize your review in a few words"
              className="w-full glass-input rounded-xl px-4 py-3.5 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              maxLength={100}
            />
            <p className="text-xs text-slate-500 mt-2 text-right">{title.length}/100</p>
          </div>

          {/* Review Content */}
          <div className="glass-card rounded-2xl p-6">
            <label htmlFor="content" className="block text-lg font-semibold text-white mb-4">
              Your Review
            </label>
            <textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="What did you like or dislike about this book? Would you recommend it to others?"
              rows={6}
              className="w-full glass-input rounded-xl px-4 py-3.5 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-none"
              maxLength={2000}
            />
            <div className="flex items-center justify-between mt-2">
              <p className="text-xs text-slate-500">Minimum 20 characters</p>
              <p className={`text-xs ${content.length < 20 ? "text-slate-500" : "text-emerald-400"}`}>
                {content.length}/2000
              </p>
            </div>
          </div>

          {/* Review Guidelines */}
          <div className="glass rounded-xl p-4">
            <h4 className="text-sm font-medium text-slate-300 mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              Tips for a great review
            </h4>
            <ul className="text-xs text-slate-500 space-y-1">
              <li>Be specific about what you liked or disliked</li>
              <li>Avoid major spoilers or use spoiler warnings</li>
              <li>Keep it respectful and constructive</li>
              <li>Share who might enjoy this book</li>
            </ul>
          </div>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 flex items-center gap-3"
            >
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              {error}
            </motion.div>
          )}

          {/* Submit Button */}
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => router.back()}
              className="flex-1 glass py-4 rounded-xl text-slate-300 font-semibold hover:text-white hover:bg-white/10 transition-all"
            >
              Cancel
            </button>
            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 glass-button py-4 rounded-xl text-white font-semibold flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isSubmitting ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                >
                  <Sparkles className="w-5 h-5" />
                </motion.div>
              ) : (
                <>
                  Submit Review
                  <Send className="w-5 h-5" />
                </>
              )}
            </motion.button>
          </div>
        </motion.form>
      </main>
    </div>
  );
}
