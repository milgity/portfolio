import { useState } from "react";
import { Menu, X } from "lucide-react";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const links = [
        "Home",
        "About",
        "Skills",
        "Projects",
        "Contact",
    ];

    return (
        <nav className="fixed top-0 w-full z-50 bg-slate-900/80 backdrop-blur-lg border-b border-slate-700">
            <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">

                <h1 className="text-2xl font-bold text-cyan-400">
                    Million.dev
                </h1>

                {/* Desktop Menu */}
                <ul className="hidden md:flex gap-8 text-white">
                    {links.map((link) => (
                        <li key={link}>
                            <a
                                href={`#${link.toLowerCase()}`}
                                className="hover:text-cyan-400 transition"
                            >
                                {link}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Mobile Button */}
                <button
                    className="md:hidden text-white"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    {menuOpen ? <X size={30} /> : <Menu size={30} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="md:hidden bg-slate-900 px-6 py-4">
                    {links.map((link) => (
                        <a
                            key={link}
                            href={`#${link.toLowerCase()}`}
                            className="block py-3 text-white hover:text-cyan-400"
                            onClick={() => setMenuOpen(false)}
                        >
                            {link}
                        </a>
                    ))}
                </div>
            )}
        </nav>
    );
}

export default Navbar;