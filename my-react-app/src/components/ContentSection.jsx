// Hiển thị nội dung chuyên biệt và thư viện chung
export default function ContentSection({ group, contentData, onPlay }) {
  const titles = {
    employee: "Nội dung chuyên biệt cho Nhân viên",
    student: "Nội dung chuyên biệt cho Sinh viên",
    elderly: "Nội dung chuyên biệt cho Người già",
  };

  // Nếu chưa chọn nhóm hoặc dữ liệu chưa sẵn sàng
  if (!group || !contentData || !contentData[group]) {
    return (
      <div className="text-center text-gray-400 mt-10 italic">
        🌙 Vui lòng chọn nhóm người dùng để xem nội dung chuyên biệt...
      </div>
    );
  }

  return (
    <>
      {/* --- Phần nội dung chuyên biệt --- */}
      <section className="mb-10">
        <div className="flex items-center gap-3 mb-4">
          <svg
            className="w-6 h-6"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#a78bfa"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="16" y1="13" x2="8" y2="13"></line>
            <line x1="16" y1="17" x2="8" y2="17"></line>
            <polyline points="10 9 9 9 8 9"></polyline>
          </svg>
          <h2
            id="customContentTitle"
            className="text-2xl font-bold text-[#a78bfa]"
          >
            {titles[group] || "Nội dung chuyên biệt"}
          </h2>
        </div>

        <div
          id="customContentList"
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {contentData[group]?.map((item) => (
            <div
              key={item.title}
              className="bg-[#211c3d] p-4 rounded-xl shadow-lg transition duration-300 transform hover:scale-[1.02] flex items-center justify-between content-card border border-transparent"
            >
              <div className="flex items-center gap-4">
                <span className="text-4xl">{item.icon}</span>
                <div>
                  <p className="text-lg font-semibold text-[#e0e0e0]">
                    {item.title}
                  </p>
                  <p className="text-sm text-[#b8b8b8]">
                    {item.category} | {item.duration}
                  </p>
                </div>
              </div>
              <button
                className="text-[#a78bfa] hover:text-white transition p-2 rounded-full"
                onClick={() => onPlay(item)}
                aria-label={`Play ${item.title}`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polygon points="5 3 19 12 5 21 5 3"></polygon>
                </svg>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* --- Phần thư viện chung --- */}
      <section className="mb-10">
        <div className="flex items-center gap-3 mb-4">
          <svg
            className="w-6 h-6"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#a78bfa"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M15.5 2H9.5L5 6.5V20.5A1.5 1.5 0 0 0 6.5 22h11a1.5 1.5 0 0 0 1.5-1.5V6.5L15.5 2z"></path>
            <path d="M10 16s.5-2 2-2 2 2 2 2"></path>
            <path d="M12 10a.1.1 0 0 0 .1-.1.1.1 0 0 0-.1-.1"></path>
          </svg>
          <h2 className="text-2xl font-bold text-[#a78bfa]">
            🎧 Thư viện & 🎙️ Giọng đọc chung
          </h2>
        </div>

        <div
          id="generalContentList"
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {contentData.general?.map((item) => (
            <div
              key={item.title}
              className="bg-[#211c3d] p-4 rounded-xl shadow-lg transition duration-300 transform hover:scale-[1.02] flex items-center justify-between content-card border border-transparent"
            >
              <div className="flex items-center gap-4">
                <span className="text-4xl">{item.icon}</span>
                <div>
                  <p className="text-lg font-semibold text-[#e0e0e0]">
                    {item.title}
                  </p>
                  <p className="text-sm text-[#b8b8b8]">
                    {item.category} | {item.duration}
                  </p>
                </div>
              </div>
              <button
                className="text-[#a78bfa] hover:text-white transition p-2 rounded-full"
                onClick={() => onPlay(item)}
                aria-label={`Play ${item.title}`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polygon points="5 3 19 12 5 21 5 3"></polygon>
                </svg>
              </button>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
