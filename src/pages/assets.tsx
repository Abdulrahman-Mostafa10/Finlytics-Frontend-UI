import { useNavigate } from 'react-router-dom';
import Header from '../components/header';
import Footer from '../components/footer';
import assetImage from '../assets/Group.png';
import assetIcon from '../assets/Group 4.png'; 
import thumbsUp from '../assets/thumbs-up.png';
import thumbsDown from '../assets/thumbs-down.png';
import brainIcon from '../assets/Nav Item.png'; 
import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/24/solid";
import BurgerMenu from '../components/burgerMenu';


const mobileMenuItems = [
    { label: "About", to: "/about" },
    { label: "Privacy", to: "/privacy" },
    { label: "Terms of use", to: "/terms" },
    { label: "FAQ", to: "/faq" },
    { label: "Login", to: "/login" },
  ];

const Assets = () => {
  const navigate = useNavigate();

  const handleNext = () => navigate('/hobbies');
  const handlePrevious = () => navigate('/spending');
  const handleSkip = () => navigate('/hobbies');

  return (
    <div className="flex flex-col min-h-screen bg-[#fcd6d7]">
      <div className="hidden sm:block">
        <Header />
      </div>

      <div className="absolute top-4 left-4 sm:hidden z-50">
        <BurgerMenu items={mobileMenuItems} />
      </div>

      <main className="flex flex-col items-center justify-center flex-grow px-4">
        <img src={assetImage} alt="Asset Visual" className="w-[180px] md:w-[240px]" />

        <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6 pb-0 -mt-1 text-left relative">
          
          {/* ✅ Progress Bar */}
          <div className="w-full flex space-x-1 mb-4">
            <div className="flex-1 h-1 rounded-full bg-green-500"></div>
            <div className="flex-1 h-1 rounded-full bg-green-500"></div>
            <div className="flex-1 h-1 rounded-full bg-blue-900"></div>
            <div className="flex-1 h-1 rounded-full bg-gray-300"></div>
          </div>

          {/* ✅ Title and Skip Row */}
          <div className="flex justify-between items-center mb-1">
            <div className="flex items-center space-x-2 text-orange-600 font-semibold text-sm" style={{ color: '#F28F0B' }}>
              <img src={assetIcon} alt="Asset Icon" className="w-4 h-4" />
              <span>Assets</span>
            </div>
            <button
              onClick={handleSkip}
              className="text-right text-sm text-blue-900 mb-2 font-semibold cursor-pointer"
            >
              Skip
            </button>
          </div>

          <p className="text-gray-500 text-xs mb-2">
            A quick look at the things you've built and saved
          </p>

          {/* Question */}
          <h2 className="text-lg font-semibold text-blue-900 mb-4">Do you own a Car?</h2>

          {/* Answer Options */}
          <div className="space-y-3 mb-3">
            <button
              className="flex items-center w-full border-2 text-blue-900 font-semibold border-gray-200 bg-gray-50 rounded-xl px-4 py-2 hover:bg-gray-300 transition cursor-pointer"
              onClick={handleNext}
            >
              <img src={thumbsUp} alt="Yes" className="w-4 h-4 mr-2" />
              Yes
            </button>
            <button
              className="flex items-center w-full border-2 text-blue-900 font-semibold border-gray-200 bg-gray-50 rounded-xl px-4 py-2 hover:bg-gray-300 transition cursor-pointer"
              onClick={handleNext}
            >
              <img src={thumbsDown} alt="No" className="w-4 h-4 mr-2" />
              No
            </button>
          </div>

          {/* Navigation */}
          <div className="px-6 py-4">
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

export default Assets;
