import React from 'react';
import './SolutionSection.css';

export const SolutionSection: React.FC = () => {
    return (
        <section className="section solution-section" id="solucoes">
            <div className="container">
                <div className="solution-layout">
                    <div className="solution-text">
                        <h2 className="section-title">
                            Paramos de <span className="highlight-blue">"apagar incêndios"</span> <br />
                            e começamos a <span className="highlight-blue">"gerar inteligência"</span>.
                        </h2>

                        <p className="solution-description">
                            Vimos donos de hotéis de sucesso trabalhando 14 horas por dia apenas para "empatar" no final do mês.
                            Eles tinham os melhores sistemas de reserva, mas a contabilidade era feita em planilhas genéricas.
                        </p>

                        <p className="solution-description">
                            Foi quando decidimos criar um núcleo de especialização em Hotelaria. Mergulhamos nas dores únicas do setor.
                        </p>

                        <div className="solution-box">
                            <h3 className="box-title">Inteligência Fiscal Real</h3>
                            <p>
                                Nossa solução transforma dados brutos em decisões que aumentam a margem.
                                Mostramos a um cliente, por exemplo, que a forma como ele comprava bebidas
                                estava impactando negativamente seu crédito de PIS/COFINS.
                            </p>
                        </div>

                        <p className="solution-tagline">
                            Não vendemos contabilidade; vendemos inteligência fiscal para o setor hoteleiro.
                        </p>
                    </div>

                    <div className="solution-visual">
                        <div className="visual-card">
                            <div className="visual-icon">📊</div>
                            <span>Análise de Margem</span>
                        </div>
                        <div className="visual-card shift-right">
                            <div className="visual-icon">🏨</div>
                            <span>Especialização Hoteleira</span>
                        </div>
                        <div className="visual-card">
                            <div className="visual-icon">💡</div>
                            <span>Créditos Tributários</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
