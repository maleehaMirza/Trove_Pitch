import React, { useEffect, useMemo, useState } from 'react';
import ReactDOM from 'react-dom/client';
import './styles.css';

const logos = [
    { mark: 'T', label: 'Trove' },
];

const scenarios = [
    {
        title: 'The kitchen window pitch',
        prompt:
            'A buyer can see your product in 15 seconds. What does the logo, opening line, and one sentence of proof need to say?',
        focus: 'Clarity over completeness',
    },

];

function pickRandom(collection) {
    return collection[Math.floor(Math.random() * collection.length)];
}

function App() {
    const [ready, setReady] = useState(false);
    const [logo] = useState(() => logos[0]);
    const [scenario] = useState(() => scenarios[0]);

    const sparkles = useMemo(
        () =>
            [
                { top: '12%', left: '14%', delay: '0s', size: '10px' },
                { top: '22%', left: '76%', delay: '0.35s', size: '14px' },
                { top: '36%', left: '10%', delay: '0.7s', size: '8px' },
                { top: '18%', left: '50%', delay: '1.1s', size: '12px' },
                { top: '68%', left: '18%', delay: '0.5s', size: '9px' },
                { top: '74%', left: '84%', delay: '0.9s', size: '11px' },
                { top: '58%', left: '64%', delay: '1.4s', size: '7px' },
                { top: '44%', left: '88%', delay: '1.2s', size: '13px' },
                { top: '8%', left: '32%', delay: '0.18s', size: '9px' },
                { top: '28%', left: '90%', delay: '0.64s', size: '8px' },
                { top: '62%', left: '40%', delay: '1.05s', size: '10px' },
                { top: '82%', left: '58%', delay: '1.5s', size: '12px' },
            ],
        []
    );

    useEffect(() => {
        const timer = window.setTimeout(() => setReady(true), 1800);
        return () => window.clearTimeout(timer);
    }, []);

    return (
        <main className="app-shell">
            <div className="ambient ambient-a" />
            <div className="ambient ambient-b" />
            <div className="ambient ambient-c" />
            <div className="sparkle-layer" aria-hidden="true">
                {sparkles.map((sparkle, index) => (
                    <span
                        key={index}
                        className="sparkle"
                        style={{
                            top: sparkle.top,
                            left: sparkle.left,
                            width: sparkle.size,
                            height: sparkle.size,
                            animationDelay: sparkle.delay,
                        }}
                    />
                ))}
            </div>

            <section className="hero-card" aria-live="polite">
                <div className={`logo-stage ${ready ? 'logo-stage--ready' : ''}`}>
                    <div className="logo-bloom" />
                    <div className="logo-card">
                        <div className="logo-mark">{logo.mark}</div>
                        <p className="logo-label">{logo.label}</p>
                    </div>
                </div>

                <div className={`scenario-panel ${ready ? 'scenario-panel--show' : ''}`}>
                    <p className="eyebrow">Scenario of the day</p>
                    <h1>{scenario.title}</h1>
                    <p className="scenario-copy">{scenario.prompt}</p>
                    <div className="scenario-footer">
                        <span className="focus-chip">{scenario.focus}</span>
                        <button type="button" className="cta-button">
                            Start the scene
                        </button>
                    </div>
                </div>
            </section>
        </main>
    );
}

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);