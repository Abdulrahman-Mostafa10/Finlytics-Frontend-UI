import { useNavigate } from "react-router-dom";
import bgImage from "../assets/background2.jpg";
import logo from "../assets/LogoWhite.svg";
import addUserIcon from "../assets/addUser.svg";
import Button from "../components/button";
function UsersGrid() {
  const navigate = useNavigate();

  const handleSignup = () => {
    navigate("/signup");
  };

  const handleLogin = () => {
    navigate("/login");
  };

  const handleAbout = () => {
    navigate("/about");
  };

    const handleLogo = () => {
    navigate("/");
  };
  return (
    <div
      className="p-6 min-h-screen bg-cover bg-center bg-no-repeat relative"
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      {/* Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-[#111928] opacity-50 z-0" />

      {/* Header */}
      <header className="absolute top-0 mt-[42px] left-0 w-full p-4 flex justify-between items-center z-10 ">
        <img onClick ={handleLogo} src={logo} alt="Logo" className="w-[166px] h-[36px] ml-[80px] cursor-pointer" />
        <Button onClick={handleAbout} className="w-[101px] h-[41px] mr-[110px]">
          About us
        </Button>
      </header>

      {/* Text */}
      <div className="relative z-10 flex flex-col items-center text-center mt-[200px] px-4">
        <h1 className="relative z-10 text-white text-[60px] leading-[60px] font-extrabold text-center tracking-[-0.01em]">
          WHERE FINANCE MEETS INTELLIGENCE
        </h1>
        <p className="relative z-10 mt-6 text-[#D9DCE0] text-[20px] leading-[150%] font-normal text-center max-w-[720px] mx-auto">
          Welcome to Finlytics, your comprehensive financial companion designed
          to empower you with seamless money management and insightful
          analytics.
        </p>
        <div className="flex gap-4 mt-5">
          <Button
            onClick={handleSignup}
            icon={addUserIcon}
            className="px-6 py-3"
          >
            SIGN-UP
          </Button>

          {/* LOG IN */}
          <button
            onClick={handleLogin}
            className="w-[94px] h-[48px] pt-[3px] pr-[5px] pb-[3px] pl-[5px] border border-white rounded-lg text-white text-[15px] font-normal hover:bg-white hover:text-[#091B6C] transition cursor-pointer"
          >
            LOG IN
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6"></div>
    </div>
  );
}

export default UsersGrid;
