export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] text-[#FAFAFA] py-16 px-6 md:px-12 border-t border-white/5 relative z-10">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-left">
          <h3 className="text-2xl font-heading font-semibold uppercase tracking-widest mb-2">
            ARCH<span className="text-[#C5A059]">.</span>
          </h3>
          <p className="text-sm text-white/50 max-w-sm">
            Crafting premium architectural experiences for high-end residential and commercial spaces across North America.
          </p>
        </div>
        
        <div className="flex flex-col md:flex-row gap-4 md:gap-12 text-sm uppercase tracking-widest text-white/70 text-center">
          <a href="#" className="hover:text-[#C5A059] transition-colors">Instagram</a>
          <a href="#" className="hover:text-[#C5A059] transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-[#C5A059] transition-colors">Twitter</a>
        </div>
      </div>
      
      <div className="container mx-auto mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-white/40">
        <p>&copy; {new Date().getFullYear()} ARCH. All Rights Reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-[#FAFAFA]">Privacy Policy</a>
          <a href="#" className="hover:text-[#FAFAFA]">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
