import React from 'react';
import { Page, Profile } from '../../types';
import { Icon } from '../common/Icon';

interface MainLayoutProps {
  children: React.ReactNode;
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
  onMessageClick: () => void;
  profile: Profile | null;
}

const navItems = [
  { page: Page.Home, label: 'Home', icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h7.5" /></svg> },
  { page: Page.Explore, label: 'Explore', icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" /></svg> },
  { page: Page.Reels, label: 'Reels', icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9A2.25 2.25 0 0 0 4.5 18.75Z" /></svg> },
  { page: Page.Profile, label: 'Profile', icon: 'avatar' },
];

const NavItem: React.FC<{ item: typeof navItems[0]; currentPage: Page; setCurrentPage: (page: Page) => void; isSidebar: boolean; profile: Profile | null }> = ({ item, currentPage, setCurrentPage, isSidebar, profile }) => {
    const isActive = currentPage === item.page;
    const activeClass = isSidebar ? 'font-bold bg-light-border dark:bg-dark-border' : '';
    const inactiveClass = isSidebar ? 'hover:bg-light-border dark:hover:bg-dark-border' : '';
    
    return (
        <button
            onClick={() => setCurrentPage(item.page)}
            className={`flex items-center gap-4 transition-colors duration-200 ${isSidebar ? `w-full p-3 rounded-lg text-left ${isActive ? activeClass : inactiveClass}` : `flex-1 flex flex-col items-center gap-1 ${isActive ? 'text-light-accent dark:text-dark-accent' : 'text-light-text-secondary dark:text-dark-text-secondary'}`}`}
        >
            <div className={`w-7 h-7 ${item.page === Page.Profile && 'rounded-full border-2 ' + (isActive ? 'border-light-text dark:border-dark-text' : 'border-transparent')}`}>
                {item.icon === 'avatar' && profile ? (
                    <img src={profile.avatarUrl} alt="Profile" className="w-full h-full rounded-full" />
                ) : (
                    <Icon className="w-7 h-7">{item.icon}</Icon>
                )}
            </div>
            {isSidebar && <span className="text-md">{item.label}</span>}
        </button>
    );
};

interface SidebarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
  onMessageClick: () => void;
  profile: Profile | null;
}

const Sidebar: React.FC<SidebarProps> = ({ currentPage, setCurrentPage, isDarkMode, toggleTheme, onMessageClick, profile }) => (
    <aside className="hidden md:flex flex-col fixed top-0 left-0 w-64 h-full bg-light-bg-secondary dark:bg-dark-bg-secondary border-r border-light-border dark:border-dark-border p-4">
        <h1 className="text-3xl font-semibold font-[cursive] text-light-text dark:text-dark-text mb-8 px-3">
            PortfolioGram
        </h1>
        <nav className="flex flex-col gap-2">
            {navItems.map(item => <NavItem key={item.page} item={item} currentPage={currentPage} setCurrentPage={setCurrentPage} isSidebar={true} profile={profile} />)}
            <button
                onClick={onMessageClick}
                className="flex items-center gap-4 w-full p-3 rounded-lg text-left hover:bg-light-border dark:hover:bg-dark-border transition-colors duration-200"
            >
                <Icon className="w-7 h-7">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.126A59.768 59.768 0 0 1 21.485 12 59.77 59.77 0 0 1 3.27 20.876L5.999 12Zm0 0h7.5" />
                    </svg>
                </Icon>
                <span className="text-md">Messages</span>
            </button>
             <button
                onClick={() => setCurrentPage(Page.Admin)}
                className="flex items-center gap-4 w-full p-3 rounded-lg text-left hover:bg-light-border dark:hover:bg-dark-border transition-colors duration-200"
            >
                <Icon className="w-7 h-7">
                   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75" />
                    </svg>
                </Icon>
                <span className="text-md">Admin Panel</span>
            </button>
        </nav>
        <div className="mt-auto">
             <button
                onClick={toggleTheme}
                className="flex items-center gap-4 w-full p-3 rounded-lg text-left hover:bg-light-border dark:hover:bg-dark-border transition-colors duration-200"
            >
                <Icon className="w-7 h-7">
                    {isDarkMode ? (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                        </svg>
                    )}
                </Icon>
                <span className="text-md">Switch theme</span>
            </button>
        </div>
    </aside>
);

const BottomNav: React.FC<Pick<MainLayoutProps, 'currentPage' | 'setCurrentPage' | 'profile'>> = ({ currentPage, setCurrentPage, profile }) => (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 h-14 bg-light-bg-secondary/80 dark:bg-dark-bg-secondary/80 backdrop-blur-sm border-t border-light-border dark:border-dark-border z-20">
        <div className="flex justify-around items-center h-full">
            {navItems.map(item => <NavItem key={item.page} item={item} currentPage={currentPage} setCurrentPage={setCurrentPage} isSidebar={false} profile={profile} />)}
        </div>
    </nav>
);

export const MainLayout: React.FC<MainLayoutProps> = ({ children, currentPage, setCurrentPage, isDarkMode, toggleTheme, onMessageClick, profile }) => {
    return (
        <div className="text-light-text dark:text-dark-text min-h-screen">
            <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} isDarkMode={isDarkMode} toggleTheme={toggleTheme} onMessageClick={onMessageClick} profile={profile} />
            <main className="md:ml-64 pb-14 md:pb-0 pt-16 md:pt-0">
                <div className="max-w-4xl mx-auto px-4 py-8">
                    {children}
                </div>
            </main>
            <BottomNav currentPage={currentPage} setCurrentPage={setCurrentPage} profile={profile} />
        </div>
    );
};