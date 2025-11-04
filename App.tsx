import React, { useState, useCallback } from 'react';

// Icon Components defined outside the main App component to prevent re-creation on renders.
const PhoneIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
);

const CopyIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
);

const CheckIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
);

// Footer Icons
const WebsiteIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-6 w-6"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9V3m0 18a9 9 0 009-9M3 12a9 9 0 019-9" />
    </svg>
);

const InstagramIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-6 w-6"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
    </svg>
);

const XIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-6 w-6"} fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
);

const WhatsAppIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-6 w-6"} fill="currentColor" viewBox="0 0 24 24">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.886-.001 2.269.655 4.357 1.846 6.069l-1.25 4.562 4.643-1.219zM9.356 8.014c-.196-.333-.393-.343-.532-.347-.132-.004-.287-.004-.438-.004-.158 0-.413.064-.633.325-.225.252-.87.824-.87 2.003s.893 2.323 1.011 2.486c.115.166.232.223.493.372.254.144.912.443 1.063.493.158.05.287.031.413-.016.143-.05.613-.25.704-.492.09-.252.09-.463.063-.493-.024-.031-.078-.05-.158-.082-.073-.031-.513-.252-.593-.282-.08-.031-.132-.05-.182.031-.05.082-.196.223-.24.282-.043.05-.087.063-.158.031-.073-.032-.312-.115-.593-.355-.225-.194-.38-.413-.438-.482-.05-.082-.024-.115.024-.166.043-.043.09-.105.132-.147s.063-.115.09-.194c.024-.082.012-.147-.012-.204-.024-.05-.132-.166-.182-.223z"/>
    </svg>
);

const FacebookIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-6 w-6"} fill="currentColor" viewBox="0 0 24 24">
        <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v2.385z" />
    </svg>
);

const LinkedInIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-6 w-6"} fill="currentColor" viewBox="0 0 24 24">
        <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.98v16h4.98v-8.396c0-2.022 1.824-2.022 1.824 0v8.396h4.98v-10.233c0-4.728-2.584-5.048-4.824-2.433v-3.334z" />
    </svg>
);

function App() {
    const [phoneNumber, setPhoneNumber] = useState<string>('');
    const [waLink, setWaLink] = useState<string>('');
    const [copied, setCopied] = useState<boolean>(false);
    const [error, setError] = useState<string>('');

    const handleGenerateLink = useCallback(() => {
        const trimmedNumber = phoneNumber.trim();
        if (!trimmedNumber) {
            setError('Please enter a phone number.');
            setWaLink('');
            return;
        }

        // Validate that the number starts with '+'
        if (!trimmedNumber.startsWith('+')) {
            setError("Invalid format. Number must start with '+' and country code.");
            setWaLink('');
            return;
        }
        
        // Removes any non-digit characters from the input for the wa.me link
        const sanitizedNumber = trimmedNumber.replace(/\D/g, '');

        if (!sanitizedNumber) {
            setError('Please enter a valid phone number after the "+".');
            setWaLink('');
            return;
        }

        setError('');
        const link = `https://wa.me/${sanitizedNumber}`;
        setWaLink(link);
        setCopied(false); // Reset copied state when a new link is generated
    }, [phoneNumber]);
    
    const handleCopyLink = useCallback(() => {
        if (!waLink) return;

        navigator.clipboard.writeText(waLink).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000); // Hide confirmation after 2 seconds
        }).catch(err => {
            console.error('Failed to copy text: ', err);
            setError('Failed to copy link. Please copy it manually.');
        });
    }, [waLink]);

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center p-4 font-sans antialiased">
            <div className="w-full max-w-md mx-auto">
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden transition-all duration-300">
                    <div className="p-8">
                        <div className="text-center mb-8">
                            <h1 className="text-3xl font-bold text-gray-800 dark:text-white">WhatsApp Link Generator</h1>
                            <p className="text-gray-500 dark:text-gray-400 mt-2">Create a clickable WhatsApp link instantly.</p>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <label htmlFor="phone-number" className="text-sm font-medium text-gray-700 dark:text-gray-300">Phone Number</label>
                                <div className="mt-1 relative rounded-md shadow-sm">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <PhoneIcon />
                                    </div>
                                    <input
                                        type="tel"
                                        id="phone-number"
                                        value={phoneNumber}
                                        onChange={(e) => setPhoneNumber(e.target.value)}
                                        onKeyPress={(e) => {
                                            if (e.key === 'Enter') {
                                                handleGenerateLink();
                                            }
                                        }}
                                        className="block w-full pl-10 pr-3 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                                        placeholder="e.g., +15551234567"
                                        aria-invalid={!!error}
                                        aria-describedby="phone-error"
                                    />
                                </div>
                                {error && <p id="phone-error" className="mt-2 text-sm text-red-500">{error}</p>}
                            </div>

                            <button
                                onClick={handleGenerateLink}
                                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-base font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-transform transform hover:scale-105"
                            >
                                Generate Link
                            </button>
                        </div>

                        {waLink && (
                            <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                                <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Your Link is Ready:</h2>
                                <div className="mt-4 p-4 bg-indigo-50 dark:bg-gray-700 rounded-lg flex items-center justify-between space-x-4">
                                    <a
                                        href={waLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-indigo-600 dark:text-indigo-400 font-medium truncate hover:underline"
                                    >
                                        {waLink}
                                    </a>
                                    <button
                                        onClick={handleCopyLink}
                                        className={`p-2 rounded-full transition ${copied ? 'bg-green-100 dark:bg-green-800 text-green-600 dark:text-green-300' : 'bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-500'}`}
                                        title="Copy to clipboard"
                                        aria-label={copied ? 'Copied' : 'Copy link'}
                                    >
                                        {copied ? <CheckIcon /> : <CopyIcon />}
                                    </button>
                                </div>
                                {copied && (
                                     <p className="mt-2 text-sm text-green-600 dark:text-green-400 text-right">Copied to clipboard!</p>
                                )}
                            </div>
                        )}
                    </div>
                </div>
                <footer className="text-center mt-8 text-sm text-gray-500 dark:text-gray-400 space-y-4">
                    <p>Phone number must include '+' and the country code.</p>
                    <p>Made with ❤️ by Md. Rokonuzzaman</p>
                    <div className="flex justify-center items-center space-x-5">
                        <a href="https://rokonz.netlify.app" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-indigo-500 dark:hover:text-indigo-400 transition" aria-label="Website"><WebsiteIcon /></a>
                        <a href="https://www.instagram.com/rokon8407" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-indigo-500 dark:hover:text-indigo-400 transition" aria-label="Instagram"><InstagramIcon /></a>
                        <a href="https://x.com/rokon8407" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-indigo-500 dark:hover:text-indigo-400 transition" aria-label="X Profile"><XIcon /></a>
                        <a href="https://wa.me/+8801796078879" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-indigo-500 dark:hover:text-indigo-400 transition" aria-label="WhatsApp"><WhatsAppIcon /></a>
                        <a href="https://www.facebook.com/rokon8407" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-indigo-500 dark:hover:text-indigo-400 transition" aria-label="Facebook"><FacebookIcon /></a>
                        <a href="https://www.linkedin.com/in/rokon8407/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-indigo-500 dark:hover:text-indigo-400 transition" aria-label="LinkedIn"><LinkedInIcon /></a>
                    </div>
                </footer>
            </div>
        </div>
    );
}

export default App;
