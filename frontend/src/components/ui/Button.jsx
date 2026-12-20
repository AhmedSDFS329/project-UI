const variants = {
  primary: 'bg-brandAccent text-brandBg hover:opacity-90',
  secondary: 'border border-slate-600 text-brandText hover:bg-slate-800',
  danger: 'bg-red-700 text-[#ffffff] hover:bg-red-800',
}

export default function Button({
  children,
  variant = 'primary',
  type = 'button',
  className = '',
  ...props
}) {
  return (
    <button
      type={type}
      className={`rounded-lg px-4 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brandAccent disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
