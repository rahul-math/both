
import React from 'react';
import { useTheme } from './hooks/useTheme';

const App: React.FC = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <div className="min-h-screen text-gray-900 dark:text-gray-100 font-sans p-4 sm:p-6 md:p-8 flex flex-col">
             <header className="flex justify-between items-center mb-10 w-full max-w-5xl mx-auto">
                <h1 className="text-4xl font-extrabold text-gray-800 dark:text-white">InputField Component</h1>
                <button
                    onClick={toggleTheme}
                    className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                    aria-label="Toggle theme"
                >
                    {theme === 'light' ? (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-800" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                    )}
                </button>
            </header>
            <main className="flex-grow flex items-center justify-center">
                <div className="text-center bg-white dark:bg-gray-800 p-10 rounded-lg shadow-2xl max-w-md mx-auto">
                    <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">Component Showcase is in Storybook</h2>
                    <p className="text-gray-600 dark:text-gray-300 mb-6">
                        To view and interact with the <code>InputField</code> component and its variations, please run Storybook.
                    </p>
                    <code className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-4 py-2 rounded-md font-mono text-lg">
                        npm run storybook
                    </code>
                </div>
            </main>
        </div>
    );
};

export default App;
