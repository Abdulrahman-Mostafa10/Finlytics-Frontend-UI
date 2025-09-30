// Button.tsx
import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: string; // optional image
  className?: string; // pass custom styles like width/height/padding
}

function Button({ onClick, children, icon, className, ...rest }: ButtonProps) {
  const baseStyles =
    "flex items-center justify-center gap-2 bg-[#091B6C] hover:bg-blue-900 text-white text-base font-medium rounded-lg transition cursor-pointer";

  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${className || ""}`}
      {...rest}
    >
      {icon && <img src={icon} alt="icon" className="w-5 h-5" />}
      {children}
    </button>
  );
}

export default Button;
