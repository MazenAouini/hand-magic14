import { useState, useEffect } from 'react';
import './LoadingScreen.css';

const LoadingScreen = ({ onFinished }) => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setTimeout(onFinished, 500);
                    return 100;
                }
                return prev + 1;
            });
        }, 30);
        return () => clearInterval(interval);
    }, [onFinished]);

    return (
        <div className="loading-container">
            <div className="loading-content">
                <div className="loading-logo-placeholder">MH</div>
                <div className="loading-text-wrapper">
                    <h2 className="loading-text">Magic Hand</h2>
                    <p className="loading-subtext">The Art of Stitched Magic</p>
                </div>
                <div style={{ width: '200px', height: '2px', background: 'rgba(0,0,0,0.05)', position: 'relative' }}>
                    <div style={{
                        position: 'absolute',
                        height: '100%',
                        background: 'var(--color-primary)',
                        width: `${progress}%`,
                        transition: 'width 0.1s linear'
                    }} />
                </div>
            </div>
        </div>
    );
};

export default LoadingScreen;
