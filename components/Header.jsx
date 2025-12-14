"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { AnimatePresence, motion } from "framer-motion"
import { Menu, Search, X } from "lucide-react"
import Loading from "./Loading"

export default function Header() {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [suggestions, setSuggestions] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Movies", href: "/movies" },
    { name: "TV Series", href: "/tv-series" },
  ]

  // ✅ Detect route change (loading)
  useEffect(() => {
    setIsLoading(true)
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000) // وقت قصير يبين فيه الانيميشن

    return () => clearTimeout(timer)
  }, [pathname])

  // ✅ Search Suggestions
  useEffect(() => {
    const fetchSuggestions = async () => {
      if (!searchTerm.trim()) {
        setSuggestions([])
        return
      }
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/search/multi?api_key=0e7a62d2b3be92bea7a8725400aed843&query=${searchTerm}`,
        )
        const data = await res.json()
        setSuggestions(data.results?.slice(0, 6) || [])
      } catch (error) {
        console.error("Error fetching search results:", error)
      }
    }

    const debounce = setTimeout(() => {
      fetchSuggestions()
    }, 400)

    return () => clearTimeout(debounce)
  }, [searchTerm])

  return (
    <>
      {/* ✅ Loading Overlay */}
      {isLoading && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-[9999]">
          <Loading />
        </div>
      )}

      <motion.header
        className="fixed top-0 left-0 w-full z-50  
        bg-gradient-to-b from-black/90 via-black/70 to-transparent
        backdrop-blur-md border-b border-white/10"
        initial={{ y: -60 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="flex items-center justify-between px-6 md:px-12 py-3">
          {/* Logo */}
          <Link href="/" className="flex flex-col">
            <span className="text-2xl font-extrabold bg-gradient-to-r from-yellow-400 to-red-500 bg-clip-text text-transparent">
              Rise Of Coding
            </span>
            <span className="text-xs text-gray-300">Movies & TV Series</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`relative text-sm font-medium transition-colors ${
                  pathname === link.href ? "text-yellow-400" : "text-gray-300 hover:text-white"
                }`}
              >
                {link.name}
                {pathname === link.href && (
                  <motion.span
                    layoutId="underline"
                    className="absolute -bottom-1 left-0 w-full h-[2px] bg-yellow-400"
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Search + Mobile Menu */}
          <div className="flex items-center gap-4 relative">
            {/* Search Bar */}
            <div className="hidden md:flex relative">
              <input
                type="text"
                placeholder="Search..."
                className="px-4 py-2 pl-10 rounded-lg bg-white/10 text-sm text-white 
                focus:outline-none focus:ring-2 focus:ring-yellow-400 w-64"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />

              {/* Suggestions Dropdown */}
              <AnimatePresence>
                {searchTerm && suggestions.length > 0 && (
                  <motion.ul
                    className="absolute top-full left-0 w-72 bg-black/95 text-white rounded-lg mt-2 shadow-lg z-50 overflow-hidden"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    {suggestions.map((item) => (
                      <Link
                        key={item.id}
                        href={`/details?id=${item.id}&media_type=${item.media_type}`}
                        onClick={() => setSearchTerm("")}
                      >
                        <li className="flex items-center gap-3 px-4 py-2 hover:bg-yellow-400 hover:text-black transition text-sm cursor-pointer">
                          <Image
                            src={
                              item.poster_path
                                ? `https://image.tmdb.org/t/p/w92${item.poster_path}`
                                : "/defult-poster.png"
                            }
                            alt={item.title || item.name}
                            width={40}
                            height={60}
                            className="rounded-md object-cover"
                          />
                          <span>{item.title || item.name}</span>
                        </li>
                      </Link>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              className="md:hidden text-gray-200"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              whileTap={{ scale: 0.9 }}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.button>
          </div>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              className="md:hidden fixed top-[72px] left-0 w-full bg-black/95 backdrop-blur-md border-b border-white/10 z-40"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <nav className="flex flex-col px-6 py-4 space-y-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`text-lg font-medium transition-colors ${
                      pathname === link.href ? "text-yellow-400" : "text-gray-300 hover:text-white"
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                ))}

                {/* Mobile Search */}
                <div className="relative mt-4">
                  <input
                    type="text"
                    placeholder="Search..."
                    className="w-full px-4 py-2 pl-10 rounded-lg bg-white/10 text-sm text-white 
                    focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />

                  {/* Mobile Suggestions */}
                  <AnimatePresence>
                    {searchTerm && suggestions.length > 0 && (
                      <motion.ul
                        className="absolute top-full left-0 w-full bg-black/95 text-white rounded-lg mt-2 shadow-lg z-50 overflow-hidden"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                      >
                        {suggestions.map((item) => (
                          <Link
                            key={item.id}
                            href={`/details?id=${item.id}&media_type=${item.media_type}`}
                            onClick={() => {
                              setSearchTerm("")
                              setIsMenuOpen(false)
                            }}
                          >
                            <li className="flex items-center gap-3 px-4 py-2 hover:bg-yellow-400 hover:text-black transition text-sm cursor-pointer">
                              <Image
                                src={
                                  item.poster_path
                                    ? `https://image.tmdb.org/t/p/w92${item.poster_path}`
                                    : "/defult-poster.png"
                                }
                                alt={item.title || item.name}
                                width={40}
                                height={60}
                                className="rounded-md object-cover"
                              />
                              <span>{item.title || item.name}</span>
                            </li>
                          </Link>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  )
}
