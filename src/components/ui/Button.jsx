export default function Button({ children, variant: variantProps, className }) {
  const variant = {
    primary: "!bg-transparent text-green-500",
    outline: "bg-transparent",
    secondary: "!bg-green-500 rounded-lg text-white",
  };
  return (
    <button
      className={`py-2 px-4 bg-gray-100 hover:opacity-50 transition-all cursor-pointer active:opacity-20 focus:outline-red-500 ${variant[variantProps]} ${className}`}
    >
      {children}
    </button>
  );
}
