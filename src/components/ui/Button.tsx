import React from "react";

type ButtonProps = {
  children: React.ReactNode;
  className?: string;
};

const Button = ({ children, className }: ButtonProps) => {
  return <button type="button" className={className}>{children}</button>;
};

export default Button;
