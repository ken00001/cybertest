export default function Modal({ isOpen, onClose, title, message, type = 'success', showIcon = true }) {
  if (!isOpen) return null;

  const iconColors = {
    success: 'text-green-500',
    error: 'text-red-500',
    info: 'text-blue-500',
  };

  const iconBgColors = {
    success: 'bg-green-100',
    error: 'bg-red-100',
    info: 'bg-blue-100',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4 p-6">
        {showIcon && (
          <div className="flex justify-center mb-4">
            <div className={`w-16 h-16 rounded-full ${iconBgColors[type]} flex items-center justify-center`}>
              {type === 'success' && (
                <svg
                  className={`w-10 h-10 ${iconColors[type]}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              )}
              {type === 'error' && (
                <svg
                  className={`w-10 h-10 ${iconColors[type]}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              )}
              {type === 'info' && (
                <svg
                  className={`w-10 h-10 ${iconColors[type]}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              )}
            </div>
          </div>
        )}
        
        {title && (
          <h3 className="text-xl font-bold text-center text-gray-900 mb-2">
            {title}
          </h3>
        )}
        
        {message && (
          <p className="text-sm text-gray-600 text-center mb-4">
            {message}
          </p>
        )}
        
        <div className="flex justify-center">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors duration-200 font-medium"
          >
            OK
          </button>
        </div>
      </div>
    </div>
  );
}
