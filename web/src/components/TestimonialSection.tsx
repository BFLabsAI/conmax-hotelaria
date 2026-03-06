import React from 'react';
import './TestimonialSection.css';

export const TestimonialSection: React.FC = () => {
    return (
        <section className="testimonial-section section-padding" id="depoimentos">
            <div className="container">
                <div className="testimonial-editorial">
                    <img
                        src="/professional_hotel_manager_portrait_v2.png"
                        alt="Hotel Manager"
                        className="testimonial-image"
                    />
                    <div className="testim-content">
                        <blockquote className="testimonial-quote">
                            "A equipe da Conmax identificou <span className="text-gold">R$ 120.000,00</span> em impostos pagos indevidamente.
                            Hoje nossa carga tributária é 8% menor. Foi um lucro que saiu direto do custo,
                            <span className="text-italic"> sem esforço de venda.</span>"
                        </blockquote>
                        <p className="testimonial-author">RICARDO MENDES</p>
                        <p className="testimonial-role">Diretor Financeiro, Rede de Pousadas</p>
                    </div>
                </div>
            </div>
        </section>
    );
};
