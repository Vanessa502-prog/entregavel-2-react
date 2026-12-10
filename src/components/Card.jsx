function Card({ title, children }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-5 space-y-3">
      {title && <h2 className="text-lg font-bold text-gray-900">{title}</h2>}
      <div>{children}</div>
    </div>
  );
}

export default Card;