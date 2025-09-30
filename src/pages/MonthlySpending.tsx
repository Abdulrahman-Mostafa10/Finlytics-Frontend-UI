import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/header';
import Footer from '../components/footer';
import coinsImage from '../assets/finances.png'; 
import brainIcon from '../assets/Nav Item.png'; 
import penIcon from '../assets/pen.png';
import finIcon from '../assets/Group 6.png';
import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/24/solid";
import BurgerMenu from '../components/burgerMenu';

const mobileMenuItems = [
    { label: "About", to: "/about" },
    { label: "Privacy", to: "/privacy" },
    { label: "Terms of use", to: "/terms" },
    { label: "FAQ", to: "/faq" },
    { label: "Login", to: "/login" },
  ];


const MonthlySpending: React.FC = () => {
  const navigate = useNavigate();
  const [amount, setAmount] = useState('');

  const handlePrevious = () => navigate('/dependents');
  const handleNext = () => navigate('/assets');
  const handleSkip = () => navigate('/assets');

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#FDE1B3]">
      <div className="hidden sm:block">
        <Header />
      </div>

    <div className="absolute top-4 left-4 sm:hidden z-50">
      <BurgerMenu items={mobileMenuItems} />
    </div>

      <main className="flex flex-col items-center justify-center flex-grow px-4">
      
        <img src={coinsImage} alt="Coins and Plant" className="w-40 md:w-52" />

        {/* Card */}
        <div className="w-full max-w-md bg-white rounded-xl shadow-md p-6 pb-2 text-center">
          {/* Progress Bar */}
         <div className="w-full flex space-x-1 mb-4">

  <div className="flex-1 h-1 rounded-full bg-green-500"></div>

  <div className="flex-1 h-1 rounded-full bg-blue-900"></div>

  <div className="flex-1 h-1 rounded-full bg-gray-300"></div>

 
  <div className="flex-1 h-1 rounded-full bg-gray-300"></div>
</div>


          {/* Skip Button */}
          <div className="flex justify-end">
            <button onClick={handleSkip} className="text-right text-sm text-blue-900 mb-2 font-semibold cursor-pointer">
              Skip
            </button>
          </div>

          {/* Finance Label */}
          <div className="text-left mb-2">
            <div className="flex items-center gap-2 mb-2">
              <img 
                src={finIcon} 
                alt="Finances Icon" 
                className="w-4 h-4"
              />
              <p className="font-bold text-sm" style={{ color: '#5A8223' }}>Finances</p>
            </div>
            <p className="text-sm text-gray-500">
              We will use this to shape smarter goals and advice tailored just for you
            </p>
          </div>

          {/* Question */}
          <h2 className="text-lg font-semibold text-blue-900 mt-4 mb-3">
            On average how much do you spend each month?
          </h2>

          {/* Input */}
          <div className="relative w-full mb-3">
            <img 
              src={penIcon} 
              alt="Pen Icon" 
              className="absolute left-4 top-5 transform -translate-y-1/2 w-5 h-5" 
            />
            <input
              type="number"
              placeholder="Enter Amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full border-none bg-gray-100 rounded-md pl-15 pr-2 py-2 text-left mb-4"
            />
          </div>
          
          {/* Navigation Buttons */}
          <div className="px-6 py-3">
            <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                onClick={handlePrevious}
                className="group inline-flex items-center gap-1 rounded-2xl bg-white px-5 py-1
                 font-semibold text-[#0B197E] shadow-sm ring-1 ring-gray-200
                 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#0B197E]/30"
              >
                <ArrowLeftIcon className="h-5 w-5 text-gray-700 transition-transform group-hover:translate-x-0.5" />
                Previous
              </button>
              <button
                onClick={handleNext}
                className="group inline-flex items-center gap-1 rounded-2xl bg-white px-5 py-1
                 font-semibold text-[#0B197E] shadow-sm ring-1 ring-gray-200
                 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#0B197E]/30"
              >
                Next 
                <ArrowRightIcon className="h-5 w-5 font-bold text-gray-700 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>
          

      </main>
  {/* Floating Fin AI Button */}
      <button
        onClick={() => navigate('/chat')}
        className="fixed z-[60]
          right-3 bottom-3
          sm:right-4 sm:bottom-4
          md:right-6 md:bottom-6
          w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16
          bg-[#0B197E] rounded-full
          flex items-center justify-center
          shadow-lg hover:scale-105 active:scale-95 transition
          focus:outline-none focus:ring-2 focus:ring-[#0B197E]/30"
        aria-label="Chat with Fin AI"
      >
        <img src={brainIcon} alt="Fin AI" className="w-20 h-13" />
      </button>
      <Footer />
    </div>
  );
};

export default MonthlySpending;
