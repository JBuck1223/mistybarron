'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import {
  BookOpen,
  Sparkles,
  Heart,
  Brain,
  Lightbulb,
  Star,
  ArrowRight,
  ChevronDown,
  Mail,
  ExternalLink,
  Feather,
  MessageCircleHeart,
  Rocket,
  Smile,
  Gem,
  BookMarked,
  PenTool,
  BotMessageSquare,
  Mic,
  Download,
  Instagram,
  Send,
} from 'lucide-react'

const books = [
  {
    title: 'Willa Wished a Wishing Wish',
    hook: 'A rhyming journey about the power of intentional wishing and believing in your dreams.',
    amazon: 'https://www.amazon.com/stores/Misty-Barron/author/B07ZJKZKWY',
    color: 'lavender',
  },
  {
    title: 'Laugh With Me',
    hook: 'An invitation to find joy together — because laughter is the fastest way to heal.',
    amazon: 'https://www.amazon.com/stores/Misty-Barron/author/B07ZJKZKWY',
    color: 'coral',
  },
  {
    title: 'Laughter Wins',
    hook: 'When life gets tough, laughter always wins. A story of resilience through joy.',
    amazon: 'https://www.amazon.com/stores/Misty-Barron/author/B07ZJKZKWY',
    color: 'gold',
  },
  {
    title: 'The Science of Getting Rich: Remixed',
    hook: 'Timeless abundance principles reimagined for a new generation of thinkers.',
    amazon: 'https://www.amazon.com/stores/Misty-Barron/author/B07ZJKZKWY',
    color: 'sage',
  },
]

const colorMap: Record<string, { bg: string; border: string; accent: string }> = {
  lavender: { bg: 'bg-lavender-soft', border: 'border-lavender-light/30', accent: 'text-lavender-dark' },
  coral: { bg: 'bg-coral-soft', border: 'border-coral-light/30', accent: 'text-coral' },
  gold: { bg: 'bg-gold-soft', border: 'border-gold-light/30', accent: 'text-gold-dark' },
  sage: { bg: 'bg-sage-soft', border: 'border-sage-light/30', accent: 'text-sage-dark' },
}

const beliefs = [
  { icon: Brain, text: 'Thoughts create reality — at any age' },
  { icon: Smile, text: 'Laughter heals faster than fear' },
  { icon: Star, text: 'Confidence is a skill we can teach' },
  { icon: Lightbulb, text: 'Questions open doors that affirmations can\'t' },
]

const expandItems = [
  { icon: BookMarked, title: 'Workbooks & Journals', description: 'Guided tools for kids and adults to practice intentional thinking daily.' },
  { icon: PenTool, title: 'Courses & Programs', description: 'Structured mindset journeys built on the principles woven through every story.' },
  { icon: BotMessageSquare, title: 'SparkQueries', description: 'AI-powered question-based coaching that rewires thinking through curiosity, not commands.' },
  { icon: Mic, title: 'Speaking & Workshops', description: 'Live experiences that bring the books to life for schools, events, and organizations.' },
]

export default function HomePage() {
  const [email, setEmail] = useState('')

  return (
    <>
      {/* NAV */}
      <nav className="absolute top-0 left-0 right-0 z-50 py-5">
        <div className="max-w-[1600px] mx-auto px-6 sm:px-8 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <Image
              src="/images/logo.png"
              alt="Misty Barron"
              width={36}
              height={36}
              className="w-8 h-8 object-contain"
              priority
            />
            <span className="font-[var(--font-playfair)] text-mb-charcoal text-lg font-semibold italic">
              Misty Barron
            </span>
          </a>
          <div className="hidden md:flex items-center gap-8">
            {[
              { label: 'Books', href: '#books' },
              { label: 'About', href: '#about' },
              { label: 'Philosophy', href: '#philosophy' },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-mb-muted text-sm tracking-wide hover:text-mb-charcoal transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://www.amazon.com/stores/Misty-Barron/author/B07ZJKZKWY"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 bg-lavender text-white text-sm font-medium rounded-full
                hover:bg-lavender-dark transition-all duration-300 hover:shadow-lg hover:shadow-lavender/20"
            >
              Shop Books
            </a>
          </div>
        </div>
      </nav>

      <main>
        {/* HERO */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-b from-mb-cream via-lavender-soft/30 to-mb-cream" />
            <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] rounded-full blur-[200px] opacity-30 bg-lavender-soft" />
            <div className="absolute bottom-1/3 left-1/4 w-[300px] h-[300px] rounded-full blur-[180px] opacity-20 bg-gold-soft" />
          </div>

          <div className="relative z-10 text-center px-4 sm:px-6 max-w-[1600px] mx-auto pt-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-lavender/20 bg-lavender-soft/50 mb-8"
              >
                <Sparkles className="w-4 h-4 text-lavender" />
                <span className="text-lavender-dark text-sm tracking-wide">
                  Author &middot; Publisher &middot; Mindset Creator
                </span>
              </motion.div>

              <div className="flex flex-col items-center mb-6">
                <Image
                  src="/images/logo.png"
                  alt="Misty Barron"
                  width={120}
                  height={120}
                  className="w-24 h-24 sm:w-28 sm:h-28 object-contain"
                  priority
                />
              </div>

              <h1 className="font-[var(--font-playfair)] text-4xl md:text-5xl lg:text-6xl font-bold text-mb-charcoal mb-4 leading-tight max-w-4xl mx-auto">
                Stories That Shape How You{' '}
                <span className="text-gradient-warm italic">Think, Feel, and Grow</span>
              </h1>

              <p className="text-mb-muted text-lg md:text-xl tracking-wide mb-10 max-w-3xl mx-auto">
                Books that blend imagination, mindset, and emotional strength —
                for kids and the adults reading beside them.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="#books"
                  className="px-8 py-3.5 bg-lavender text-white font-medium text-base rounded-full
                    hover:bg-lavender-dark transition-all duration-300
                    hover:shadow-lg hover:shadow-lavender/20 active:scale-95
                    inline-flex items-center gap-2"
                >
                  Explore the Books
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#about"
                  className="px-8 py-3.5 border border-card-border text-mb-muted font-medium text-base rounded-full
                    hover:border-lavender/40 hover:text-mb-charcoal transition-all duration-300 active:scale-95"
                >
                  Meet Misty
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="mt-16 md:mt-24"
            >
              <a href="#about" className="inline-flex flex-col items-center gap-2 text-mb-muted/40 hover:text-mb-muted transition-colors duration-300">
                <span className="text-xs tracking-widest uppercase">Discover</span>
                <ChevronDown className="w-4 h-4 animate-bounce" />
              </a>
            </motion.div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="relative py-24 md:py-32">
          <div className="max-w-[1600px] mx-auto px-6 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <p className="text-lavender text-sm tracking-widest uppercase mb-3">
                  Meet the Author
                </p>
                <h2 className="font-[var(--font-playfair)] text-4xl md:text-5xl font-bold text-mb-charcoal mb-6">
                  About Misty
                </h2>
                <div className="space-y-4 text-mb-charcoal-light text-lg leading-relaxed">
                  <p>
                    Misty Barron is an author, publisher, and mindset creator on a mission to
                    plant powerful beliefs in the minds of children — and the adults who love them.
                  </p>
                  <p>
                    Her work lives at the intersection of storytelling and personal growth,
                    blending confidence, joy, and intentional thinking into every page. She writes
                    for kids, but speaks to the heart reading beside them.
                  </p>
                  <p>
                    As a grandmother, storyteller, and personal growth advocate, Misty believes
                    that the right story at the right time can change the trajectory of a life.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="grid grid-cols-2 gap-4"
              >
                {[
                  { icon: Feather, label: 'Author & Publisher', desc: 'Multiple titles across children\'s and personal development' },
                  { icon: Heart, label: 'Grandmother', desc: 'Writing from lived wisdom and generational love' },
                  { icon: Lightbulb, label: 'Mindset Creator', desc: 'Blending storytelling with intentional thinking tools' },
                  { icon: MessageCircleHeart, label: 'Storyteller', desc: 'Making big life concepts simple and engaging' },
                ].map((item, i) => (
                  <div
                    key={item.label}
                    className="p-5 rounded-2xl border border-card-border bg-mb-white hover:border-lavender/30
                      transition-all duration-300 hover:shadow-lg hover:shadow-lavender/5"
                  >
                    <div className="w-10 h-10 rounded-xl bg-lavender-soft flex items-center justify-center mb-3">
                      <item.icon className="w-5 h-5 text-lavender" />
                    </div>
                    <p className="font-semibold text-mb-charcoal text-sm mb-1">{item.label}</p>
                    <p className="text-mb-muted text-xs leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* BOOKS */}
        <section id="books" className="relative py-24 md:py-32 bg-mb-white">
          <div className="max-w-[1600px] mx-auto px-6 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <p className="text-gold-dark text-sm tracking-widest uppercase mb-3">
                The Collection
              </p>
              <h2 className="font-[var(--font-playfair)] text-4xl md:text-5xl font-bold text-mb-charcoal mb-4">
                Books That Plant Beliefs
              </h2>
              <p className="text-mb-muted text-lg max-w-2xl mx-auto">
                Rhyming, engaging, and emotionally impactful stories designed to teach
                big life concepts in simple language.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {books.map((book, i) => {
                const colors = colorMap[book.color]
                return (
                  <motion.div
                    key={book.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className={`group p-6 rounded-2xl border ${colors.border} ${colors.bg}
                      hover:shadow-lg transition-all duration-300`}
                  >
                    <div className="w-12 h-12 rounded-xl bg-mb-white/80 flex items-center justify-center mb-4">
                      <BookOpen className={`w-6 h-6 ${colors.accent}`} />
                    </div>
                    <h3 className={`font-[var(--font-playfair)] text-xl font-bold ${colors.accent} mb-3 leading-tight`}>
                      {book.title}
                    </h3>
                    <p className="text-mb-charcoal-light text-sm leading-relaxed mb-5">
                      {book.hook}
                    </p>
                    <a
                      href={book.amazon}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-mb-charcoal
                        hover:text-lavender-dark transition-colors duration-300
                        group-hover:translate-x-0.5"
                    >
                      Buy on Amazon
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </motion.div>
                )
              })}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-center mt-10"
            >
              <a
                href="https://www.amazon.com/stores/Misty-Barron/author/B07ZJKZKWY"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border border-card-border rounded-full text-sm font-medium
                  text-mb-charcoal hover:border-lavender/40 hover:text-lavender-dark transition-all duration-300"
              >
                View All Books on Amazon
                <ExternalLink className="w-4 h-4" />
              </a>
            </motion.div>
          </div>
        </section>

        {/* PHILOSOPHY */}
        <section id="philosophy" className="relative py-24 md:py-32">
          <div className="max-w-[1600px] mx-auto px-6 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <p className="text-lavender text-sm tracking-widest uppercase mb-3">
                The Core Belief
              </p>
              <h2 className="font-[var(--font-playfair)] text-4xl md:text-5xl font-bold text-mb-charcoal mb-4">
                We Don&apos;t Just Tell Stories
              </h2>
              <p className="font-[var(--font-playfair)] text-2xl md:text-3xl italic text-gradient-warm max-w-2xl mx-auto">
                We plant beliefs.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {beliefs.map((item, i) => (
                <motion.div
                  key={item.text}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex items-center gap-4 p-6 rounded-2xl border border-card-border bg-mb-white
                    hover:border-lavender/30 hover:shadow-lg hover:shadow-lavender/5 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-lavender-soft flex items-center justify-center shrink-0">
                    <item.icon className="w-6 h-6 text-lavender" />
                  </div>
                  <p className="font-[var(--font-playfair)] text-lg font-medium text-mb-charcoal italic">
                    &ldquo;{item.text}&rdquo;
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-16 text-center max-w-3xl mx-auto"
            >
              <div className="p-8 rounded-2xl bg-gradient-to-br from-lavender-soft/60 via-mb-white to-gold-soft/40 border border-lavender/10">
                <Gem className="w-8 h-8 text-lavender mx-auto mb-4" />
                <p className="text-mb-charcoal-light text-lg leading-relaxed">
                  Every book is designed to influence both children <em>and</em> parents simultaneously —
                  creating multi-generational impact through the simple act of reading together.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* WHAT'S COMING */}
        <section className="relative py-24 md:py-32 bg-mb-white">
          <div className="max-w-[1600px] mx-auto px-6 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <p className="text-sage-dark text-sm tracking-widest uppercase mb-3">
                What&apos;s Next
              </p>
              <h2 className="font-[var(--font-playfair)] text-4xl md:text-5xl font-bold text-mb-charcoal mb-4">
                The Next Chapter
              </h2>
              <p className="text-mb-muted text-lg max-w-2xl mx-auto">
                This isn&apos;t just a book brand. It&apos;s a mindset ecosystem —
                and it&apos;s growing.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {expandItems.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="p-6 rounded-2xl border border-card-border bg-mb-cream
                    hover:border-sage/30 hover:shadow-lg hover:shadow-sage/5 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-sage-soft flex items-center justify-center mb-4">
                    <item.icon className="w-6 h-6 text-sage-dark" />
                  </div>
                  <h3 className="font-semibold text-mb-charcoal mb-2">{item.title}</h3>
                  <p className="text-mb-muted text-sm leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* EMAIL CAPTURE */}
        <section className="relative py-24 md:py-32">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-br from-lavender-soft/40 via-mb-cream to-gold-soft/30" />
          </div>

          <div className="relative z-10 max-w-2xl mx-auto px-6 sm:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="w-14 h-14 rounded-2xl bg-gold-soft flex items-center justify-center mx-auto mb-6">
                <Download className="w-7 h-7 text-gold-dark" />
              </div>
              <h2 className="font-[var(--font-playfair)] text-3xl md:text-4xl font-bold text-mb-charcoal mb-4">
                Join the Next Chapter
              </h2>
              <p className="text-mb-muted text-lg mb-8">
                Get a free mindset printable for kids and be the first to know about new books,
                tools, and SparkQueries.
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  setEmail('')
                }}
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  required
                  className="flex-1 px-5 py-3.5 rounded-full border border-card-border bg-mb-white text-mb-charcoal text-sm
                    placeholder:text-mb-muted/60 focus:outline-none focus:border-lavender/50 transition-colors"
                />
                <button
                  type="submit"
                  className="px-6 py-3.5 bg-lavender text-white font-medium text-sm rounded-full
                    hover:bg-lavender-dark transition-all duration-300 hover:shadow-lg hover:shadow-lavender/20
                    active:scale-95 cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Subscribe
                </button>
              </form>

              <p className="text-mb-muted text-xs mt-4">
                No spam, ever. Just stories, tools, and a little magic.
              </p>
            </motion.div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-card-border py-10 bg-mb-white">
        <div className="max-w-[1600px] mx-auto px-6 sm:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <Image
                src="/images/logo.png"
                alt="Misty Barron"
                width={28}
                height={28}
                className="w-6 h-6 object-contain opacity-70"
              />
              <span className="font-[var(--font-playfair)] text-mb-charcoal-light text-sm italic">
                Misty Barron
              </span>
            </div>

            <div className="flex items-center gap-6">
              <a
                href="https://www.amazon.com/stores/Misty-Barron/author/B07ZJKZKWY"
                target="_blank"
                rel="noopener noreferrer"
                className="text-mb-muted hover:text-mb-charcoal transition-colors text-sm inline-flex items-center gap-1.5"
              >
                <BookOpen className="w-4 h-4" />
                Amazon
              </a>
              <a
                href="mailto:hello@mistybarron.com"
                className="text-mb-muted hover:text-mb-charcoal transition-colors text-sm inline-flex items-center gap-1.5"
              >
                <Mail className="w-4 h-4" />
                Contact
              </a>
            </div>

            <p className="text-mb-muted text-sm">
              &copy; 2026 The Publisher Barron LLC
            </p>
          </div>
        </div>
      </footer>
    </>
  )
}
