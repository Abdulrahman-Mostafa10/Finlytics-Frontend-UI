import React from "react";
import Header from "./profileHeader";
import Footer from "./footer";
import bgImage from "../assets/PbackGround.png";


type Props = {
  bandHeightClassName?: string; 
  children?: React.ReactNode;
};

const ScreenBackground: React.FC<Props> = ({
  bandHeightClassName = "h-40 sm:h-2 md:h-60",
  children,
}) => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      {/* Top band that uses your existing image */}
      <div
        className={`w-full ${bandHeightClassName} bg-no-repeat bg-cover bg-center`}
        style={{ backgroundImage: `url(${bgImage})` }}
      />

      {children ? <main className="flex-1">{children}</main> : <div className="flex-1" />}

      <Footer />
    </div>
  );
};

export default ScreenBackground;
