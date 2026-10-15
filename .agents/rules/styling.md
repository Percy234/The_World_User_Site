---
description: Quy định nghiêm ngặt về thiết kế giao diện (cấm gradient và cấm bo góc)
globs: ["**/*.{jsx,tsx,js,ts,css,scss,html}"]
---

# Quy tắc thiết kế UI bắt buộc cho AI

## 1. CẤM TUYỆT ĐỐI DÙNG MÀU GRADIENT
- Tuyệt đối KHÔNG sử dụng màu gradient trong toàn bộ dự án (`linear-gradient`, `radial-gradient`, `bgGradient`, v.v.).
- Mọi background, text hay border đều phải dùng màu phẳng, màu đơn sắc (solid colors).

## 2. LỆNH CẤM BO GÓC
- Tuyệt đối KHÔNG bo góc cho bất kỳ thành phần nào (Cards, Buttons, Inputs, Panels, Modals, Headers, Footers, v.v.).
- Tất cả các thành phần phải dùng góc vuông sắc cạnh:
  - `border-radius: 0;` (hoặc `!important` nếu cần ghi đè)
  - `borderRadius="none"` hoặc `borderRadius={0}` trong Chakra UI
  - `rounded-none` trong TailwindCSS
