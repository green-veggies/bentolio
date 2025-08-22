export default function Social() {
  const socialLinks = [
    { name: "Instagram", href: "#" },
    { name: "Twitter", href: "#" },
    { name: "LinkedIn", href: "#" }
  ];

  return (
    <section className="w-full max-w-[448px] h-[101px] bg-julia-pink rounded-[20px] flex items-center justify-center px-[57px]">
      <div className="flex justify-between items-center w-full max-w-[334px]">
        {socialLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="font-gilroy text-[15px] font-light text-julia-black uppercase tracking-wide hover:opacity-70 transition-opacity"
          >
            {link.name}
          </a>
        ))}
      </div>
    </section>
  );
}
