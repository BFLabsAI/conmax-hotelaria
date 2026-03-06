import React, { useState } from 'react';
import { Button } from './Button';
import './ContactSection.css';

export const ContactSection: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        hotel: '',
        revenue: 'Até R$ 5M'
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        alert('Obrigado! Em breve entraremos em contato.');
    };

    return (
        <section className="contact-section" id="contato">
            <div className="container">
                <div className="center-text" style={{ marginBottom: '40px' }}>
                    <h2 className="section-title" style={{ color: 'white' }}>
                        Descubra o potencial de lucro <span className="text-italic text-gold">oculto</span> na sua operação
                    </h2>
                    <p style={{ opacity: 0.7, marginTop: '10px', color: 'white' }}>
                        Preencha para agendar seu Raio-X Fiscal Hoteleiro gratuito.
                    </p>
                </div>

                <form className="form-premium" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Nome Completo</label>
                        <input
                            type="text"
                            name="name"
                            placeholder="Seu Nome"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>E-mail Corporativo</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="seu@email.com"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Telefone WhatsApp</label>
                        <input
                            type="tel"
                            name="phone"
                            placeholder="(00) 00000-0000"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Nome do Hotel/Pousada</label>
                        <input
                            type="text"
                            name="hotel"
                            placeholder="Nome do estabelecimento"
                            value={formData.hotel}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group full-width">
                        <label>Faturamento Anual Aproximado</label>
                        <select name="revenue" value={formData.revenue} onChange={handleChange}>
                            <option>Até R$ 5M</option>
                            <option>R$ 5M - R$ 20M</option>
                            <option>Acima de R$ 20M</option>
                        </select>
                    </div>
                    <div className="form-submit">
                        <Button variant="primary" fullWidth type="submit">
                            Solicitar Raio-X Fiscal Gratuito
                        </Button>
                    </div>
                </form>
            </div>
        </section>
    );
};
