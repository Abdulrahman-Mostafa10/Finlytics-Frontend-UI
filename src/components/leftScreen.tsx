import bgImage from "../assets/background.png";
import logo from "../assets/logo.svg";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function SplitPage() {

    const navigate = useNavigate();
    const handleLogo = () => {
    navigate("/");
  };

  return (
    <div className="flex h-screen w-screen">
      {/* background image */}
      <div
        className="flex flex-col bg-center bg-cover"
        style={{
          backgroundImage: `url(${bgImage})`,
          width: "50%",
        }}
      >
        {/*logo */}
        <div className="flex items-center justify-center h-screen">
          <img onClick ={handleLogo} src={logo} alt="Logo" className="w-[25%] h-auto cursor-pointer" />
        </div>
        <div className="flex justify-center gap-[30px] p-4 text-black">
          <Link to="/reset" className="hover:text-blue-500 transition">
            About
          </Link>
          <Link to="/verify" className="hover:text-blue-500 transition">
            Privacy
          </Link>
          <Link to="/terms" className="hover:text-blue-500 transition">
            Terms of use
          </Link>
          <Link to="/FAQ" className="hover:text-blue-500 transition">
            FAQ
          </Link>
        </div>
      </div>
      {/* right side */}
    </div>
  );
}

export default SplitPage;
