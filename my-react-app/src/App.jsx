import { useEffect, useRef, useState } from "react";
import Header from "./components/Header";
import UserGroupSelector from "./components/UserGroupSelector";
import ContentSection from "./components/ContentSection";
import AudioFooter from "./components/AudioFooter";
import Modal from "./components/Modal";

/* Dữ liệu nguyên bản từ file HTML gốc */
const contentData = {
  general: [
    { title: "Nhạc Lofi Dịu Dàng", type: "music", icon: "🎶", duration: "60 phút", category: "Thư viện Âm thanh" },
    { title: "Piano Giấc Mơ", type: "music", icon: "🎹", duration: "45 phút", category: "Thư viện Âm thanh" },
    { title: "Tiếng Mưa Rào", type: "nature", icon: "🌧️", duration: "Không giới hạn", category: "Âm thanh Tự nhiên" },
    { title: "Sóng Biển Êm Đềm", type: "nature", icon: "🌊", duration: "Không giới hạn", category: "Âm thanh Tự nhiên" },
    { title: "ASMR Tiếng Sách Lật", type: "asmr", icon: "📖", duration: "30 phút", category: "Thư viện ASMR" },
    { title: "Truyện Ngủ: Đảo Nguyệt Quang", type: "story", icon: "🌙", duration: "25 phút", category: "Nội dung Giọng đọc" },
    { title: "Thiền Hướng Dẫn: Thư Giãn Toàn Thân", type: "meditation", icon: "🧘‍♀️", duration: "15 phút", category: "Nội dung Giọng đọc" },
  ],
  employee: [
    { title: "Thiền 5 phút xả stress", icon: "⏱️", duration: "5 phút", category: "Thiền Văn Phòng" },
    { title: "ASMR Bàn Phím Dịu Dàng", icon: "⌨️", duration: "20 phút", category: "Âm thanh ASMR văn phòng" },
    { title: "Quản Lý Lo Âu Công Việc", icon: "💼", duration: "10 phút", category: "Thiền Chuyên Sâu" },
  ],
  student: [
    { title: "Truyện Ngủ: Chuyến Tàu Đến Sao Hỏa", icon: "🚀", duration: "35 phút", category: "Truyện Ngủ Hiện Đại" },
    { title: "Lofi/Ambient: Học Bài Cả Ngày", icon: "🎧", duration: "Không giới hạn", category: "Nhạc Chill/Ambient" },
    { title: "3 Bài Tập Thở Ngắn", icon: "🌬️", duration: "3 phút", category: "Thư Giãn Nhanh" },
  ],
  elderly: [
    { title: "Sách Nói: Chuyện Xưa Tích Cũ (Giọng Trung Niên Ấm Áp)", icon: "👵", duration: "40 phút", category: "Truyện Cổ Tích & Sách Nói" },
    { title: "Nhạc Giao Hưởng Nhẹ", icon: "🎻", duration: "60 phút", category: "Nhạc Không Lời Êm Dịu" },
    { title: "Thiền: Giảm Đau Nhức & Cô Đơn", icon: "😌", duration: "15 phút", category: "Thiền & Sức Khỏe" },
  ],
};

export default function App() {
  const [currentUserGroup, setCurrentUserGroup] = useState("employee");
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentContent, setCurrentContent] = useState(null); // {title, icon, durationText}
  const [modal, setModal] = useState({ visible: false, title: "", message: "" });
  const [timerStatus, setTimerStatus] = useState("Trạng thái: Chưa đặt hẹn giờ.");
  const [lullabyStatusText, setLullabyStatusText] = useState("");
  const playbackTimeoutRef = useRef(null);
  const lullabyActiveRef = useRef(false);
  const defaultTimerRef = useRef(30); // minutes

  useEffect(() => {
    // on mount: set default timerSelect value if needed (UI select will use default)
    // cleanup on unmount
    return () => {
      if (playbackTimeoutRef.current) clearTimeout(playbackTimeoutRef.current);
    };
  }, []);

  function showModal(title, message) {
    setModal({ visible: true, title, message });
  }
  function hideModal() {
    setModal({ ...modal, visible: false });
  }

  function playContent(item) {
    setIsPlaying(true);
    lullabyActiveRef.current = false;
    setCurrentContent({
      title: item.title,
      icon: item.icon,
      durationText: `Đang phát | ${item.duration ?? item.durationText ?? "—"}`,
    });
    setLullabyStatusText("");
    showModal("Bắt đầu phát", `Đang phát nội dung: ${item.title}. Tận hưởng giấc ngủ ngon nhé!`);
  }

  function stopPlayback() {
    setIsPlaying(false);
    lullabyActiveRef.current = false;
    if (playbackTimeoutRef.current) {
      clearTimeout(playbackTimeoutRef.current);
      playbackTimeoutRef.current = null;
    }
    setCurrentContent(null);
    setTimerStatus("Trạng thái: Đã tắt hẹn giờ.");
    setLullabyStatusText("");
  }

  function togglePlayback() {
    if (isPlaying) {
      // pause
      setIsPlaying(false);
      showModal("Tạm dừng", `Nội dung ${currentContent?.title || ""} đã tạm dừng.`);
    } else {
      // resume
      if (!currentContent) {
        showModal("Thông báo", "Vui lòng chọn nội dung hoặc bắt đầu Chế độ Ru Ngủ trước.");
        return;
      }
      setIsPlaying(true);
      showModal("Tiếp tục phát", `Đang tiếp tục phát ${currentContent.title}.`);
    }
  }

  function setTimer(minutes) {
    // clear existing
    if (playbackTimeoutRef.current) {
      clearTimeout(playbackTimeoutRef.current);
      playbackTimeoutRef.current = null;
    }

    if (minutes > 0) {
      const ms = minutes * 60 * 1000;
      playbackTimeoutRef.current = setTimeout(() => {
        stopPlayback();
        showModal("Hẹn giờ tắt", `Đã tự động tắt sau ${minutes} phút. Chúc bạn ngủ ngon!`);
      }, ms);
      setTimerStatus(`Trạng thái: Sẽ tự động tắt sau ${minutes} phút.`);
      showModal("Hẹn giờ thành công", `Hẹn giờ tắt được đặt thành công sau ${minutes} phút.`);
    } else {
      setTimerStatus("Trạng thái: Chưa đặt hẹn giờ.");
      showModal("Hẹn giờ tắt", "Đã hủy hẹn giờ tắt.");
    }
  }

  function startLullaby() {
    lullabyActiveRef.current = true;
    setIsPlaying(true);
    setLullabyStatusText("Đang Ru Ngủ: Bắt đầu...");

    const routine = [
      { title: "Nhạc Lofi Dịu Dàng", icon: "🎶", duration: "15 phút" },
      { title: "Thiền Hướng Dẫn: Thư Giãn Toàn Thân", icon: "🧘‍♀️", duration: "15 phút" },
      { title: "Tiếng Mưa Rào (Âm thanh nền)", icon: "🌧️", duration: "Không giới hạn" },
    ];

    let step = 0;

    // always set default 30 minutes timer when starting lullaby
    defaultTimerRef.current = 30;
    setTimer(30);

    showModal("Chế độ Ru Ngủ Bắt Đầu", "Ru Ngủ Thông minh được kích hoạt! Tự động đặt hẹn giờ 30 phút.");

    const run = () => {
      if (!lullabyActiveRef.current) return;
      if (step < routine.length) {
        const item = routine[step];
        setCurrentContent({
          title: item.title,
          icon: item.icon,
          durationText: "Đang Ru Ngủ...",
        });
        setLullabyStatusText(`Đang Ru Ngủ: Bước ${step + 1}/${routine.length} - ${item.title}`);
        step++;
        // simulate 15 phút with 15s (same as original)
        const nextTime = (item.duration.includes("Không giới hạn") && step === routine.length) ? Infinity : 15000;
        if (nextTime !== Infinity) {
          playbackTimeoutRef.current = setTimeout(run, nextTime);
        } else {
          // last step is background sound, leave it running until timer
          setLullabyStatusText(`Đang Ru Ngủ: Bước cuối (Âm thanh nền - ${item.title}). Chờ Timer tắt.`);
        }
      }
    };

    run();
  }

  function changeGroup(newGroup) {
    if (newGroup === currentUserGroup) return;
    setCurrentUserGroup(newGroup);
    // when changing to elderly, we want large text class: handled in main render
    // stop current lullaby if active? We'll not auto-stop; keep behavior same as original (playback unaffected)
  }

  return (
    <div className={currentUserGroup === "elderly" ? "p-4 pb-28 md:p-8 large-text bg-[#100c25] min-h-screen text-[#e0e0e0]" : "p-4 pb-28 md:p-8 bg-[#100c25] min-h-screen text-[#e0e0e0]"}>
      <div className="max-w-4xl mx-auto">
        <Header />

        <UserGroupSelector currentGroup={currentUserGroup} onChange={changeGroup} />

        <main id="appContent">
          <ContentSection group={currentUserGroup} contentData={contentData} onPlay={playContent} />

          {/* Lullaby / Timer block */}
          <section className="mb-10 p-6 bg-[#211c3d] rounded-xl shadow-2xl border border-[#a78bfa]/30">
            <div className="flex items-center gap-3 mb-4">
              <svg className="w-6 h-6" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2a4 4 0 0 0-4 4 4 4 0 0 0 4 4 4 4 0 0 0 4-4 4 4 0 0 0-4-4z"></path>
                <path d="M18.36 17.36A9 9 0 1 1 5.64 5.64"></path>
                <path d="M5.64 17.36A9 9 0 1 0 18.36 5.64"></path>
              </svg>
              <h2 className="text-2xl font-bold text-[#a78bfa]">🌙 Chế độ "Ru Ngủ" Thông minh</h2>
            </div>

            <p className="text-[#b8b8b8] mb-4">Lộ trình được thiết kế sẵn để đưa bạn vào giấc ngủ nhanh nhất.</p>

            <div className="flex flex-col md:flex-row gap-4 mb-4">
              <div className="flex-1 p-3 bg-[#100c25] rounded-lg text-lg border border-[#a78bfa]/20">
                ✨ Gồm: Nhạc Lofi &gt; Thiền Toàn Thân &gt; Tiếng Mưa Rào
              </div>
              <button onClick={startLullaby} className="w-full md:w-auto p-3 bg-[#a78bfa] text-white rounded-lg font-semibold hover:opacity-90 transition">
                Bắt Đầu Ru Ngủ
              </button>
            </div>

            {/* Timer */}
            <div className="mt-4">
              <label htmlFor="timerSelect" className="block text-[#e0e0e0] mb-2">Hẹn giờ tắt thông minh:</label>
              <div className="flex gap-3">
                <select id="timerSelect" defaultValue={30} onChange={(e) => setTimer(Number(e.target.value))} className="flex-1 bg-[#100c25] p-3 rounded-lg border border-[#b8b8b8]/30 focus:border-[#a78bfa] focus:ring focus:ring-[#a78bfa]/50">
                  <option value="0">Tắt (Không hẹn giờ)</option>
                  <option value="15">15 phút</option>
                  <option value="30">30 phút (Đề xuất)</option>
                  <option value="45">45 phút</option>
                  <option value="60">60 phút</option>
                </select>
                <button onClick={() => {
                  const sel = document.getElementById("timerSelect");
                  setTimer(Number(sel.value));
                }} className="p-3 bg-[#211c3d] text-[#e0e0e0] rounded-lg hover:bg-opacity-80 transition border border-[#b8b8b8]/30">
                  Đặt
                </button>
              </div>
              <p id="timerStatus" className="mt-2 text-sm text-[#b8b8b8]">{timerStatus}</p>
            </div>
          </section>

          {/* General library rendered inside ContentSection already */}

        </main>
      </div>

      <AudioFooter
        currentContent={currentContent}
        isPlaying={isPlaying}
        onToggle={togglePlayback}
        onStop={stopPlayback}
        lullabyStatusText={lullabyStatusText}
      />

      <Modal visible={modal.visible} title={modal.title} message={modal.message} onClose={hideModal} />
    </div>
  );
}
