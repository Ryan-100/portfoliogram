import React from 'react';

interface HeaderProps {
    isDarkMode: boolean;
    toggleTheme: () => void;
    onMessageClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ isDarkMode, toggleTheme, onMessageClick }) => {
  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-light-bg-secondary/80 dark:bg-dark-bg-secondary/80 backdrop-blur-sm border-b border-light-border dark:border-dark-border z-20 md:hidden">
      <div className="flex items-center justify-between px-4 h-full">
        <h1 className="text-2xl font-semibold font-[cursive] text-light-text dark:text-dark-text">
          PortfolioGram
        </h1>
        <div className="flex items-center gap-2">
          <button
            onClick={onMessageClick}
            className="p-2 rounded-full text-light-text dark:text-dark-text hover:bg-light-border dark:hover:bg-dark-border transition-colors"
            aria-label="Send Message"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.126A59.768 59.768 0 0 1 21.485 12 59.77 59.77 0 0 1 3.27 20.876L5.999 12Zm0 0h7.5" />
            </svg>
          </button>
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full text-light-text dark:text-dark-text hover:bg-light-border dark:hover:bg-dark-border transition-colors"
            aria-label="Toggle theme"
          >
            {isDarkMode ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};