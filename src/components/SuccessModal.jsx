import { useEffect } from 'react'
import { CheckCircle2 } from 'lucide-react'

const SuccessModal = ({ isOpen, message, onClose }) => {
  // Close modal when clicking outside or pressing Escape
  useEffect(() => {
    const handleEscapeKey = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }

    // Add event listeners
    if (isOpen) {
      document.addEventListener('keydown', handleEscapeKey)
      document.body.style.overflow = 'hidden' // Prevent scrolling when modal is open
    }

    // Clean up event listeners
    return () => {
      document.removeEventListener('keydown', handleEscapeKey)
      document.body.style.overflow = 'auto' // Re-enable scrolling when modal is closed
    }
  }, [isOpen, onClose])

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div
        className="bg-white rounded-lg shadow-xl p-6 max-w-sm w-full mx-4 z-10"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking on the modal itself
      >
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <CheckCircle2 className="h-10 w-10 text-green-600" />
          </div>
          
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Success!
          </h3>
          
          <p className="text-gray-600">
            {message || 'Task added successfully!'}
          </p>
          
          <button
            onClick={onClose}
            className="mt-6 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-md"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  )
}

export default SuccessModal