// ===== FIREBASE AUTHENTICATION - AKTU GALLERY =====
// This file handles all authentication logic

// Initialize Firebase Auth
let auth;

// Wait for Firebase to be loaded
document.addEventListener('DOMContentLoaded', () => {
    // Check if Firebase is loaded
    if (typeof firebase !== 'undefined') {
        auth = firebase.auth();
        console.log('✅ Firebase Auth initialized');
        setupAuthListeners();
    } else {
        console.warn('⚠️ Firebase not loaded. Using demo mode.');
        setupDemoAuth();
    }
});

// ===== REAL FIREBASE AUTH FUNCTIONS =====

function setupAuthListeners() {
    // Monitor auth state changes
    auth.onAuthStateChanged((user) => {
        if (user) {
            console.log('✅ User logged in:', user.email || user.phoneNumber);
            updateUIForLoggedInUser(user);
        } else {
            console.log('❌ No user logged in');
            updateUIForLoggedOutUser();
        }
    });

    // Email/Password Login
    const emailLoginBtns = document.querySelectorAll('#email-tab .auth-btn-primary');
    emailLoginBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;

            if (!email || !password) {
                alert('Please enter email and password');
                return;
            }

            loginWithEmail(email, password);
        });
    });

    // Email/Password Signup
    const signupBtn = document.querySelector('#signupModal .auth-btn-primary');
    if (signupBtn) {
        signupBtn.addEventListener('click', () => {
            const name = document.getElementById('signupName').value;
            const email = document.getElementById('signupEmail').value;
            const password = document.getElementById('signupPassword').value;
            const confirmPassword = document.getElementById('signupConfirmPassword').value;

            if (!name || !email || !password) {
                alert('Please fill all fields');
                return;
            }

            if (password !== confirmPassword) {
                alert('Passwords do not match!');
                return;
            }

            if (password.length < 6) {
                alert('Password must be at least 6 characters');
                return;
            }

            signupWithEmail(email, password, name);
        });
    }

    // Google Sign-In
    document.querySelectorAll('.google-btn').forEach(btn => {
        btn.addEventListener('click', loginWithGoogle);
    });

    // Facebook Sign-In
    document.querySelectorAll('.facebook-btn').forEach(btn => {
        btn.addEventListener('click', loginWithFacebook);
    });

    // Phone Auth
    setupPhoneAuth();
}

// Email/Password Login
function loginWithEmail(email, password) {
    auth.signInWithEmailAndPassword(email, password)
        .then((userCredential) => {
            const user = userCredential.user;
            console.log('✅ Login successful:', user.email);
            closeModal('loginModal');
            showSuccessMessage(`Welcome back, ${user.email}!`);
        })
        .catch((error) => {
            console.error('❌ Login error:', error);
            alert(`Login failed: ${error.message}`);
        });
}

// Email/Password Signup
function signupWithEmail(email, password, name) {
    auth.createUserWithEmailAndPassword(email, password)
        .then((userCredential) => {
            const user = userCredential.user;
            // Update profile with name
            return user.updateProfile({
                displayName: name
            }).then(() => {
                console.log('✅ Account created:', user.email);
                closeModal('signupModal');
                showSuccessMessage(`Welcome, ${name}! Your account has been created.`);
            });
        })
        .catch((error) => {
            console.error('❌ Signup error:', error);
            let message = error.message;
            if (error.code === 'auth/email-already-in-use') {
                message = 'This email is already registered. Please login instead.';
            }
            alert(`Signup failed: ${message}`);
        });
}

// Google Sign-In
function loginWithGoogle() {
    const provider = new firebase.auth.GoogleAuthProvider();
    auth.signInWithPopup(provider)
        .then((result) => {
            const user = result.user;
            console.log('✅ Google login successful:', user.email);
            closeModal('loginModal');
            closeModal('signupModal');
            showSuccessMessage(`Welcome, ${user.displayName}!`);
        })
        .catch((error) => {
            console.error('❌ Google login error:', error);
            alert(`Google login failed: ${error.message}`);
        });
}

// Facebook Sign-In
function loginWithFacebook() {
    const provider = new firebase.auth.FacebookAuthProvider();
    auth.signInWithPopup(provider)
        .then((result) => {
            const user = result.user;
            console.log('✅ Facebook login successful:', user.email);
            closeModal('loginModal');
            closeModal('signupModal');
            showSuccessMessage(`Welcome, ${user.displayName}!`);
        })
        .catch((error) => {
            console.error('❌ Facebook login error:', error);
            alert(`Facebook login failed: ${error.message}`);
        });
}

// Phone Authentication Setup
function setupPhoneAuth() {
    const sendOtpBtn = document.getElementById('sendOtpBtn');
    const verifyOtpBtn = document.getElementById('verifyOtpBtn');

    if (sendOtpBtn) {
        sendOtpBtn.addEventListener('click', () => {
            const phoneNumber = document.getElementById('loginPhone').value;

            if (!phoneNumber) {
                alert('Please enter phone number');
                return;
            }

            // Add country code if not present
            const formattedPhone = phoneNumber.startsWith('+') ? phoneNumber : `+91${phoneNumber}`;

            sendOTP(formattedPhone);
        });
    }

    if (verifyOtpBtn) {
        verifyOtpBtn.addEventListener('click', () => {
            const code = document.getElementById('otpInput').value;

            if (!code) {
                alert('Please enter OTP');
                return;
            }

            verifyOTP(code);
        });
    }
}

// Send OTP
function sendOTP(phoneNumber) {
    // Setup reCAPTCHA
    if (!window.recaptchaVerifier) {
        window.recaptchaVerifier = new firebase.auth.RecaptchaVerifier('sendOtpBtn', {
            'size': 'invisible',
            'callback': (response) => {
                console.log('✅ reCAPTCHA solved');
            }
        });
    }

    const appVerifier = window.recaptchaVerifier;

    auth.signInWithPhoneNumber(phoneNumber, appVerifier)
        .then((confirmationResult) => {
            window.confirmationResult = confirmationResult;
            console.log('✅ OTP sent to:', phoneNumber);
            alert(`OTP sent to ${phoneNumber}`);

            // Show OTP input fields
            document.getElementById('otpInput').classList.remove('hidden');
            document.getElementById('verifyOtpBtn').classList.remove('hidden');
        })
        .catch((error) => {
            console.error('❌ OTP send error:', error);
            alert(`Failed to send OTP: ${error.message}`);

            // Reset reCAPTCHA
            if (window.recaptchaVerifier) {
                window.recaptchaVerifier.clear();
                window.recaptchaVerifier = null;
            }
        });
}

// Verify OTP
function verifyOTP(code) {
    if (!window.confirmationResult) {
        alert('Please request OTP first');
        return;
    }

    window.confirmationResult.confirm(code)
        .then((result) => {
            const user = result.user;
            console.log('✅ Phone verification successful:', user.phoneNumber);
            closeModal('loginModal');
            showSuccessMessage(`Welcome, ${user.phoneNumber}!`);
        })
        .catch((error) => {
            console.error('❌ OTP verification error:', error);
            alert(`Invalid OTP: ${error.message}`);
        });
}

// Logout
function logout() {
    if (auth) {
        auth.signOut()
            .then(() => {
                console.log('✅ Logged out successfully');
                showSuccessMessage('Logged out successfully!');
            })
            .catch((error) => {
                console.error('❌ Logout error:', error);
                alert(`Logout failed: ${error.message}`);
            });
    }
}

// Update UI for logged in user
function updateUIForLoggedInUser(user) {
    const loginBtn = document.getElementById('loginBtn');
    if (loginBtn) {
        const displayName = user.displayName || user.email || user.phoneNumber || 'User';
        loginBtn.textContent = displayName.length > 20 ? displayName.substring(0, 20) + '...' : displayName;
        loginBtn.onclick = (e) => {
            e.preventDefault();
            if (confirm('Do you want to logout?')) {
                logout();
            }
        };
        loginBtn.style.background = 'var(--gradient-main)';
    }
}

// Update UI for logged out user
function updateUIForLoggedOutUser() {
    const loginBtn = document.getElementById('loginBtn');
    if (loginBtn) {
        loginBtn.textContent = 'Login';
        loginBtn.onclick = (e) => {
            e.preventDefault();
            document.getElementById('loginModal').style.display = 'flex';
        };
    }
}

// Helper Functions
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
    }
}

function showSuccessMessage(message) {
    // Create a toast notification
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--gradient-main);
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.3);
        z-index: 10001;
        animation: slideIn 0.3s ease;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ===== DEMO MODE (Fallback if Firebase not configured) =====

function setupDemoAuth() {
    console.log('🔧 Running in DEMO mode');

    // Demo login with email
    document.querySelectorAll('#email-tab .auth-btn-primary').forEach(btn => {
        btn.addEventListener('click', () => {
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;

            if (email && password) {
                closeModal('loginModal');
                showSuccessMessage(`Demo: Logged in as ${email}`);
                updateDemoUI(email);
            } else {
                alert('Please enter email and password');
            }
        });
    });

    // Demo signup
    const signupBtn = document.querySelector('#signupModal .auth-btn-primary');
    if (signupBtn) {
        signupBtn.addEventListener('click', () => {
            const name = document.getElementById('signupName').value;
            const email = document.getElementById('signupEmail').value;

            if (name && email) {
                closeModal('signupModal');
                showSuccessMessage(`Demo: Account created for ${name}`);
                updateDemoUI(email);
            } else {
                alert('Please fill all fields');
            }
        });
    }

    // Demo social logins
    document.querySelectorAll('.google-btn, .facebook-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const provider = btn.classList.contains('google-btn') ? 'Google' : 'Facebook';
            closeModal('loginModal');
            closeModal('signupModal');
            showSuccessMessage(`Demo: Logged in with ${provider}`);
            updateDemoUI(`user@${provider.toLowerCase()}.com`);
        });
    });

    // Demo OTP
    const sendOtpBtn = document.getElementById('sendOtpBtn');
    if (sendOtpBtn) {
        sendOtpBtn.addEventListener('click', () => {
            const phone = document.getElementById('loginPhone').value;
            if (phone) {
                alert(`Demo: OTP sent to ${phone}. Use code: 123456`);
                document.getElementById('otpInput').classList.remove('hidden');
                document.getElementById('verifyOtpBtn').classList.remove('hidden');
            }
        });
    }

    const verifyOtpBtn = document.getElementById('verifyOtpBtn');
    if (verifyOtpBtn) {
        verifyOtpBtn.addEventListener('click', () => {
            const otp = document.getElementById('otpInput').value;
            if (otp === '123456') {
                closeModal('loginModal');
                showSuccessMessage('Demo: Phone verified!');
                updateDemoUI('Phone User');
            } else {
                alert('Invalid OTP. Use: 123456');
            }
        });
    }
}

function updateDemoUI(username) {
    const loginBtn = document.getElementById('loginBtn');
    if (loginBtn) {
        loginBtn.textContent = username.split('@')[0];
        loginBtn.onclick = (e) => {
            e.preventDefault();
            if (confirm('Logout?')) {
                loginBtn.textContent = 'Login';
                showSuccessMessage('Demo: Logged out');
            }
        };
    }
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(400px); opacity: 0; }
    }
`;
document.head.appendChild(style);
