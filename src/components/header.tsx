
import { useNavigate } from 'react-router-dom';
import logo from "../assets/LogoBlue.svg";
import Button from "../components/button";

const Header = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate('/login');
  };

  return (
    <header className="flex flex-col sm:flex-row justify-between items-center px-4 sm:px-6 py-3 bg-white shadow rounded-xl ">
      <img src={logo} alt="Finlytics Logo" className="h-8 w-auto mb-2 sm:mb-0" />
      <Button
        onClick={handleLogin}
        className="text-sm bg-blue-900 text-white px-4 py-2 rounded-lg hover:bg-blue-800 transition sm:text-base sm:px-6 sm:py-2"
      >
        Login
      </Button>
    </header>
  );
};

export default Header;
