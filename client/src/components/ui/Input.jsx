export default function Input({ label, error, className = '', required = false, ...props }) {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label className="block text-sm font-medium mb-1 ml-1.5">
          {label}
          {required && <span className="text-danger ml-1">*</span>}
        </label>
      )}
      <input 
        className={`
          w-full px-4 py-3 rounded-full
          bg-gradient-to-r from-[#DEDEDE] to-[#F2F2F200] bg-[#FAFAFA] border-0
          shadow-[inset_2px_2px_4px_rgba(0,0,0,0.25),inset_-2px_-2px_4px_rgba(255,255,255,0.9)]
          text-black placeholder-gray-400
          focus:outline-none focus:ring-2 focus:ring-primary
          disabled:opacity-50 disabled:cursor-not-allowed
          transition-all duration-200 ease-in-out
          ${error ? 'ring-2 ring-danger' : ''}
        `}
        {...props}
      />
      {error && (
        <p className="mt-1 ml-1.5 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
