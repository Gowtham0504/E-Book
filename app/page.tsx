"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import {
  BookOpen,
  Search,
  Download,
  Bookmark,
  Star,
  ArrowRight,
  Sparkles,
  Users,
  Globe,
  Zap,
  Shield,
  Clock,
  Heart,
  ChevronRight,
  Play,
} from "lucide-react";
import Link from "next/link";
import { books } from "@/lib/books-data";
import { useRef } from "react";

const features = [
  {
    icon: Search,
    title: "AI-Powered Search",
    description: "Find your perfect read with intelligent recommendations powered by advanced algorithms.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Download,
    title: "Offline Library",
    description: "Download unlimited books and access your entire collection without internet.",
    gradient: "from-indigo-500 to-purple-500",
  },
  {
    icon: Bookmark,
    title: "Smart Bookmarks",
    description: "Auto-sync your reading progress across all devices with cloud backup.",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: Star,
    title: "Community Hub",
    description: "Connect with readers, share reviews, and discover trending books.",
    gradient: "from-amber-500 to-orange-500",
  },
];

const stats = [
  { value: "50K+", label: "E-Books", icon: BookOpen, suffix: "" },
  { value: "1.2M", label: "Active Readers", icon: Users, suffix: "" },
  { value: "150+", label: "Countries", icon: Globe, suffix: "" },
  { value: "4.9", label: "App Rating", icon: Star, suffix: "/5" },
];

const testimonials = [
  {
    quote: "Libraria transformed my reading habits. The interface is stunning and the book selection is incredible.",
    author: "Sarah Chen",
    role: "Book Blogger",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
  },
  {
    quote: "Finally, a reading platform that feels premium. The attention to detail is remarkable.",
    author: "Marcus Johnson",
    role: "Literature Professor",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
  },
  {
    quote: "The offline reading feature is a game-changer for my daily commute. Absolutely love it!",
    author: "Emma Williams",
    role: "Avid Reader",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
  },
];

const benefits = [
  { icon: Zap, text: "Lightning Fast Performance" },
  { icon: Shield, text: "Bank-Grade Security" },
  { icon: Clock, text: "24/7 Availability" },
  { icon: Heart, text: "Handpicked Collections" },
];

export default function HomePage() {
  const featuredBooks = books.slice(0, 6);
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div ref={containerRef} className="min-h-screen overflow-x-hidden">
      {/* Animated Background Orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-40 -left-40 w-96 h-96 bg-indigo-600/20 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute top-1/4 -right-40 w-[500px] h-[500px] bg-purple-600/15 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.15, 0.3, 0.15],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 4 }}
          className="absolute bottom-0 left-1/3 w-[600px] h-[600px] bg-pink-600/10 rounded-full blur-[150px]"
        />
      </div>

      {/* Navigation */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50"
      >
        <div className="mx-4 mt-4">
          <nav className="glass rounded-2xl px-6 py-4 noise">
            <div className="flex items-center justify-between">
              <Link href="/" className="flex items-center gap-3 group">
                <div className="relative">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg"
                  >
                    <BookOpen className="w-5 h-5 text-white" />
                  </motion.div>
                  <div className="absolute -inset-2 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-xl blur-lg opacity-40 group-hover:opacity-60 transition-opacity -z-10 animate-pulse" />
                </div>
                <span className="text-2xl font-serif font-bold text-gradient hidden sm:block">
                  Libraria
                </span>
              </Link>

              <div className="hidden md:flex items-center gap-8">
                {["Library", "Search", "About"].map((item) => (
                  <Link
                    key={item}
                    href={`/${item.toLowerCase()}`}
                    className="text-sm font-medium text-slate-400 hover:text-white transition-colors relative group"
                  >
                    {item}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 group-hover:w-full transition-all duration-300" />
                  </Link>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <Link
                  href="/login"
                  className="px-5 py-2.5 text-sm font-medium text-slate-300 hover:text-white transition-colors"
                >
                  Sign In
                </Link>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    href="/register"
                    className="glass-button px-6 py-2.5 rounded-xl text-sm font-semibold text-white"
                  >
                    Get Started
                  </Link>
                </motion.div>
              </div>
            </div>
          </nav>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="relative pt-36 pb-24 px-4 md:px-8 min-h-screen flex items-center">
        <motion.div style={{ y, opacity }} className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-10 w-3 h-3 bg-indigo-400/60 rounded-full animate-float" />
          <div className="absolute top-40 right-20 w-2 h-2 bg-purple-400/60 rounded-full animate-float-slow" />
          <div className="absolute bottom-40 left-1/4 w-4 h-4 bg-pink-400/40 rounded-full animate-float" style={{ animationDelay: "1s" }} />
          <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-cyan-400/50 rounded-full animate-float-slow" style={{ animationDelay: "2s" }} />
        </motion.div>

        <div className="max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-sm text-slate-300">50,000+ Books Available</span>
                <ChevronRight className="w-4 h-4 text-slate-500" />
              </motion.div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-8 leading-[1.1]">
                <span className="text-gradient">Discover</span> Your{" "}
                <br className="hidden sm:block" />
                Next Great{" "}
                <span className="text-gradient-primary relative">
                  Adventure
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 1, duration: 0.8 }}
                    className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full origin-left"
                  />
                </span>
              </h1>

              <p className="text-xl text-slate-400 max-w-lg mb-10 leading-relaxed">
                Immerse yourself in a world of endless stories. Premium reading experience with 
                intelligent features designed for the modern bibliophile.
              </p>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-12">
                <motion.div 
                  whileHover={{ scale: 1.02, y: -2 }} 
                  whileTap={{ scale: 0.98 }}
                  className="relative group"
                >
                  <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl blur-lg opacity-60 group-hover:opacity-80 transition-opacity" />
                  <Link
                    href="/register"
                    className="relative inline-flex items-center gap-3 glass-button px-8 py-4 rounded-xl text-white font-semibold text-lg"
                  >
                    <Sparkles className="w-5 h-5" />
                    Start Reading Free
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    href="/library"
                    className="inline-flex items-center gap-3 glass-button-secondary px-8 py-4 rounded-xl text-slate-300 hover:text-white font-semibold text-lg transition-colors"
                  >
                    <Play className="w-5 h-5" />
                    Explore Library
                  </Link>
                </motion.div>
              </div>

              {/* Benefits Row */}
              <div className="grid grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={benefit.text}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center">
                      <benefit.icon className="w-4 h-4 text-indigo-400" />
                    </div>
                    <span className="text-sm text-slate-400">{benefit.text}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Content - Floating Books */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="relative h-[600px] hidden lg:block"
            >
              {/* Central Glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-500/20 rounded-full blur-[80px]" />
              
              {/* Floating Book Cards */}
              {featuredBooks.slice(0, 5).map((book, i) => {
                const positions = [
                  { top: "5%", left: "10%", rotate: -12, delay: 0 },
                  { top: "15%", right: "5%", rotate: 8, delay: 0.2 },
                  { top: "40%", left: "0%", rotate: -5, delay: 0.4 },
                  { top: "45%", right: "10%", rotate: 15, delay: 0.6 },
                  { bottom: "10%", left: "25%", rotate: -8, delay: 0.8 },
                ];
                const pos = positions[i];
                
                return (
                  <motion.div
                    key={book.id}
                    initial={{ opacity: 0, y: 50, rotate: pos.rotate - 10 }}
                    animate={{ opacity: 1, y: 0, rotate: pos.rotate }}
                    transition={{ delay: 0.5 + pos.delay, duration: 0.8 }}
                    style={{ ...pos }}
                    className="absolute"
                  >
                    <motion.div
                      animate={{
                        y: [0, -15, 0],
                        rotate: [pos.rotate, pos.rotate + 3, pos.rotate],
                      }}
                      transition={{
                        duration: 5 + i,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="relative group cursor-pointer"
                    >
                      <div className="absolute -inset-2 bg-gradient-to-br from-indigo-500/30 to-purple-500/30 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <div className="relative w-32 h-44 rounded-xl overflow-hidden shadow-2xl shadow-black/50 ring-1 ring-white/10">
                        <img
                          src={book.coverUrl}
                          alt={book.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </motion.div>
                  </motion.div>
                );
              })}

              {/* Decorative Elements */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-indigo-500/10 rounded-full"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-purple-500/5 rounded-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 md:px-8 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/20 to-transparent" />
        <div className="max-w-6xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-card-premium rounded-3xl p-8 md:p-12 noise"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <stat.icon className="w-6 h-6 text-indigo-400" />
                  </div>
                  <p className="text-4xl md:text-5xl font-bold text-gradient-primary mb-2">
                    {stat.value}
                    <span className="text-2xl text-slate-500">{stat.suffix}</span>
                  </p>
                  <p className="text-slate-400 font-medium">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Books */}
      <section className="py-24 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row md:items-end justify-between mb-12"
          >
            <div>
              <span className="text-indigo-400 font-medium mb-2 block">Curated Selection</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-white">
                Featured <span className="text-gradient-primary">Books</span>
              </h2>
            </div>
            <Link
              href="/library"
              className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 font-medium mt-4 md:mt-0 transition-colors group"
            >
              View all books
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {featuredBooks.map((book, index) => (
              <motion.div
                key={book.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="group"
              >
                <Link href={`/book/${book.id}`}>
                  <motion.div
                    whileHover={{ y: -12 }}
                    className="relative"
                  >
                    <div className="absolute -inset-2 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="glass-card rounded-2xl overflow-hidden relative">
                      <div className="aspect-[3/4] overflow-hidden">
                        <img
                          src={book.coverUrl}
                          alt={book.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                        <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full glass">
                          <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                          <span className="text-xs font-medium text-white">{book.rating}</span>
                        </div>
                        <div className="absolute bottom-3 left-3 right-3">
                          <span className="text-xs text-indigo-400 font-medium">{book.category}</span>
                        </div>
                      </div>
                      <div className="p-4">
                        <h3 className="font-serif font-semibold text-white line-clamp-1 group-hover:text-gradient-primary transition-all">
                          {book.title}
                        </h3>
                        <p className="text-sm text-slate-500 mt-1">{book.author}</p>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 md:px-8 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-950/10 via-purple-950/10 to-transparent" />
        <div className="max-w-6xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-indigo-400 font-medium mb-2 block">Why Choose Libraria</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
              Everything You <span className="text-gradient-primary">Need</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              Powerful features designed to transform your reading experience into something extraordinary.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
              >
                <motion.div
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="glass-card-premium rounded-2xl p-8 h-full hover-lift noise"
                >
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 shadow-lg`}>
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-serif font-semibold text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed text-lg">{feature.description}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-indigo-400 font-medium mb-2 block">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white">
              Loved by <span className="text-gradient-primary">Readers</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.author}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <motion.div
                  whileHover={{ y: -5 }}
                  className="glass-card rounded-2xl p-8 h-full relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 text-8xl font-serif text-indigo-500/10 leading-none">
                    &quot;
                  </div>
                  <p className="text-slate-300 text-lg leading-relaxed mb-8 relative z-10">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-4 relative z-10">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.author}
                      className="w-12 h-12 rounded-full object-cover ring-2 ring-indigo-500/30"
                    />
                    <div>
                      <p className="font-semibold text-white">{testimonial.author}</p>
                      <p className="text-sm text-slate-500">{testimonial.role}</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Glow Effects */}
            <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-pink-500/20 rounded-[32px] blur-2xl" />
            
            <div className="glass-card-premium rounded-3xl p-12 md:p-16 text-center relative overflow-hidden noise">
              {/* Decorative Orbs */}
              <div className="absolute top-0 left-0 w-64 h-64 bg-indigo-500/20 rounded-full blur-[80px] -translate-x-1/2 -translate-y-1/2" />
              <div className="absolute bottom-0 right-0 w-64 h-64 bg-purple-500/20 rounded-full blur-[80px] translate-x-1/2 translate-y-1/2" />

              <div className="relative z-10">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", delay: 0.2 }}
                  className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-indigo-500/30"
                >
                  <BookOpen className="w-10 h-10 text-white" />
                </motion.div>
                
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6 text-balance">
                  Ready to Start Your{" "}
                  <span className="text-gradient-primary">Reading Journey</span>?
                </h2>
                <p className="text-xl text-slate-400 mb-10 max-w-xl mx-auto text-pretty">
                  Join millions of readers who have discovered their next favorite book on Libraria.
                </p>
                <motion.div 
                  whileHover={{ scale: 1.02 }} 
                  whileTap={{ scale: 0.98 }}
                  className="inline-block"
                >
                  <Link
                    href="/register"
                    className="inline-flex items-center gap-3 glass-button px-10 py-5 rounded-2xl text-white font-semibold text-lg"
                  >
                    <Sparkles className="w-5 h-5" />
                    Create Free Account
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-4 md:px-8 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <Link href="/" className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-serif font-bold text-gradient">Libraria</span>
              </Link>
              <p className="text-slate-500 max-w-sm leading-relaxed">
                Your premium digital reading companion. Discover, download, and devour 
                thousands of books from anywhere in the world.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Product</h4>
              <ul className="space-y-3">
                {["Library", "Search", "Bookmarks", "Downloads"].map((item) => (
                  <li key={item}>
                    <Link href={`/${item.toLowerCase()}`} className="text-slate-500 hover:text-white transition-colors">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Account</h4>
              <ul className="space-y-3">
                {["Sign In", "Register", "Settings", "Help"].map((item) => (
                  <li key={item}>
                    <Link href={`/${item.toLowerCase().replace(" ", "-")}`} className="text-slate-500 hover:text-white transition-colors">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-600">
              2024 Libraria. Crafted with care for book lovers everywhere.
            </p>
            <div className="flex items-center gap-6">
              {["Privacy", "Terms", "Cookies"].map((item) => (
                <Link key={item} href="#" className="text-sm text-slate-600 hover:text-slate-400 transition-colors">
                  {item}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
