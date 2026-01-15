import { useState } from 'react';

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="fixed top-0 w-full z-[1000] bg-bg-main/85 backdrop-blur-[12px] border-b border-accent/10">
            <div className="max-w-[1200px] mx-auto px-5">
                <nav className="flex justify-between items-center py-[18px]">
                    <div className="text-[1.8rem] font-bold bg-gradient-to-r from-accent to-[#4cf3ff] bg-clip-text text-transparent">
                        JAO
                    </div>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex gap-[30px]">
                        <a href="#home" className="text-text-muted hover:text-accent transition duration-300 font-medium no-underline">Home</a>
                        <a href="#projects" className="text-text-muted hover:text-accent transition duration-300 font-medium no-underline">Projects</a>
                        <a href="#skills" className="text-text-muted hover:text-accent transition duration-300 font-medium no-underline">Skills</a>
                        <a href="#contact" className="text-text-muted hover:text-accent transition duration-300 font-medium no-underline">Contact</a>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className="md:hidden text-text-muted text-2xl cursor-pointer"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle menu"
                    >
                        <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'}`}></i>
                    </button>
                </nav>

                {/* Mobile Nav */}
                {isOpen && (
                    <div className="md:hidden flex flex-col items-center gap-4 pb-4 animate-fadeIn">
                        <a href="#home" className="text-text-muted hover:text-accent font-medium text-lg" onClick={() => setIsOpen(false)}>Home</a>
                        <a href="#projects" className="text-text-muted hover:text-accent font-medium text-lg" onClick={() => setIsOpen(false)}>Projects</a>
                        <a href="#skills" className="text-text-muted hover:text-accent font-medium text-lg" onClick={() => setIsOpen(false)}>Skills</a>
                        <a href="#contact" className="text-text-muted hover:text-accent font-medium text-lg" onClick={() => setIsOpen(false)}>Contact</a>
                    </div>
                )}
            </div>
        </header>
    );
}
