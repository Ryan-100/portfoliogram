import React, { useState } from 'react';
import { Session } from '@supabase/supabase-js';
import { supabase } from '../../lib/supabase';
import { AdminDashboard } from '../admin/AdminDashboard';

interface AdminPageProps {
  session: Session | null;
}

const LoginForm: React.FC = () => {
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) setError(error.message);
        setLoading(false);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-light-bg dark:bg-dark-bg">
            <div className="w-full max-w-sm p-8 space-y-6 bg-light-bg-secondary dark:bg-dark-bg-secondary rounded-lg shadow-md">
                <h1 className="text-3xl font-bold text-center font-[cursive]">PortfolioGram Admin</h1>
                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium">Email</label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full mt-1 px-3 py-2 bg-light-border dark:bg-dark-border rounded-md focus:outline-none focus:ring-2 focus:ring-light-accent dark:focus:ring-dark-accent"
                        />
                    </div>
                    <div>
                        <label htmlFor="password"className="block text-sm font-medium">Password</label>
                         <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="w-full mt-1 px-3 py-2 bg-light-border dark:bg-dark-border rounded-md focus:outline-none focus:ring-2 focus:ring-light-accent dark:focus:ring-dark-accent"
                        />
                    </div>
                    {error && <p className="text-sm text-red-500">{error}</p>}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-2 px-4 bg-light-accent dark:bg-dark-accent text-white font-semibold rounded-md hover:opacity-90 transition-opacity disabled:opacity-50"
                    >
                        {loading ? 'Logging in...' : 'Log In'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export const AdminPage: React.FC<AdminPageProps> = ({ session }) => {
  if (!session) {
    return <LoginForm />;
  }
  return <AdminDashboard />;
};