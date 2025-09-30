
import { useNavigate } from 'react-router-dom';
import Header from '../components/header';

import familyImage from '../assets/depending.png';
import icon1 from '../assets/user.png';
import icon2 from '../assets/users.png';
import icon3 from '../assets/users-group.png';
import icon4 from '../assets/add-user.png';
import brainIcon from '../assets/Nav Item.png'; 
import lovedOnes from '../assets/lovedones.png';
import Footer from '../components/footer';
import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/24/solid";
import BurgerMenu from '../components/burgerMenu';

const mobileMenuItems = [
    { label: "About", to: "/about" },
    { label: "Privacy", to: "/privacy" },
    { label: "Terms of use", to: "/terms" },
    { label: "FAQ", to: "/faq" },
    { label: "Login", to: "/login" },
  ];

const options = [
  { label: 'One', icon: icon1 },
  { label: 'Two', icon: icon2 },
  { label: 'Three', icon: icon3 },
  { label: 'More than three', icon: icon4 },
];

const Dependents = () => {
  const navigate = useNavigate();

  const handleSelect = () => {
    navigate('/spending');
  };

  return (
    <div className="flex flex-col h-screen bg-[#D5E3F2] relative overflow-hidden">
      <div className="hidden sm:block">
        <Header />
      </div>

      <div className="absolute top-4 left-4 sm:hidden z-50">
              <BurgerMenu items={mobileMenuItems} />
      </div>

      <main className="flex flex-col items-center justify-start flex-grow flex-1 px-4 pb-0 sm:pb-0">
        <img src={familyImage} alt="Family" className="w-[110px] md:w-[160px] mt-3" />

        {/* Card */}
        <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-5 pb-0 -mt-6 z-10 relative">
          {/* Progress Bar */}
          <div className="w-full flex space-x-1 mb-2">
            <div className="flex-1 h-1 rounded-full bg-blue-900"></div>
            <div className="flex-1 h-1 rounded-full bg-gray-300"></div>
            <div className="flex-1 h-1 rounded-full bg-gray-300"></div>
            <div className="flex-1 h-1 rounded-full bg-gray-300"></div>
          </div>

          {/* Skip Button */}
          <div className="text-right text-sm text-blue-900 font-semibold cursor-pointer" onClick={handleSelect}>
            Skip
          </div>

          {/* Section Title */}
          <div className="flex items-center gap-2 mb-1 text-sm text-red-700 font-bold">
            <img src={lovedOnes} alt="Loved Ones Icon" className="h-4 w-4" />
              Loved Ones
          </div>
          <p className="text-gray-600 text-xs">
            Your loved ones matter. Let’s make sure their needs are part of your journey.
          </p>

          {/* Question */}
          <h2 className="text-blue-900 font-bold text-lg mb-4">
            How many people depend on you financially?
          </h2>

          {/* Options */}
          <div className="flex flex-col gap-3">
            {options.map((option, idx) => (
              <button
                key={idx}
                onClick={handleSelect}
                className="flex items-center gap-3 px-4 py-2 border-2 border-gray-200 bg-gray-50 rounded-xl text-left hover:bg-gray-300 transition cursor-pointer"
              >
                <img src={option.icon} alt="" className="h-5 w-5" />
                <span className="text-sm text-blue-900 font-semibold">{option.label}</span>
              </button>
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="px-4 py-4">
            <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                onClick={() => navigate("/glowup")}
                className="group inline-flex items-center gap-1 rounded-2xl bg-white px-5 py-1
                 font-semibold text-[#0B197E] shadow-sm ring-1 ring-gray-200
                 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#0B197E]/30"
              >
                <ArrowLeftIcon className="h-5 w-5 text-gray-700 transition-transform group-hover:translate-x-0.5" />
                Previous
              </button>
              <button
                onClick={handleSelect}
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

export default Dependents;
