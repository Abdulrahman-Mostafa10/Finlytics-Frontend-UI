import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/header';
import Footer from '../components/footer';
import InterestCard from '../components/InterestCard';
import interestImage from '../assets/interests.png'; 
import brainIcon from '../assets/Nav Item.png'; 
import hobbiesIcon from '../assets/Group 5.png'; 
import { ArrowLeftIcon } from "@heroicons/react/24/solid";
import BurgerMenu from '../components/burgerMenu';

const interestsList = [
  'Travel',
  'Fitness & wellness',
  'Tech & Gadgets',
  'Learning & Education',
  'Fashion & Style',
];

const mobileMenuItems = [
    { label: "About", to: "/about" },
    { label: "Privacy", to: "/privacy" },
    { label: "Terms of use", to: "/terms" },
    { label: "FAQ", to: "/faq" },
    { label: "Login", to: "/login" },
  ];

const Hobbies: React.FC = () => {
  const navigate = useNavigate();
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);

  const toggleInterest = (interest: string) => {
    setSelectedInterests(prev =>
      prev.includes(interest) ? prev.filter(i => i !== interest) : [...prev, interest]
    );
  };

  return (
    <div className="flex flex-col h-screen bg-[#f8e7ce] overflow-hidden">
      <div className="hidden sm:block">
        <Header />
      </div>

      <div className="absolute top-4 left-4 sm:hidden z-50">
        <BurgerMenu items={mobileMenuItems} />
      </div>

      <main className="flex-grow flex flex-col items-center justify-center px-4">
        <img src={interestImage} alt="interests" className="w-80 -mt-5" />
        <div className="bg-white p-4 rounded-xl shadow-md max-w-md w-full pb-0 -mt-1.5">
            <div className="w-full flex space-x-1 mb-2">
              {/* progress  bar  */}
                <div className="flex-1 h-1 rounded-full bg-green-500"></div>
                <div className="flex-1 h-1 rounded-full bg-green-500"></div>
                <div className="flex-1 h-1 rounded-full bg-green-500"></div>
                <div className="flex-1 h-1 rounded-full bg-blue-900"></div>
            </div>
            
            <div className="flex justify-end mb-2">
              <button
                onClick={() => navigate('/home')}
                className="text-sm text-blue-900 font-semibold hover:underline cursor-pointer">
                Skip
              </button>
            </div>
        <div className="flex items-center gap-x-2 text-sm text-yellow-500 font-semibold mb-1">
          <img src={hobbiesIcon} alt="Hobbies Icon" className="w-4 h-4" />
          Hobbies
        </div>

           
          <h2 className="text-xl font-bold mb-2 text-blue-900">
            What are your main interests?<br />
            <span className="text-xs font-normal text-gray-600">(you can select multiple)</span>
          </h2>

          {interestsList.map(interest => (
            <InterestCard
              key={interest}
              label={interest}
              selected={selectedInterests.includes(interest)}
              onClick={() => toggleInterest(interest)}
            />
          ))}
          <div className="px-6 py-4">
            <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                onClick={() => navigate('/assets')}
                className="group inline-flex items-center gap-1 rounded-2xl bg-white px-5 py-1
                 font-semibold text-[#0B197E] shadow-sm ring-1 ring-gray-200
                 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#0B197E]/30"
              >
                <ArrowLeftIcon className="h-5 w-5 text-gray-700 transition-transform group-hover:translate-x-0.5" />
                Previous
              </button>
              <button
                onClick={() => navigate('/home')}
                className="group inline-flex items-center gap-1 rounded-2xl bg-gray-200 px-5 py-1
                 font-semibold text-[#0B197E] shadow-sm ring-1 ring-gray-200
                 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#0B197E]/30"
              >
                Done 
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

export default Hobbies;
