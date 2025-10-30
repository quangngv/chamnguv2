export default function UserGroupSelector({ currentGroup, onChange }) {
  const groups = [
    { key: "employee", label: "💼 Nhân viên (Stress & Áp lực)" },
    { key: "student", label: "📚 Sinh viên (Lệch giờ & Mạng xã hội)" },
    { key: "elderly", label: "👴 Người già (Cô đơn & Đau nhức)" },
  ];

  return (
    <div className="mb-10 p-5 bg-[#211c3d] rounded-xl shadow-2xl">
      <h2 className="text-xl font-bold mb-2 text-[#e0e0e0]">
        1. Chọn Nhóm Người Dùng của Bạn
      </h2>
      <p className="text-sm text-[#b8b8b8] mb-4 border-b border-[#b8b8b8]/20 pb-2">
        Các tính năng (Thiền, Truyện Ngủ, Nhạc) sẽ được điều chỉnh tối ưu theo lựa chọn này.
      </p>

      <div className="flex flex-col md:flex-row gap-4" id="userGroupSelector">
        {groups.map((g) => {
          const active = currentGroup === g.key;
          return (
            <button
              key={g.key}
              data-group={g.key}
              onClick={() => onChange(g.key)}
              className={
                (active
                  ? "bg-[#a78bfa] text-white shadow-lg border-[#a78bfa]"
                  : "bg-[#211c3d] text-[#b8b8b8] hover:bg-opacity-80 border-[#a78bfa]/50") +
                " p-3 flex-1 text-center rounded-lg transition duration-300 cursor-pointer border-2"
              }
            >
              {g.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
