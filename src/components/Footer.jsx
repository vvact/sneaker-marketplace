export default function Footer() {
  return (
    <footer className="bg-neutral-dark text-neutral-light py-8 mt-12">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Brand Info */}
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold text-brand">SneakX</h2>
          <p className="text-sm text-neutral-medium mt-1">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 text-sm text-neutral-light text-center md:text-left">
          <a href="/about" className="hover:text-brand transition">About</a>
          <a href="/contact" className="hover:text-brand transition">Contact</a>
          <a href="/privacy" className="hover:text-brand transition">Privacy</a>
          <a href="/terms" className="hover:text-brand transition">Terms</a>
        </div>
      </div>

      {/* Optional: small bottom text for mobile */}
      <div className="mt-6 text-center text-xs text-neutral-medium md:hidden">
        Made with ❤️ for Sneaker lovers
      </div>
    </footer>
  );
}

