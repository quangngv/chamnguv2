import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // Đúng!

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      // Cấu hình Babel (nơi bạn đặt react-compiler)
      babel: {
        // !!! CHỈ SỬ DỤNG CÁC PLUGIN BABEL TẠI ĐÂY !!!
        plugins: [
          // 1. Phải chạy đầu tiên để phân tích code React
          ['babel-plugin-react-compiler'],
        ],
      },
    }),
    // 2. Thêm Tailwind CSS như một plugin Vite riêng biệt
    tailwindcss(),
  ],
})