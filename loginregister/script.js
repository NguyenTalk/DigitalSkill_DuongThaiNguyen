// ========================================
// LOGIN SCRIPT - DEMO MODE
// ========================================

// Initialize demo accounts on page load
window.addEventListener('DOMContentLoaded', function() {
  initializeDemoAccounts();
  setupLoginForm();
  setupPasswordToggle();
});

// 1️⃣ Initialize Demo Accounts
function initializeDemoAccounts() {
  const existingUsers = localStorage.getItem('demo_users');
  
  if (!existingUsers) {
    const defaultUsers = {
      admin: {
        username: 'admin',
        email: 'admin@bookstore.local',
        password: '123456'
      }
    };
    localStorage.setItem('demo_users', JSON.stringify(defaultUsers));
    console.log('✅ Demo accounts initialized');
  }
}

// 2️⃣ Setup Login Form
function setupLoginForm() {
  const form = document.getElementById('loginForm');
  
  if (!form) {
    console.error('❌ loginForm not found');
    return;
  }
  
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    handleLogin();
  });
}

// 3️⃣ Setup Password Toggle
function setupPasswordToggle() {
  const toggle = document.getElementById('togglePassword');
  const passwordInput = document.getElementById('password');
  
  if (!toggle || !passwordInput) return;
  
  toggle.addEventListener('click', function() {
    const isPassword = passwordInput.type === 'password';
    passwordInput.type = isPassword ? 'text' : 'password';
    toggle.textContent = isPassword ? '🙈' : '👁';
  });
}

// 4️⃣ Main Login Handler
function handleLogin() {
  const usernameInput = document.getElementById('username');
  const passwordInput = document.getElementById('password');
  const messageEl = document.getElementById('message');
  
  if (!usernameInput || !passwordInput || !messageEl) {
    console.error('❌ Form elements not found');
    return;
  }
  
  const username = usernameInput.value.trim();
  const password = passwordInput.value.trim();
  
  // Validate input
  if (!username || !password) {
    showError(messageEl, '❌ Vui lòng nhập đầy đủ thông tin!');
    return;
  }
  
  messageEl.textContent = '⏳ Đang xử lý...';
  messageEl.className = '';
  
  // Simulate small delay for better UX
  setTimeout(() => {
    attemptLogin(username, password, messageEl);
  }, 500);
}

// 5️⃣ Attempt Login
function attemptLogin(username, password, messageEl) {
  try {
    // Get demo users from localStorage
    const usersJson = localStorage.getItem('demo_users');
    const users = usersJson ? JSON.parse(usersJson) : {};
    
    // Check if user exists and password matches
    if (users[username] && users[username].password === password) {
      // ✅ Login successful
      loginSuccess(username, messageEl, users[username].email);
      return;
    }
    
    // ❌ User not found or wrong password
    showError(messageEl, `❌ Tên đăng nhập hoặc mật khẩu không đúng!<br><br>💡 Dùng tài khoản demo:<br>👤 User: <strong>admin</strong><br>🔑 Password: <strong>123456</strong>`);
    
  } catch (error) {
    console.error('❌ Login error:', error);
    showError(messageEl, '❌ Có lỗi xảy ra. Vui lòng thử lại!');
  }
}

// 6️⃣ Login Success
function loginSuccess(username, messageEl, email) {
  // Save to localStorage
  localStorage.setItem('token', 'demo-token-' + Date.now());
  localStorage.setItem('username', username);
  localStorage.setItem('userEmail', email || '');
  
  // Show success message
  messageEl.textContent = '✅ Đăng nhập thành công!';
  messageEl.className = 'success';
  
  // Redirect after 1 second
  setTimeout(() => {
    window.location.href = '../Trangchu/Trangchu.html';
  }, 1000);
}

// 7️⃣ Show Error
function showError(messageEl, text) {
  messageEl.innerHTML = text;
  messageEl.className = 'error';
}
