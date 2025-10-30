export default function Modal({ visible, title, message, onClose }) {
  if (!visible) return null;

  return (
    <div className="fixed inset-0 bg-black/70 z-20 flex items-center justify-center p-4">
      <div className="bg-[#211c3d] p-6 rounded-xl shadow-2xl max-w-sm w-full border border-[#a78bfa]/50">
        <h3 className="text-xl font-bold mb-3 text-[#a78bfa]">{title}</h3>
        <p className="text-[#e0e0e0] mb-4">{message}</p>
        <button onClick={onClose} className="w-full py-2 bg-[#a78bfa] text-white rounded-lg hover:opacity-90 transition">
          Đóng
        </button>
      </div>
    </div>
  );
}
