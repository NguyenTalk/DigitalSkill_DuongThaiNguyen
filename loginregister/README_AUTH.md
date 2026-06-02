# 🔐 Login & Registration Guide

## ✅ Demo Account (No Server Required)

The website is currently using **Demo Mode** - all account data is stored in the browser's localStorage.

### 📝 Default Demo Account:
```
👤 Username: admin
🔑 Password: 123456
```

### 🚀 How to Use:

#### **Login:**
1. Go to `loginregister/login.html`
2. Enter:
   - Username: `admin`
   - Password: `123456`
3. Click "Login"
4. Will redirect to home page

#### **Create New Account:**
1. Go to `loginregister/register.html`
2. Enter information:
   - Username (unique)
   - Email (unique)
   - Password (minimum 6 characters)
   - Confirm password
3. Click "Register"
4. Will redirect to login page

---

## 💾 Data Storage

- **Location:** Browser's `localStorage`
- **Key:** `demo_users` (JSON object)
- **Structure:**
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

## 🔄 When Server is Available

If you connect to a real API server:

1. **Update endpoint** in `script.js` & `register.js`:
   ```javascript
   // Replace: https://banhngot.fitlhu.com/api/auth/login
   // With: https://your-actual-server.com/api/auth/login
   ```

2. **Remove demo mode** (optional):
   - If server is active, API will be prioritized
   - Demo mode will be fallback

---

## 🛠️ Troubleshooting

| Issue | Solution |
|--------|----------|
| Cannot login | Check username/password, use `admin/123456` |
| Server error message | This is normal, use demo mode |
| Want to delete all accounts | Open DevTools → Storage → localStorage → delete `demo_users` |
| Forgot password | Use Forgot Password page (forgot.html) - has demo OTP |

---

## 📱 Demo Mode Features

✅ Create account using localStorage
✅ Validation (email, password strength)
✅ Detect duplicate username/email
✅ Save token & user info
✅ Auto logout (when closing browser)
✅ Fallback API (if server available)

---

**Version:** Demo 1.0
**Updated:** 2024-06-02
