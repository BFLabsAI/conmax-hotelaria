import React from 'react';
import { Button } from './Button';
import './AmplificationSection.css';

export const AmplificationSection: React.FC = () => {
    return (
        <section className="amplification-section" id="sobre">
            <div className="container amplification-layout">
                <div className="amplification-image"></div>
                <div className="amplification-content">
                    <h3 className="amplification-pretitle">NOSSA METODOLOGIA</h3>
                    <h2 className="amplification-title">
                        De Contador Genérico a <span className="text-italic">Parceiro Estratégico.</span>
                    </h2>
                    <p className="amplification-description">
                        Por 39 anos, vimos o que acontece quando a contabilidade falha no setor hoteleiro.
                        Vimos donos de hotéis perdendo margem por uma simples escolha de regime tributário.
                    </p>
                    <p className="amplification-description">
                        Foi por isso que deixamos de ser uma contabilidade tradicional. Hoje somos especialistas
                        em transformar seu custo fiscal em vantagem competitiva.
                    </p>
                    <Button variant="secondary" className="amplification-btn" onClick={() => document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })}>
                        Saiba Mais sobre a Inteligência Fiscal
                    </Button>
                </div>
            </div>
        </section>
    );
};
