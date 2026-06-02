# 🔐 Hướng Dẫn Đăng Nhập & Đăng Ký

## ✅ Tài Khoản Demo (Không cần Server)

Website hiện đang sử dụng **Demo Mode** - tất cả dữ liệu tài khoản được lưu trữ trên localStorage của trình duyệt.

### 📝 Tài Khoản Demo Mặc Định:
```
👤 Tên đăng nhập: admin
🔑 Mật khẩu: 123456
```

### 🚀 Cách Sử Dụng:

#### **Đăng Nhập:**
1. Vào trang `loginregister/login.html`
2. Nhập:
   - Tên đăng nhập: `admin`
   - Mật khẩu: `123456`
3. Nhấn "Đăng nhập"
4. Sẽ chuyển tới trang chủ

#### **Đăng Ký Tài Khoản Mới:**
1. Vào trang `loginregister/register.html`
2. Nhập thông tin:
   - Tên người dùng (unique)
   - Email (unique)
   - Mật khẩu (tối thiểu 6 ký tự)
   - Xác nhận mật khẩu
3. Nhấn "Đăng ký"
4. Sẽ được chuyển về login

---

## 💾 Dữ Liệu Lưu Trữ

- **Vị trí:** Browser's `localStorage`
- **Key:** `demo_users` (JSON object)
- **Cấu trúc:**
```json
{
  "admin": {
    "username": "admin",
    "password": "123456",
    "email": "admin@bookstore.local",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

---

## 🔄 Khi Server Khả Dụng

Nếu bạn kết nối tới API server thực:

1. **Sửa endpoint** trong `script.js` & `register.js`:
   ```javascript
   // Thay: https://banhngot.fitlhu.com/api/auth/login
   // Bằng: https://your-actual-server.com/api/auth/login
   ```

2. **Loại bỏ demo mode** (tùy chọn):
   - Nếu server hoạt động, API sẽ được ưu tiên
   - Demo mode sẽ là fallback

---

## 🛠️ Troubleshooting

| Vấn đề | Giải Pháp |
|--------|---------|
| Không thể đăng nhập | Kiểm tra username/password, dùng `admin/123456` |
| Thông báo lỗi server | Đây là bình thường, dùng demo mode |
| Muốn xóa tất cả tài khoản | Mở DevTools → Storage → localStorage → xóa `demo_users` |
| Quên mật khẩu | Dùng trang Quên mật khẩu (forgot.html) - có OTP demo |

---

## 📱 Demo Mode Features

✅ Tạo tài khoản bằng localStorage
✅ Validation (email, password strength)
✅ Phát hiện duplicate username/email
✅ Lưu trữ token & user info
✅ Auto logout (khi đóng browser)
✅ Fallback API (nếu có server)

---

**Phiên bản:** Demo 1.0
**Cập nhật:** 2024-06-02
