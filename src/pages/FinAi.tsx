import React from 'react';
import Footer from '../components/footer';
import brainIcon from '../assets/Icon & Text.png'; 
import micIcon from '../assets/microphone-outline.png';
import closeIcon from '../assets/x.png';
import LogoBlue from '../assets/LogoBlue.svg';
import userAvatar from '../assets/user.png';
const FinAI: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Top Navbar */}
      <header className="flex justify-between items-center px-6 py-4 ml-30 ">
        <img src={LogoBlue} alt="Logo" className="h-8" />
        <nav className="flex items-center space-x-6 text-sm text-blue-900 font-medium mr-30">
          <a href="/home" className="hover:underline">Home</a>
          <a href="/finai" className="hover:underline">FINAI</a>
          <a href="/spending" className="hover:underline">Spending</a>
          <a href="/goal" className="hover:underline">Goal</a>
          <img src={userAvatar} alt="Profile" className="w-8 h-8 rounded-full object-cover cursor-pointer " />
        </nav>
      </header>

      {/* Main content */}
      <main className="flex-grow flex flex-col items-center justify-center text-center px-4 py-16">
        {/* Brain Icon */}
        <img src={brainIcon} alt="Brain Icon" className="w-32 h-32 mb-12" />

        {/* Mic and Close buttons */}
        <div className="flex items-center justify-center space-x-8">
          <button className="bg-gray-100 p-3 rounded-full shadow-md hover:bg-gray-200 transition cursor-pointer mr-15">
            <img src={micIcon} alt="Mic" className="w-6 h-6" />
          </button>
          <button className="bg-gray-100 p-3 rounded-full shadow-md hover:bg-gray-200 transition cursor-pointer ml-15">
            <img src={closeIcon} alt="Close" className="w-6 h-6" />
          </button>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default FinAI;
