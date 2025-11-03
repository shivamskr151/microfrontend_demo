function CmmBoard() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">CMM Board</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Video Section */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Video Feed</h2>
            <div className="relative bg-black rounded-lg overflow-hidden aspect-video flex items-center justify-center">
              {/* Video placeholder */}
              <div className="absolute inset-0 bg-linear-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-4 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                    <svg
                      className="w-10 h-10 text-white ml-1"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                    </svg>
                  </div>
                  <p className="text-white/60 text-sm">Video Feed</p>
                </div>
              </div>
              
              {/* Video controls overlay */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2">
                <div className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden">
                  <div className="h-full bg-red-500 w-1/3 rounded-full"></div>
                </div>
                <div className="flex gap-2">
                  <button className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/30 transition">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 100 2h6a1 1 0 100-2H7z" />
                    </svg>
                  </button>
                  <button className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/30 transition">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.984 5.984 0 01-1.757 4.243 1 1 0 01-1.415-1.415A3.984 3.984 0 0013 10a3.983 3.983 0 00-1.172-2.828 1 1 0 010-1.415z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
            
            {/* Video info */}
            <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
              <div>
                <span className="font-medium">Status:</span> <span className="text-green-600">Active</span>
              </div>
              <div>
                <span className="font-medium">Quality:</span> <span>1080p</span>
              </div>
            </div>
          </div>

          {/* Joystick Section */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Control Joystick</h2>
            
            <div className="flex flex-col items-center justify-center space-y-6">
              {/* Main Joystick */}
              <div className="relative">
                {/* Outer circle */}
                <div className="w-64 h-64 rounded-full border-4 border-gray-300 bg-gray-100 flex items-center justify-center shadow-inner">
                  {/* Inner circle for joystick */}
                  <div className="w-32 h-32 rounded-full bg-linear-to-br from-blue-400 to-blue-600 shadow-lg relative cursor-pointer hover:shadow-xl transition-shadow">
                    {/* Joystick grip */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-24 h-24 rounded-full bg-linear-to-br from-blue-500 to-blue-700 shadow-md"></div>
                      {/* Center dot */}
                      <div className="absolute w-4 h-4 rounded-full bg-blue-800"></div>
                    </div>
                    
                    {/* Direction indicators */}
                    <div className="absolute top-2 left-1/2 transform -translate-x-1/2">
                      <div className="w-0 h-0 border-l-4 border-r-4 border-b-8 border-transparent border-b-gray-600"></div>
                    </div>
                    <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2">
                      <div className="w-0 h-0 border-l-4 border-r-4 border-t-8 border-transparent border-t-gray-600"></div>
                    </div>
                    <div className="absolute left-2 top-1/2 transform -translate-y-1/2">
                      <div className="w-0 h-0 border-t-4 border-b-4 border-r-8 border-transparent border-r-gray-600"></div>
                    </div>
                    <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
                      <div className="w-0 h-0 border-t-4 border-b-4 border-l-8 border-transparent border-l-gray-600"></div>
                    </div>
                  </div>
                </div>
                
                {/* Joystick position indicator */}
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-center">
                  <p className="text-xs text-gray-500">Position: Center</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 mt-8">
                <button className="w-16 h-16 rounded-full bg-red-500 hover:bg-red-600 text-white font-bold shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
                  A
                </button>
                <button className="w-16 h-16 rounded-full bg-blue-500 hover:bg-blue-600 text-white font-bold shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
                  B
                </button>
                <button className="w-16 h-16 rounded-full bg-green-500 hover:bg-green-600 text-white font-bold shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
                  X
                </button>
                <button className="w-16 h-16 rounded-full bg-yellow-500 hover:bg-yellow-600 text-white font-bold shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
                  Y
                </button>
              </div>

              {/* Control Info */}
              <div className="w-full mt-4 pt-4 border-t border-gray-200">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="text-center">
                    <div className="text-gray-500">X-Axis</div>
                    <div className="text-gray-900 font-semibold">0</div>
                  </div>
                  <div className="text-center">
                    <div className="text-gray-500">Y-Axis</div>
                    <div className="text-gray-900 font-semibold">0</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CmmBoard;
