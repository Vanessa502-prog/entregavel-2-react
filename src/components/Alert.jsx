function Alert({ variant = "success", children }) {
  const variants = {
    success: "bg-green-100 text-green-900 border-green-400",
    error: "bg-red-100 text-red-900 border-red-400",
    warning: "bg-yellow-100 text-yellow-900 border-yellow-400",
  };

  return (
    <div
      role="alert"
      className={`border-l-4 p-4 rounded text-sm font-medium ${variants[variant] || variants.success}`}
    >
      {children}
    </div>
  );
}

export default Alert;