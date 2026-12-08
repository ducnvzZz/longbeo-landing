import { FC, useState, useEffect } from "react";
import clsx from "clsx";
import Link from "next/link";

export type HeaderProps = {
  classes: {
    [key: string]: string
  }
}

export const Header: FC<HeaderProps> = ({
  classes
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={clsx(classes.header, isScrolled && classes.scrolled)}>
      <div className={clsx('container mx-auto px-6', classes.container)}>
        <div className="flex justify-between items-center w-full md:w-auto">
          <Link href="/" prefetch={false} className="flex items-center gap-2">
            <img src="/images/logo.png" alt="Dichvumat logo" className="h-10 md:h-12 w-auto object-contain" />
          </Link>
          
          {/* Mobile Menu Toggle */}
          <button 
            className="block md:hidden text-white p-2" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle Menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              )}
            </svg>
          </button>
        </div>

        {/* Navigation */}
        <nav className={clsx(
          classes.nav,
          isMenuOpen ? 'flex' : 'hidden md:flex',
          'absolute md:relative top-full left-0 w-full md:w-auto bg-black/95 md:bg-transparent flex-col md:flex-row items-center py-8 md:py-0 gap-8 transition-all duration-300'
        )}>
          <ul className="flex flex-col md:flex-row items-center gap-8 md:gap-12 text-white font-medium">
            <li><a href="#" className="hover:text-blue-400 transition-colors">Trang chủ</a></li>
            <li><a href="#" className="hover:text-blue-400 transition-colors">Tính năng</a></li>
            <li><a href="#" className="hover:text-blue-400 transition-colors">Bảng giá</a></li>
            <li><a href="#" className="hover:text-blue-400 transition-colors">Liên hệ</a></li>
          </ul>
          
          <a 
            href="https://app.dichvumat.com/" 
            target="_blank" 
            className="px-8 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-full font-bold shadow-lg shadow-blue-500/25 transition-all hover:scale-105 active:scale-95"
          >
            Đăng nhập
          </a>
        </nav>
      </div>
    </header>
  );
}
