import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { Mail, Lock } from 'lucide-react';

const Login = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();

        // Mock authentication
        if (email ===   && password === 'admin123') {
            localStorage.setItem('magic-hand-admin', 'true');

            // Notify admin about the login
            console.log('Admin login notification sent to email: ' + email);
            alert('Login Successful! An access notification has been sent to your email.');

            navigate('/admin');
        } else {
            setError('Invalid email or password');
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'var(--color-background)',
            padding: '24px'
        }}>
            <div style={{
                width: '100%',
                maxWidth: '480px',
                background: 'white',
                padding: '80px 60px',
                boxShadow: 'var(--shadow-lg)',
                borderRadius: '20px'
            }}>
                <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <h1 style={{ fontSize: '3rem', marginBottom: '16px' }}>Portal</h1>
                    <p style={{ color: 'var(--color-text-light)' }}>Secure access for Magic Hand team</p>
                </div>

                <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                    <Input
                        label="Email Address"
                        type="email"
                        icon={Mail}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <Input
                        label="Password"
                        type="password"
                        icon={Lock}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    {error && <p style={{ color: '#D65A5A', fontSize: '0.9rem', textAlign: 'center' }}>{error}</p>}

                    <div style={{ marginTop: '24px' }}>
                        <Button type="submit" className="btn-full" size="large">Sign In</Button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Login;
