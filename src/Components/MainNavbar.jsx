import { useState, useEffect, useMemo } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("Home");
    const [isDarkMode, setIsDarkMode] = useState(true);
    
    const navItems = useMemo(() => [
        { href: "#Home", label: "Home" },
        { href: "#About", label: "About us" },
        { href: "#Team", label: "Our Team" },
        { href: "#Events", label: "Our Events" },
    ], []);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
            
            const sectionPositions = navItems
            .filter(item => item.href.startsWith('#')) // Only hash links
            .map(item => {
                const section = document.querySelector(item.href);
                if (section) {
                return {
                    id: item.href.slice(1),
                    top: section.offsetTop,
                    bottom: section.offsetTop + section.offsetHeight
                };
                }
                return null;
            }).filter(Boolean);

            // Find which section is currently in view
            const scrollPosition = window.scrollY + 100; // Adding offset for better detection
            const currentSection = sectionPositions.find(section => 
                scrollPosition >= section.top && scrollPosition < section.bottom
            );

            if (currentSection) {
                setActiveSection(currentSection.id);
            }
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll(); // Call once to set initial state
        return () => window.removeEventListener("scroll", handleScroll);
    }, [navItems]);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isOpen]);

    // Apply theme to document
    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDarkMode]);

    const scrollToSection = (e, href, isAuth = false) => {
        e.preventDefault();
        if (isAuth) {
            window.location.href = '/auth';
            setIsOpen(false);
            return;
        }
        // Handle home navigation specially
        if (href === "#Home") {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        } else {
            const section = document.querySelector(href);
            if (section) {
                window.scrollTo({
                    top: section.offsetTop - 80,
                    behavior: "smooth"
                });
            }
        }
        setIsOpen(false);
    };

    const toggleTheme = () => {
        setIsDarkMode(!isDarkMode);
    };

    return (
        <nav className={`fixed w-full top-0 z-50 transition-all duration-500 ${
            isOpen
                ? isDarkMode ? "bg-[#030014] opacity-100" : "bg-white opacity-100"
                : scrolled
                ? isDarkMode ? "bg-[#030014]/50 backdrop-blur-xl" : "bg-white/50 backdrop-blur-xl"
                : "bg-transparent"
        }`}>
            <div className="mx-auto px-4 sm:px-6 lg:px-[10%]">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <div className="flex-shrink-0">
                        <a
                            href="#Home"
                            onClick={(e) => scrollToSection(e, "#Home")}
                            className="flex items-center"
                        >
                            <img 
                                src={isDarkMode ? "src/assets/media/cs.png" : "src/assets/media/cs dark.png"} 
                                alt="cs logo"
                                className="h-10 w-auto"
                                loading="lazy"
                            />
                        </a>
                    </div>

                    {/* Centered Desktop Navigation */}
                    <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2">
                        <div className="flex items-center space-x-8">
                            {navItems.map((item) => (
                                <a
                                    key={item.label}
                                    href={item.href}
                                    onClick={(e) => scrollToSection(e, item.href, item.isAuth)}
                                    className="group relative px-1 py-2 text-sm font-medium"
                                >
                                    <span
                                        className={`relative z-10 transition-colors duration-300 ${
                                            activeSection === item.href.slice(1)
                                                ? "bg-gradient-to-r from-blue-600 to-yellow-500 bg-clip-text text-transparent font-semibold"
                                                : isDarkMode 
                                                    ? "text-[#e2d3fd] group-hover:text-white" 
                                                    : "text-gray-700 group-hover:text-black"
                                        }`}
                                    >
                                        {item.label}
                                    </span>
                                    <span
                                        className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-600 to-yellow-500 transform origin-left transition-transform duration-300 ${
                                            activeSection === item.href.slice(1)
                                                ? "scale-x-100"
                                                : "scale-x-0 group-hover:scale-x-100"
                                        }`}
                                    />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Right side - Theme Toggle and Mobile Menu */}
                    <div className="flex items-center space-x-4">
                        {/* Theme Toggle Button */}
                        <button
                            onClick={toggleTheme}
                            className={`p-2 rounded-lg transition-all duration-300 hover:scale-110 ${
                                isDarkMode 
                                    ? "text-[#e2d3fd] hover:text-white hover:bg-white/10" 
                                    : "text-gray-700 hover:text-black hover:bg-black/10"
                            }`}
                            aria-label="Toggle theme"
                        >
                            {isDarkMode ? (
                                <Sun className="w-5 h-5" />
                            ) : (
                                <Moon className="w-5 h-5" />
                            )}
                        </button>

                        {/* Mobile Menu Button */}
                        <div className="md:hidden">
                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                className={`relative p-2 transition-transform duration-300 ease-in-out transform ${
                                    isOpen ? "rotate-90 scale-125" : "rotate-0 scale-100"
                                } ${
                                    isDarkMode 
                                        ? "text-[#e2d3fd] hover:text-white" 
                                        : "text-gray-700 hover:text-black"
                                }`}
                            >
                                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <div
                className={`md:hidden fixed inset-0 bg-[#030014] transition-all duration-300 ease-in-out ${
                    isOpen
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-[-100%] pointer-events-none"
                }`}
                style={{ top: "64px", height: "calc(100vh - 64px)" }}
            >
                <div className="flex flex-col h-full">
                    <div className="px-4 py-6 space-y-4 flex-1">
                        {navItems.map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                onClick={(e) => scrollToSection(e, item.href, item.isAuth)}
                                className={`block px-4 py-3 text-lg font-medium ${
                                    activeSection === item.href.slice(1)
                                        ? "bg-gradient-to-r from-blue-600 to-yellow-500 bg-clip-text text-transparent font-semibold"
                                        : "text-[#e2d3fd] hover:text-white"
                                }`}
                            >
                                {item.label}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;