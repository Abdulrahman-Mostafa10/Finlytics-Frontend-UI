import React from 'react';
import Footer from '../components/footer';
import paperclipIcon from '../assets/paper-clip.png';
import finLogo from '../assets/brain-outline.png';
import sendIcon from '../assets/Frame 145.png';
import userAvatar from '../assets/user.png';
import LogoBlue from '../assets/LogoBlue.svg';
import chatIcon from '../assets/messages.png';

const Chat: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800">

      {/* Sidebar Icon (fixed) */}
      <aside className="fixed left-0 top-0 h-full w-12 bg-slate-50/90 backdrop-blur border-r border-slate-200 z-30 flex items-center justify-center">
        <img src={chatIcon} alt="Chat" className="w-6 h-6 cursor-pointer" />
      </aside>

      {/* Header */}
      <header className="sticky top-0 z-20 w-full border-slate-200 bg-white/90 backdrop-blur">
        <div className="pl-12"> {/* offset for sidebar */}
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <img src={LogoBlue} alt="Finlytics Logo" className="h-8" />
            <nav className="flex items-center gap-5 text-sm font-medium text-blue-900">
              <a className="hover:opacity-80" href="/">Home</a>
              <a className="hover:opacity-80" href="/finai">FINAI</a>
              <a className="hover:opacity-80" href="/spending">Spending</a>
              <a className="hover:opacity-80" href="#">Goal</a>
              <img src={userAvatar} alt="User" className="w-8 h-8 rounded-full cursor-pointer ring-1 ring-slate-200" />
            </nav>
          </div>
        </div>
      </header>

      {/* Main Chat Area */}
      <main className="flex-1">
        <div className="pl-12"> {/* offset for sidebar */}
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-6">
            {/* Day / title */}
            <div className="text-center mb-4">
              <span className="inline-block text-xs text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                Today, 11:46
              </span>
            </div>

            {/* Fin message */}
            <div className="flex items-start gap-3 mb-4">
              <img src={finLogo} alt="Fin" className="w-8 h-8 rounded-lg ring-1 ring-slate-200 p-1 bg-white" />
              <div className="max-w-[80%]">
                <p className="text-xs text-slate-500 mb-1">Fin • 11:46</p>
                <div className="bg-blue-50 border border-blue-100 px-4 py-2 rounded-2xl rounded-tl-md text-[15px]">
                  Do you have a car?
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  <button
                    className="px-4 py-1.5 rounded-full border border-slate-200 text-sm hover:bg-blue-100/60 transition"
                    type="button"
                  >
                    Yes
                  </button>
                  <button
                    className="px-4 py-1.5 rounded-full border border-slate-200 text-sm hover:bg-blue-100/60 transition"
                    type="button"
                  >
                    No
                  </button>
                </div>
              </div>
            </div>

            {/* User reply */}
            <div className="flex justify-end mb-4">
              <div className="max-w-[80%] flex items-end gap-2">
                <div className="bg-blue-600 text-white px-4 py-2 rounded-2xl rounded-tr-md text-[15px] shadow-sm">
                  yes
                </div>
                <div className="flex flex-col items-end">
                  <p className="text-xs text-slate-500 mb-1">Bonnie Green • 11:46</p>
                  <img src={userAvatar} alt="You" className="w-7 h-7 rounded-full ring-1 ring-slate-200" />
                </div>
              </div>
            </div>

            {/* Fin message */}
            <div className="flex items-start gap-3">
              <img src={finLogo} alt="Fin" className="w-8 h-8 rounded-lg ring-1 ring-slate-200 p-1 bg-white" />
              <div className="max-w-[80%]">
                <p className="text-xs text-slate-500 mb-1">Fin • 11:46</p>
                <div className="bg-blue-50 border border-blue-100 px-4 py-2 rounded-2xl rounded-tl-md text-[15px]">
                  Great, what’s your car?
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Input Box (sticky) */}
      <div className="sticky bottom-0 z-20 w-full border-t border-slate-200 bg-white/95 backdrop-blur">
        <div className="pl-12"> 
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-3">
            <div className="relative">
              <input
                type="text"
                placeholder="How can I help you?"
                className="w-full border border-slate-300 rounded-xl py-3 pl-10 pr-12 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-400"
                aria-label="Message FINAI"
              />
              <img
                src={paperclipIcon}
                alt="Attach"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 opacity-60 cursor-pointer"
              />
              <button
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-lg hover:bg-slate-100 active:scale-95 transition"
                type="button"
                aria-label="Send message"
              >
                <img src={sendIcon} alt="" className="w-7 h-7" />
              </button>
            </div>
            <p className="text-[10px] text-center text-slate-400 mt-1 pb-[env(safe-area-inset-bottom)]">
              AI can make mistakes. Please double-check responses.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="pl-12">
        <Footer />
      </div>
    </div>
  );
};

export default Chat;