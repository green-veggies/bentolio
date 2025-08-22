export default function Header() {
  return (
    <header className="w-full bg-julia-pink rounded-[20px] h-[101px] flex items-center justify-center px-6 mb-6">
      <nav className="flex justify-between items-center w-full max-w-[1343px]">
        <div className="font-gilroy text-[25px] font-medium text-julia-black uppercase tracking-wide">
          JULIA HUANG
        </div>
        
        <div className="flex items-center space-x-8 md:space-x-12">
          <a 
            href="#projects" 
            className="font-gilroy text-[16px] font-light text-julia-black uppercase tracking-wide hover:opacity-70 transition-opacity"
          >
            PROJECTS
          </a>
          <a 
            href="#about" 
            className="font-gilroy text-[16px] font-light text-julia-black uppercase tracking-wide hover:opacity-70 transition-opacity"
          >
            ABOUT
          </a>
          <a 
            href="#contact" 
            className="font-gilroy text-[16px] font-light text-julia-black uppercase tracking-wide hover:opacity-70 transition-opacity"
          >
            CONTACT
          </a>
        </div>
      </nav>
    </header>
  );
}
