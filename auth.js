function getUsers() {
  return JSON.parse(localStorage.getItem('ps_users') || '[]');
}

function saveUsers(users) {
  localStorage.setItem('ps_users', JSON.stringify(users));
}

function getCurrentUser() {
  const data = sessionStorage.getItem('ps_current');
  return data ? JSON.parse(data) : null;
}

function setCurrentUser(user) {
  sessionStorage.setItem('ps_current', JSON.stringify(user));
}

function clearCurrentUser() {
  sessionStorage.removeItem('ps_current');
}

function updateAuthUI() {
  const user = getCurrentUser();
  const label = document.getElementById('authLabel');
  if (user) {
    label.textContent = user.name.split(' ')[0];
  } else {
    label.textContent = 'Giriş Yap';
  }
}

function switchAuthTab(tab) {
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  const profileView = document.getElementById('profileView');
  const tabLogin = document.getElementById('tabLogin');
  const tabRegister = document.getElementById('tabRegister');

  loginForm.classList.add('d-none');
  registerForm.classList.add('d-none');
  profileView.classList.add('d-none');
  tabLogin.classList.remove('active');
  tabRegister.classList.remove('active');

  if (tab === 'login') {
    loginForm.classList.remove('d-none');
    tabLogin.classList.add('active');
  } else if (tab === 'register') {
    registerForm.classList.remove('d-none');
    tabRegister.classList.add('active');
  }
}

function showAuthSection() {
  const user = getCurrentUser();
  if (user) {
    document.getElementById('loginForm').classList.add('d-none');
    document.getElementById('registerForm').classList.add('d-none');
    document.getElementById('profileView').classList.remove('d-none');
    document.getElementById('profileName').textContent = user.name;
    document.getElementById('profileEmail').textContent = user.email;
    document.getElementById('tabLogin').classList.remove('active');
    document.getElementById('tabRegister').classList.remove('active');
  } else {
    switchAuthTab('login');
  }
}

function handleLogin() {
  const email = document.getElementById('loginEmail').value.trim();
  const pass = document.getElementById('loginPass').value;
  const alertEl = document.getElementById('loginAlert');

  if (!email || !pass) {
    showAlert(alertEl, 'error', 'Tüm alanları doldur.');
    return;
  }

  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === pass);

  if (!user) {
    showAlert(alertEl, 'error', 'E-posta veya şifre hatalı.');
    return;
  }

  setCurrentUser({ name: user.name, email: user.email });
  showAlert(alertEl, 'success', 'Giriş başarılı! Yönlendiriliyorsun...');
  updateAuthUI();

  setTimeout(() => {
    showSection('store');
  }, 1000);
}

function handleRegister() {
  const name = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const pass = document.getElementById('regPass').value;
  const pass2 = document.getElementById('regPass2').value;
  const alertEl = document.getElementById('registerAlert');

  if (!name || !email || !pass || !pass2) {
    showAlert(alertEl, 'error', 'Tüm alanları doldur.');
    return;
  }

  if (pass.length < 6) {
    showAlert(alertEl, 'error', 'Şifre en az 6 karakter olmalı.');
    return;
  }

  if (pass !== pass2) {
    showAlert(alertEl, 'error', 'Şifreler eşleşmiyor.');
    return;
  }

  const users = getUsers();
  if (users.find(u => u.email === email)) {
    showAlert(alertEl, 'error', 'Bu e-posta zaten kayıtlı.');
    return;
  }

  users.push({ name, email, password: pass });
  saveUsers(users);
  showAlert(alertEl, 'success', 'Kayıt başarılı! Giriş yapabilirsin.');

  setTimeout(() => switchAuthTab('login'), 1200);
}

function handleLogout() {
  clearCurrentUser();
  updateAuthUI();
  switchAuthTab('login');
}

function togglePass(inputId, icon) {
  const input = document.getElementById(inputId);
  if (input.type === 'password') {
    input.type = 'text';
    icon.classList.remove('bi-eye');
    icon.classList.add('bi-eye-slash');
  } else {
    input.type = 'password';
    icon.classList.remove('bi-eye-slash');
    icon.classList.add('bi-eye');
  }
}

function showAlert(el, type, msg) {
  el.textContent = msg;
  el.className = 'alert-msg ' + (type === 'success' ? 'alert-success' : 'alert-error');
  el.classList.remove('d-none');
  setTimeout(() => el.classList.add('d-none'), 3500);
}
