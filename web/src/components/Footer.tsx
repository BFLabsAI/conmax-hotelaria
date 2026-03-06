import React from 'react';
import './Footer.css';

export const Footer: React.FC = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <img src="/logo-conmax-branco.png" alt="Conmax" className="logo-img" />
                        <p>
                            Contabilidade estratégica especializada no setor hoteleiro brasileiro.
                        </p>
                    </div>

                    <div className="link-group">
                        <h4>SOLUÇÕES</h4>
                        <ul>
                            <li>Raio-X Fiscal</li>
                            <li>Planejamento Tributário</li>
                            <li>Inteligência de Dados</li>
                        </ul>
                    </div>

                    <div className="link-group">
                        <h4>EMPRESA</h4>
                        <ul>
                            <li>Sobre Nós</li>
                            <li>Equipe</li>
                            <li>Contato</li>
                        </ul>
                    </div>

                    <div className="link-group">
                        <h4>SOCIAL</h4>
                        <ul>
                            <li>LinkedIn</li>
                            <li>Instagram</li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Conmax Soluções Corporativas. Todos os direitos reservados.</p>
                </div>
            </div>
        </footer>
    );
};
