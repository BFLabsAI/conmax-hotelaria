import React from 'react';
import './OfferSection.css';

export const OfferSection: React.FC = () => {
    return (
        <section className="section offer-section">
            <div className="container">
                <div className="offer-layout">
                    <div className="offer-text">
                        <span className="section-label">O Diagnóstico</span>
                        <h2 className="section-title">Raio-X Fiscal Hoteleiro</h2>
                        <p className="offer-desc">
                            Uma análise profunda e sem compromisso, desenhada exclusivamente
                            para o setor de hospitalidade. Identificamos oportunidades de otimização
                            que contadores generalistas desconhecem.
                        </p>

                        <ul className="premium-list">
                            <li>
                                <span className="list-icon">✦</span>
                                <div className="list-content">
                                    <strong>Auditoria de Regime</strong>
                                    <p>Real vs. Presumido baseado no seu fluxo sazonal.</p>
                                </div>
                            </li>
                            <li>
                                <span className="list-icon">✦</span>
                                <div className="list-content">
                                    <strong>Incentivos Fiscais</strong>
                                    <p>Verificação de elegibilidade para benefícios regionais.</p>
                                </div>
                            </li>
                            <li>
                                <span className="list-icon">✦</span>
                                <div className="list-content">
                                    <strong>Blindagem Patrimonial</strong>
                                    <p>Proteção dos ativos imobiliários da operação.</p>
                                </div>
                            </li>
                        </ul>
                    </div>

                    <div className="offer-card-wrapper">
                        <div className="offer-card">
                            <h3 className="card-heading">Para quem é este serviço?</h3>
                            <div className="divider-gold"></div>
                            <ul className="target-list">
                                <li>Proprietários de Hotéis & Pousadas</li>
                                <li>Gestores que buscam margem líquida</li>
                                <li>Operações com Faturamento &gt; R$ 100k/mês</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
