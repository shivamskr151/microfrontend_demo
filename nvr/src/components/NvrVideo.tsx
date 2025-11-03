function NvrVideo() {
  // Generate 15 video items
  const videos = Array.from({ length: 15 }, (_, i) => ({
    id: i + 1,
    title: `Camera ${i + 1}`,
    status: 'Active',
  }));

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">NVR Video Feed</h1>
        
        {/* 5-column grid with 15 videos (3 rows x 5 columns) */}
        <div className="grid grid-cols-5 gap-2">
          {videos.map((video) => (
            <div key={video.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="relative bg-black aspect-video flex items-center justify-center">
                <div className="absolute inset-0 bg-linear-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-8 h-8 mx-auto mb-1 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                      <svg
                        className="w-4 h-4 text-white ml-0.5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                      </svg>
                    </div>
                    <p className="text-white/60 text-xs">{video.title}</p>
                  </div>
                </div>
                {/* Status indicator */}
                <div className="absolute top-1 right-1">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                </div>
              </div>
              <div className="p-2">
                <h3 className="font-semibold text-gray-800 text-xs truncate">{video.title}</h3>
                <p className="text-xs text-gray-500 mt-0.5">Live</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default NvrVideo;
