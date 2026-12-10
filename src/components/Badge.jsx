function Badge({ children, variant = "primary" }) {
  const variants = {
    primary: "bg-blue-100 text-blue-800",
    success: "bg-green-100 text-green-800",
    warning: "bg-yellow-100 text-yellow-800",
  };

  return (
    <span
      className={`inline-block px-2.5 py-0.5 text-xs font-semibold rounded-full ${variants[variant] || variants.primary}`}
    >
      {children}
    </span>
  );
}

export default Badge;