# AI Design & Styling Rules

## 1. CẤM TUYỆT ĐỐI DÙNG MÀU GRADIENT (STRICTLY FORBID GRADIENTS)
- **Tuyệt đối KHÔNG sử dụng màu gradient** ở bất kỳ đâu trong toàn bộ giao diện (bao gồm `linear-gradient`, `radial-gradient`, `conic-gradient`, thuộc tính `bgGradient` trong Chakra UI, CSS thuần hay TailwindCSS).
- Tất cả màu nền, màu chữ, viền đều phải sử dụng **màu đơn sắc (solid colors)** chuẩn mực, dứt khoát và nhất quán theo tông màu chủ đạo.

## 2. LỆNH CẤM BO GÓC (STRICTLY FORBID ROUNDED CORNERS)
- **Tuyệt đối KHÔNG bo góc** cho các thành phần giao diện (Cards, Containers, Buttons, Badges, Inputs, Modals, Navbar, Footer, Banners, v.v.).
- Tất cả các khối, khung viền, thẻ nội dung phải giữ **góc vuông sắc nét**:
  - CSS: `border-radius: 0;`
  - Chakra UI: `borderRadius="none"` hoặc `borderRadius={0}`
  - TailwindCSS: `rounded-none`
