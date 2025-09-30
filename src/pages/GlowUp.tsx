import { useNavigate } from 'react-router-dom';
import illustration from '../assets/illustration.png';
import Footer from '../components/footer';
import Header from '../components/header';
import Button from "../components/button";
import BurgerMenu from '../components/burgerMenu';

const GlowUp = () => {
  const navigate = useNavigate();

  const handleStart = () => {
    navigate('/dependents');
  };

  const mobileMenuItems = [
    { label: "About", to: "/about" },
    { label: "Privacy", to: "/privacy" },
    { label: "Terms of use", to: "/terms" },
    { label: "FAQ", to: "/faq" },
    { label: "Login", to: "/login" },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-indigo-200 relative">
      {/* Show Header only on medium and larger screens */}
      <div className="hidden sm:block">
        <Header />
      </div>

      {/* Show BurgerMenu only on small screens */}
      <div className="absolute top-4 left-4 sm:hidden z-50">
        <BurgerMenu items={mobileMenuItems} />
      </div>

      <main className="flex flex-col items-center justify-center flex-grow bg-glowblue px-4">
        <img
          src={illustration}
          alt="Financial Illustration"
          className="w-[180px] md:w-[260px] mt-2"
        />

        <div className="w-full max-w-sm bg-white p-5 rounded-2xl shadow-lg text-center min-h-[360px] flex flex-col items-center justify-start">
          <h1 className="text-xl font-bold text-blue-900 mt-4">Start your Financial</h1>
          <h1 className="text-xl font-bold text-blue-900 mb-1">Glow - UP</h1>

          <p className="text-gray-600 mb-6 text-[10px] px-2 mt-6">
            Crafted to shape your financial future—whether you're a teen starting out,
            a millennial diversifying assets, or an adult maximizing wealth. Let’s build your path to success!
          </p>

          <Button
            type="button"
            className="w-full h-11 text-[16px] px-6 mb-0 mt-3"
            onClick={handleStart}
          >
            Get Started
          </Button>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default GlowUp;
