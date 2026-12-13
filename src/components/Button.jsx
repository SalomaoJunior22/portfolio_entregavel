export default function Button({ children, className = '', ...props }) {
  return (
    <button
      type="button"
      className={`cursor-pointer rounded-md bg-teal-700 px-4 py-2 font-medium text-white hover:bg-teal-800 ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
