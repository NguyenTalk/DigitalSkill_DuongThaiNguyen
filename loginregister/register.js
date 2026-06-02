// ========================================
// REGISTER SCRIPT - DEMO MODE
// ========================================

// Setup on page load
window.addEventListener('DOMContentLoaded', function() {
  setupRegisterForm();
});

// Setup Register Form
function setupRegisterForm() {
  const form = document.getElementById('registerForm');
  
  if (!form) {
    console.error('❌ registerForm not found');
    return;
  }
  
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    handleRegister();
  });
}

// Main Register Handler
function handleRegister() {
  const usernameInput = document.getElementById('username');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const confirmInput = document.getElementById('confirmPassword');
  
  if (!usernameInput || !emailInput || !passwordInput || !confirmInput) {
    alert('❌ Form elements not found');
    return;
  }
  
  const username = usernameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();
  const confirmPassword = confirmInput.value.trim();
  
  // ✅ Validation
  if (!username || !email || !password || !confirmPassword) {
    alert('❌ Please enter complete information!');
    return;
  }
  
  if (password.length < 6) {
    alert('❌ Password must be at least 6 characters!');
    return;
  }
  
  if (!email.includes('@')) {
    alert('❌ Invalid email!');
    return;
  }
  
  if (password !== confirmPassword) {
    alert('❌ Password confirmation does not match!');
    return;
  }
  
  // ✅ Register to localStorage
  registerUser(username, email, password);
}

// Register User
function registerUser(username, email, password) {
  try {
    // Get existing users
    const usersJson = localStorage.getItem('demo_users');
    const users = usersJson ? JSON.parse(usersJson) : {};
    
    // Check if username exists
    if (users[username]) {
      alert('❌ This username already exists!');
      return;
    }
    
    // Check if email exists
    const emailExists = Object.values(users).some(u => u.email === email);
    if (emailExists) {
      alert('❌ This email is already registered!');
      return;
    }
    
    // Create new user
    users[username] = {
      username: username,
      email: email,
      password: password,
      createdAt: new Date().toISOString()
    };
    
    // Save to localStorage
    localStorage.setItem('demo_users', JSON.stringify(users));
    
    alert('✅ Registration successful! Now please login.');
    window.location.href = 'login.html';
    
  } catch (error) {
    console.error('❌ Register error:', error);
    alert('❌ An error occurred. Please try again!');
  }
}
