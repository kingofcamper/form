const Button = ({ children, disabled, onClick, variant = "primary" }) => {
  const variants = {
    primary: "bg-[#FFCE22] disabled:bg-[#FFD84D] text-gray-800",
    secondary: "bg-gray-200 hover:bg-gray-300 text-gray-800",
  };

  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className={`w-full cursor-pointer disabled:cursor-not-allowed font-medium py-3.5 px-4 rounded-lg transition-colors duration-200 ${variants[variant]}`}
    >
      {children}
    </button>
  );
};

export default Button;
