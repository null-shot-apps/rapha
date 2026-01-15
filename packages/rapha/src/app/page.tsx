'use client';

import { useState } from 'react';

export default function ProfilePage() {
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle message submission
    console.log('Message:', message);
    setMessage('');
  };

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Subtle geometric grid background */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(to right, #333 1px, transparent 1px),
              linear-gradient(to bottom, #333 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      {/* Main content - centered column */}
      <main className="relative z-10 min-h-screen flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-[400px] flex flex-col gap-10">
          
          {/* Header & Live Status */}
          <div className="flex flex-col items-center gap-4">
            {/* Avatar */}
            <div className="w-24 h-24 rounded-full border-2 border-white overflow-hidden">
              <img 
                src="https://cdn.discordapp.com/attachments/1423232129336213506/1440746548014354512/Raphthelight_Wayfinder.webp?ex=69672108&is=6965cf88&hm=68f9565153564181924bb10e571a3ff0c67d623542ba53c2941abc4560bfe0e8&" 
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Identity & Live Status */}
            <div className="flex flex-col items-center gap-2">
              <div className="flex items-center gap-2">
                <h1 className="text-white font-bold text-xl">Raphthelight</h1>
                <div className="flex items-center gap-1.5">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <span className="text-emerald-500 text-xs lowercase">available</span>
                </div>
              </div>

              {/* Bio */}
              <p className="text-zinc-400 text-sm text-center">
                learning Everyday - building web app and custom solution for businesses
              </p>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center justify-center gap-2 text-sm">
            <a 
              href="https://twitter.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-white transition-colors lowercase"
            >
              twitter
            </a>
            <span className="text-zinc-500">/</span>
            <a 
              href="https://telegram.org" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-white transition-colors lowercase"
            >
              telegram
            </a>
            <span className="text-zinc-500">/</span>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-white transition-colors lowercase"
            >
              linkedin
            </a>
          </div>

          {/* Messaging Form */}
          <div className="flex flex-col gap-3">
            <label className="text-zinc-400 text-xs lowercase">
              leave an offchain message
            </label>
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                maxLength={500}
                placeholder="Type your message..."
                className="w-full h-32 bg-black border border-zinc-800 text-white p-3 text-sm resize-none focus:outline-none focus:border-zinc-700 transition-colors"
              />
              <button
                type="submit"
                className="w-full bg-white text-black font-bold py-3 text-sm hover:bg-zinc-200 transition-colors"
              >
                Send
              </button>
            </form>
          </div>

        </div>
      </main>
    </div>
  );
}


