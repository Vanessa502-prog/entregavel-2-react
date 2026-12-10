function Button({ children, variant = "primary", onClick }) {
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    danger: "bg-red-600 text-white hover:bg-red-700",
    secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",
  };

  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded font-medium transition ${variants[variant] || variants.primary}`}
    >
      {children}
    </button>
  );
}

export default Button;