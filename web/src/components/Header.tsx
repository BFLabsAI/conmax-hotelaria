import React, { useState, useEffect } from 'react';
import { Button } from './Button';
import './Header.css';

export const Header: React.FC = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`header ${scrolled ? 'header-scrolled' : ''}`}>
            <div className="container header-container">
                <div className="logo">
                    {/* Logo container */}
                    <img
                        src="/logo-conmax-branco.png"
                        alt="Conmax Soluções Corporativas"
                        className="logo-img"
                    />
                </div>

                <nav className="nav-desktop">
                    <a href="#sobre" className="nav-link">Sobre</a>
                    <a href="#solucoes" className="nav-link">Soluções</a>
                    <a href="#depoimentos" className="nav-link">Depoimentos</a>
                    <Button variant="secondary" className="nav-btn">
                        Fale Conosco
                    </Button>
                </nav>

                {/* Mobile Menu Toggle could go here */}
            </div>
        </header>
    );
};
