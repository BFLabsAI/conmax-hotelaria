import React from 'react';
import './ProblemSection.css';

export const ProblemSection: React.FC = () => {
    return (
        <section className="problem-section section-padding" id="problema">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">
                        O lucro está <span className="text-italic text-gold">escorrendo</span> pelos impostos
                    </h2>
                    <p className="section-description">
                        Muitos hoteleiros confundem "faturar" com "ter margem controlada".
                        Para quem opera A&B, hospedagem e eventos, o risco fiscal é exponencial.
                    </p>
                </div>

                <div className="problem-cards">
                    <div className="problem-card">
                        <h3 className="card-title">Tributação de A&B</h3>
                        <p className="card-text">
                            Hóspedes consumindo no restaurante pagam impostos diferentes da diária.
                            Sua contabilidade separa isso corretamente ou você está pagando a mais?
                        </p>
                    </div>

                    <div className="problem-card">
                        <h3 className="card-title">Incentivos Regionais</h3>
                        <p className="card-text">
                            Programas como PERSE e benefícios estaduais de turismo são
                            frequentemente ignorados por contadores generalistas.
                        </p>
                    </div>

                    <div className="problem-card">
                        <h3 className="card-title">Regime Tributário</h3>
                        <p className="card-text">
                            A sazonalidade exige planejamento anual. A escolha errada entre Real e Presumido
                            pode custar até 15% do seu lucro líquido.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};
