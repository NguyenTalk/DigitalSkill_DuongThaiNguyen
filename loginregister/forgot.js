// forgot.js — Frontend-only OTP (demo) by USERNAME (no backend needed)

const stepEmail = document.getElementById("stepEmail");
const stepOtp = document.getElementById("stepOtp");

const usernameEl = document.getElementById("username"); // ✅ changed from email -> username
const otpEl = document.getElementById("otp");
const newPassEl = document.getElementById("newPassword");
const confirmPassEl = document.getElementById("confirmPassword");

const demoOtpEl = document.getElementById("demoOtp");

const btnSendOtp = document.getElementById("btnSendOtp");
const btnVerify = document.getElementById("btnVerify");
const btnBack = document.getElementById("btnBack");

// Generate 6-digit OTP
function generateOtp() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

btnSendOtp.addEventListener("click", () => {
  const username = (usernameEl?.value || "").trim();

  if (!username) {
    alert("Please enter username!");
    return;
  }

  // Check if user exists in demo_users
  const usersJson = localStorage.getItem("demo_users");
  const users = usersJson ? JSON.parse(usersJson) : {};
  
  if (!users[username]) {
    alert(`❌ Username "${username}" does not exist!`);
    return;
  }

  const otp = generateOtp();
  const expiresAt = Date.now() + 2 * 60 * 1000; // 2 minutes

  // Save OTP demo to localStorage
  localStorage.setItem("reset_user", username);
  localStorage.setItem("reset_otp", otp);
  localStorage.setItem("reset_otp_exp", String(expiresAt));

  // Switch step
  stepEmail.style.display = "none";
  stepOtp.style.display = "block";

  // Demo: show OTP for testing
  if (demoOtpEl) {
    demoOtpEl.style.display = "block";
    demoOtpEl.textContent = `Your demo OTP is: ${otp} (expires in 2 minutes)`;
  }

  alert("✅ OTP created (demo). Please use the OTP displayed on screen.");
});

btnBack.addEventListener("click", () => {
  stepOtp.style.display = "none";
  stepEmail.style.display = "block";
});

btnVerify.addEventListener("click", () => {
  const otpInput = (otpEl.value || "").trim();
  const newPass = newPassEl.value || "";
  const confirmPass = confirmPassEl.value || "";

  const savedOtp = localStorage.getItem("reset_otp");
  const exp = Number(localStorage.getItem("reset_otp_exp") || "0");
  const username = localStorage.getItem("reset_user") || "";

  if (!savedOtp || !exp || !username) {
    alert("You have not requested OTP. Please enter username first.");
    stepOtp.style.display = "none";
    stepEmail.style.display = "block";
    return;
  }

  if (Date.now() > exp) {
    alert("OTP has expired. Please request a new OTP.");
    return;
  }

  if (!/^\d{6}$/.test(otpInput)) {
    alert("OTP must be 6 digits.");
    return;
  }

  if (otpInput !== savedOtp) {
    alert("OTP is incorrect.");
    return;
  }

  if (newPass.length < 6) {
    alert("New password must be 6 characters or more.");
    return;
  }

  if (newPass !== confirmPass) {
    alert("Re-entered password does not match.");
    return;
  }

  // ✅ Update password in demo_users
  const demoUsers = JSON.parse(localStorage.getItem("demo_users")) || {};
  
  if (demoUsers[username]) {
    demoUsers[username].password = newPass;
    demoUsers[username].updatedAt = new Date().toISOString();
    localStorage.setItem("demo_users", JSON.stringify(demoUsers));
  }

  // Delete OTP after use
  localStorage.removeItem("reset_user");
  localStorage.removeItem("reset_otp");
  localStorage.removeItem("reset_otp_exp");

  alert("✅ Password changed successfully! Now you can login again.");
  window.location.href = "login.html";
});
