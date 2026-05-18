import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Train, Menu, X, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../utils/cn";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { getCartCount } = useCart();
  const location = useLocation();
  const cartCount = getCartCount();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Restaurants", path: "/restaurants" },
    { name: "Orders", path: "/orders" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        scrolled ? "glass-dark py-4" : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="p-2 bg-gradient-primary rounded-xl shadow-lg group-hover:shadow-railway-red/50 transition-shadow">
            <Train className="text-white" size={24} />
          </div>
          <span className="text-2xl font-poppins font-bold text-white tracking-tight">
            Railway <span className="text-railway-red">Foods</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={cn(
                "text-sm font-medium transition-colors duration-200",
                location.pathname === link.path ? "text-gold-accent font-bold" : "text-slate-300 hover:text-gold-accent"
              )}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-4">
          <Link to="/cart" className="text-slate-300 hover:text-white transition-colors relative">
            <ShoppingBag size={24} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-railway-red text-xs font-bold w-4 h-4 rounded-full flex items-center justify-center text-white">
                {cartCount}
              </span>
            )}
          </Link>
          <Link
            to="/login"
            className="px-5 py-2 text-sm font-semibold text-white border border-white/20 rounded-full hover:bg-white/10 transition-colors"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="px-5 py-2 text-sm font-semibold text-white bg-gradient-primary rounded-full shadow-lg hover:shadow-railway-red/30 transition-all hover:-translate-y-0.5"
          >
            Sign Up
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden absolute top-full left-0 w-full glass-dark border-t border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-lg font-medium text-slate-300 hover:text-gold-accent"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/cart"
                className="text-lg font-medium text-railway-red hover:text-gold-accent flex items-center gap-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                <ShoppingBag size={20} /> Cart ({cartCount})
              </Link>
              <div className="h-px bg-white/10 my-2" />
              <div className="flex flex-col gap-3">
                <Link
                  to="/login"
                  className="text-center py-3 text-white border border-white/20 rounded-xl"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="text-center py-3 text-white bg-gradient-primary rounded-xl"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Sign Up
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
