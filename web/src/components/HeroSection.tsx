import React from 'react';
import { Button } from './Button';
import './HeroSection.css';

export const HeroSection: React.FC = () => {
    return (
        <section className="hero-section">
            <div className="hero-bg-image" style={{ backgroundImage: 'url(/hero-luxury.png)' }}></div>
            <div className="hero-overlay"></div>

            <div className="container hero-content">
                <div className="hero-text-wrapper">
                    <h1 className="hero-title">
                        <span className="hero-pretitle">Gestão Tributária Hoteleira</span>
                        Sua contabilidade entende de <span className="highlight-gold">sazonalidade</span>?
                    </h1>
                    <p className="hero-subtitle">
                        A maioria dos hotéis paga impostos como um varejo comum.
                        Descubra a <span className="text-white">Inteligência Fiscal</span> que
                        aumenta sua margem de lucro e blinda seu patrimônio.
                    </p>
                    <div className="hero-cta-wrapper">
                        <Button variant="primary" className="hero-cta" onClick={() => document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })}>
                            Solicitar Raio-X Fiscal Gratuito
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
};
