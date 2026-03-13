/**
 * Footer Component
 * Simple footer with branding and links
 */


import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Logo and tagline */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center">
              <span className="text-lg font-bold text-white leading-none">Z</span>
            </div>
            <span className="text-xl font-extrabold tracking-tight text-primary-foreground">Zasker</span>
          </div>

          {/* Links */}
          <div className="flex gap-6 text-sm text-primary-foreground/70">
            <Link to="/" className="hover:text-primary-foreground transition-colors">
              Home
            </Link>
            <Link to="/signup" className="hover:text-primary-foreground transition-colors">
              Get Started
            </Link>
            <a href="#how-it-works" className="hover:text-primary-foreground transition-colors">
              How It Works
            </a>
          </div>

          {/* Copyright */}
          <p className="text-sm text-primary-foreground/50">
            © {new Date().getFullYear()} Zasker. College Project Demo.
          </p>
        </div>
      </div>
    </footer>
  );
}
