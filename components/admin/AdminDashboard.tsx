import React, { useState } from 'react';
import { supabase } from '../../lib/supabase';
import { ProfileManager } from './ProfileManager';
// Placeholders for other managers
// import { PostsManager } from './PostsManager';
// import { ReelsManager } from './ReelsManager';
// import { HighlightsManager } from './HighlightsManager';

enum AdminSection {
    Profile = 'Profile',
    Posts = 'Posts',
    Reels = 'Reels',
    Highlights = 'Highlights',
}

export const AdminDashboard: React.FC = () => {
    const [activeSection, setActiveSection] = useState<AdminSection>(AdminSection.Profile);

    const renderSection = () => {
        switch(activeSection) {
            case AdminSection.Profile:
                return <ProfileManager />;
            // Add other managers here when they are built
            case AdminSection.Posts:
                return <div>Manage Posts (Coming Soon)</div>;
            case AdminSection.Reels:
                return <div>Manage Reels (Coming Soon)</div>;
            case AdminSection.Highlights:
                return <div>Manage Highlights (Coming Soon)</div>;
            default:
                return <ProfileManager />;
        }
    };
    
    return (
        <div className="flex min-h-screen bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text">
            <aside className="w-64 bg-light-bg-secondary dark:bg-dark-bg-secondary border-r border-light-border dark:border-dark-border p-4 flex flex-col">
                <h1 className="text-2xl font-bold font-[cursive] mb-8">Admin Panel</h1>
                <nav className="flex flex-col gap-2">
                    {Object.values(AdminSection).map(section => (
                        <button
                            key={section}
                            onClick={() => setActiveSection(section)}
                            className={`p-2 rounded-md text-left text-lg font-semibold ${activeSection === section ? 'bg-light-accent/20 dark:bg-dark-accent/20' : 'hover:bg-light-border dark:hover:bg-dark-border'}`}
                        >
                            {section}
                        </button>
                    ))}
                </nav>
                <button
                    onClick={() => supabase.auth.signOut()}
                    className="mt-auto p-2 w-full bg-red-500/80 text-white rounded-md font-bold hover:bg-red-500"
                >
                    Log Out
                </button>
            </aside>
            <main className="flex-1 p-8">
                <div className="max-w-4xl mx-auto">
                    {renderSection()}
                </div>
            </main>
        </div>
    );
};