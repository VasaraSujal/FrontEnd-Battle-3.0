import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative bg-[var(--color-oceanic)] pt-32 pb-12 overflow-hidden border-t border-[var(--color-nocturnal)]">
      {/* Background Grid & Glows */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:32px_32px]"></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-[var(--color-nocturnal)] opacity-20 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-24">
          
          {/* Brand Column (Spans 4 cols on Desktop) */}
          <div className="lg:col-span-4 reveal">
            <Link href="/" className="inline-flex items-center gap-3 mb-6 group">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--color-saffron)] to-[var(--color-forsythia)] p-0.5 shadow-lg shadow-[var(--color-saffron)]/20 group-hover:shadow-[var(--color-saffron)]/40 transition-all duration-[300ms] ease-out cursor-pointer">
                <div className="w-full h-full bg-[var(--color-oceanic)] rounded-[10px] flex items-center justify-center">
                  <Image 
                    src="/assets/cube-16-solid.svg" 
                    alt="Armory Logo" 
                    width={24} 
                    height={24} 
                    className="invert brightness-0 group-hover:scale-110 transition-transform duration-[300ms] ease-out cursor-pointer" 
                  />
                </div>
              </div>
              <span className="font-mono font-extrabold text-2xl text-white tracking-tight">ARMORY</span>
            </Link>
            <p className="text-[var(--color-mystic)]/70 text-base leading-relaxed mb-8 max-w-sm">
              The next-generation data automation platform. Build, scale, and secure enterprise pipelines without the operational overhead.
            </p>
            
            {/* Status indicator */}
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 backdrop-blur-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
              </span>
              <span className="text-xs font-mono text-white/80">All Systems Operational</span>
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            <div className="reveal reveal-delay-1">
              <h4 className="font-mono font-bold text-white mb-6 uppercase tracking-wider text-sm">Product</h4>
              <ul className="space-y-4 text-sm text-[var(--color-mystic)]/60 font-medium">
                <li><Link href="#" className="hover:text-[var(--color-forsythia)] transition-colors duration-[200ms] inline-flex items-center gap-2 group cursor-pointer"><span className="w-0 h-px bg-[var(--color-forsythia)] group-hover:w-2 transition-all duration-[200ms] cursor-pointer"></span>Features</Link></li>
                <li><Link href="#" className="hover:text-[var(--color-forsythia)] transition-colors duration-[200ms] inline-flex items-center gap-2 group cursor-pointer"><span className="w-0 h-px bg-[var(--color-forsythia)] group-hover:w-2 transition-all duration-[200ms] cursor-pointer"></span>Integrations</Link></li>
                <li><Link href="#" className="hover:text-[var(--color-forsythia)] transition-colors duration-[200ms] inline-flex items-center gap-2 group cursor-pointer"><span className="w-0 h-px bg-[var(--color-forsythia)] group-hover:w-2 transition-all duration-[200ms] cursor-pointer"></span>Pricing</Link></li>
                <li><Link href="#" className="hover:text-[var(--color-forsythia)] transition-colors duration-[200ms] inline-flex items-center gap-2 group cursor-pointer"><span className="w-0 h-px bg-[var(--color-forsythia)] group-hover:w-2 transition-all duration-[200ms] cursor-pointer"></span>Changelog</Link></li>
              </ul>
            </div>
            
            <div className="reveal reveal-delay-2">
              <h4 className="font-mono font-bold text-white mb-6 uppercase tracking-wider text-sm">Resources</h4>
              <ul className="space-y-4 text-sm text-[var(--color-mystic)]/60 font-medium">
                <li><Link href="#" className="hover:text-[var(--color-forsythia)] transition-colors duration-[200ms] inline-flex items-center gap-2 group cursor-pointer"><span className="w-0 h-px bg-[var(--color-forsythia)] group-hover:w-2 transition-all duration-[200ms] cursor-pointer"></span>Documentation</Link></li>
                <li><Link href="#" className="hover:text-[var(--color-forsythia)] transition-colors duration-[200ms] inline-flex items-center gap-2 group cursor-pointer"><span className="w-0 h-px bg-[var(--color-forsythia)] group-hover:w-2 transition-all duration-[200ms] cursor-pointer"></span>API Reference</Link></li>
                <li><Link href="#" className="hover:text-[var(--color-forsythia)] transition-colors duration-[200ms] inline-flex items-center gap-2 group cursor-pointer"><span className="w-0 h-px bg-[var(--color-forsythia)] group-hover:w-2 transition-all duration-[200ms] cursor-pointer"></span>Blog</Link></li>
                <li><Link href="#" className="hover:text-[var(--color-forsythia)] transition-colors duration-[200ms] inline-flex items-center gap-2 group cursor-pointer"><span className="w-0 h-px bg-[var(--color-forsythia)] group-hover:w-2 transition-all duration-[200ms] cursor-pointer"></span>Community</Link></li>
              </ul>
            </div>

            <div className="reveal reveal-delay-3">
              <h4 className="font-mono font-bold text-white mb-6 uppercase tracking-wider text-sm">Company</h4>
              <ul className="space-y-4 text-sm text-[var(--color-mystic)]/60 font-medium">
                <li><Link href="#" className="hover:text-[var(--color-forsythia)] transition-colors duration-[200ms] inline-flex items-center gap-2 group cursor-pointer"><span className="w-0 h-px bg-[var(--color-forsythia)] group-hover:w-2 transition-all duration-[200ms] cursor-pointer"></span>About Us</Link></li>
                <li><Link href="#" className="hover:text-[var(--color-forsythia)] transition-colors duration-[200ms] inline-flex items-center gap-2 group cursor-pointer"><span className="w-0 h-px bg-[var(--color-forsythia)] group-hover:w-2 transition-all duration-[200ms] cursor-pointer"></span>Careers <span className="bg-white/10 text-[10px] px-2 py-0.5 rounded-full ml-1 text-white">We're Hiring</span></Link></li>
                <li><Link href="#" className="hover:text-[var(--color-forsythia)] transition-colors duration-[200ms] inline-flex items-center gap-2 group cursor-pointer"><span className="w-0 h-px bg-[var(--color-forsythia)] group-hover:w-2 transition-all duration-[200ms] cursor-pointer"></span>Customers</Link></li>
                <li><Link href="#" className="hover:text-[var(--color-forsythia)] transition-colors duration-[200ms] inline-flex items-center gap-2 group cursor-pointer"><span className="w-0 h-px bg-[var(--color-forsythia)] group-hover:w-2 transition-all duration-[200ms] cursor-pointer"></span>Contact</Link></li>
              </ul>
            </div>

            <div className="reveal reveal-delay-4">
              <h4 className="font-mono font-bold text-white mb-6 uppercase tracking-wider text-sm">Legal</h4>
              <ul className="space-y-4 text-sm text-[var(--color-mystic)]/60 font-medium">
                <li><Link href="#" className="hover:text-[var(--color-forsythia)] transition-colors duration-[200ms] inline-flex items-center gap-2 group cursor-pointer"><span className="w-0 h-px bg-[var(--color-forsythia)] group-hover:w-2 transition-all duration-[200ms] cursor-pointer"></span>Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-[var(--color-forsythia)] transition-colors duration-[200ms] inline-flex items-center gap-2 group cursor-pointer"><span className="w-0 h-px bg-[var(--color-forsythia)] group-hover:w-2 transition-all duration-[200ms] cursor-pointer"></span>Terms of Service</Link></li>
                <li><Link href="#" className="hover:text-[var(--color-forsythia)] transition-colors duration-[200ms] inline-flex items-center gap-2 group cursor-pointer"><span className="w-0 h-px bg-[var(--color-forsythia)] group-hover:w-2 transition-all duration-[200ms] cursor-pointer"></span>Cookie Policy</Link></li>
                <li><Link href="#" className="hover:text-[var(--color-forsythia)] transition-colors duration-[200ms] inline-flex items-center gap-2 group cursor-pointer"><span className="w-0 h-px bg-[var(--color-forsythia)] group-hover:w-2 transition-all duration-[200ms] cursor-pointer"></span>Security</Link></li>
              </ul>
            </div>
          </div>
        </div>
        
        {/* Newsletter & Social row */}
        <div className="reveal glass-dark border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-8 mb-16 shadow-xl relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-saffron)]/10 via-transparent to-transparent"></div>
          <div className="relative z-10 max-w-md w-full md:w-auto">
            <h4 className="font-bold text-white mb-2 font-mono">Subscribe to our newsletter</h4>
            <p className="text-sm text-[var(--color-mystic)]/60">Get the latest news on engineering and automation.</p>
          </div>
          <div className="relative z-10 flex w-full md:w-auto max-w-md">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="bg-black/20 border border-white/10 text-white rounded-l-xl px-4 py-3 w-full focus:outline-none focus:border-[var(--color-forsythia)]/50 transition-colors placeholder:text-white/30"
            />
            <button className="bg-gradient-to-r from-[var(--color-saffron)] to-[var(--color-forsythia)] text-[var(--color-oceanic)] font-bold px-6 py-3 rounded-r-xl hover:opacity-90 transition-opacity whitespace-nowrap cursor-pointer">
              Subscribe
            </button>
          </div>
        </div>

        {/* Big Background Text */}
        <div className="relative flex justify-center items-center h-24 sm:h-32 md:h-48 overflow-hidden select-none mb-8">
          <h1 className="text-[12vw] font-black font-mono leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white/10 to-transparent">
            ARMORY
          </h1>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[var(--color-mystic)]/40 font-mono">
          <div>&copy; 2026 Armory Engine. All rights reserved.</div>
          <div className="flex gap-4">
            <span className="hover:text-white cursor-pointer transition-colors cursor-pointer">Twitter</span>
            <span className="hover:text-white cursor-pointer transition-colors cursor-pointer">LinkedIn</span>
            <span className="hover:text-white cursor-pointer transition-colors cursor-pointer">GitHub</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
