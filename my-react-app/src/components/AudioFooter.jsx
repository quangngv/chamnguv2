export default function AudioFooter({
  currentContent,
  isPlaying,
  onToggle,
  onStop,
  lullabyStatusText
}) {
  return (
    <footer className="fixed bottom-0 left-0 right-0 w-full p-4 bg-[#211c3d] border-t border-[#a78bfa]/30 shadow-[0_-5px_20px_rgba(0,0,0,0.5)] z-10">
      <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span id="currentIcon" className="text-3xl">{currentContent?.icon || "😴"}</span>
          <div>
            <p id="currentTitle" className="text-lg font-semibold truncate max-w-[200px] md:max-w-full text-[#e0e0e0]">
              {currentContent?.title || "Chưa có nội dung đang phát"}
            </p>
            <p id="currentDuration" className="text-sm text-[#b8b8b8]">{currentContent?.durationText || "00:00 / 00:00"}</p>
          </div>
        </div>

        <button
          id="playPauseBtn"
          onClick={onToggle}
          className="bg-[#a78bfa] text-white p-4 rounded-full w-14 h-14 flex items-center justify-center shadow-lg transition duration-150 hover:scale-105"
        >
          {isPlaying ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
          )}
        </button>

        <button onClick={onStop} className="text-[#b8b8b8] hover:text-[#a78bfa] transition">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="6" y="6" width="12" height="12" rx="2" ry="2"></rect></svg>
        </button>
      </div>
      {lullabyStatusText ? (
        <p id="lullabyStatus" className="text-center text-sm mt-2 text-[#b8b8b8]">{lullabyStatusText}</p>
      ) : null}
    </footer>
  );
}
