# 🔥 Firebase Integration Guide - AKTU GALLERY

## Step 1: Create Firebase Project

1. Go to https://console.firebase.google.com/
2. Click "Add Project"
3. Name: **AKTU-GALLERY**
4. Disable Google Analytics (optional)
5. Click "Create Project"

---

## Step 2: Register Your Web App

1. In Firebase Console, click the **Web icon** (</>) 
2. App nickname: **AKTU GALLERY Web**
3. Check "Also set up Firebase Hosting"
4. Click "Register app"
5. **SAVE** the Firebase configuration code

---

## Step 3: Enable Authentication Methods

1. In Firebase Console → **Authentication** → **Get Started**
2. Click **Sign-in method** tab
3. Enable these providers:

### ✅ Email/Password
- Click "Email/Password"
- Toggle **Enable**
- Click "Save"

### ✅ Google
- Click "Google"
- Toggle **Enable**
- Enter support email
- Click "Save"

### ✅ Facebook
- Click "Facebook"
- Toggle **Enable**
- Get App ID & Secret from https://developers.facebook.com/
- Click "Save"

### ✅ Phone
- Click "Phone"
- Toggle **Enable**
- Click "Save"

---

## Step 4: Add Firebase to Your Website

Add this to the `<head>` section of **ALL** your HTML files:

```html
<!-- Firebase SDK -->
<script src="https://www.gstatic.com/firebasejs/10.7.1/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.7.1/firebase-auth-compat.js"></script>

<script>
// Your Firebase configuration (GET THIS FROM FIREBASE CONSOLE)
const firebaseConfig = {
  apiKey: "YOUR_API_KEY_HERE",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
</script>
```

---

## Step 5: Create `firebase-auth.js` File

Create a new file called `firebase-auth.js` in your project folder:

```javascript
// Firebase Authentication Functions

// Email/Password Login
function loginWithEmail(email, password) {
    return firebase.auth().signInWithEmailAndPassword(email, password)
        .then((userCredential) => {
            const user = userCredential.user;
            console.log('Logged in:', user.email);
            document.getElementById('loginModal').style.display = 'none';
            alert(`Welcome back, ${user.email}!`);
            return user;
        })
        .catch((error) => {
            alert(`Error: ${error.message}`);
            throw error;
        });
}

// Email/Password Signup
function signupWithEmail(email, password, name) {
    return firebase.auth().createUserWithEmailAndPassword(email, password)
        .then((userCredential) => {
            const user = userCredential.user;
            // Update profile with name
            return user.updateProfile({
                displayName: name
            }).then(() => {
                console.log('Account created:', user.email);
                document.getElementById('signupModal').style.display = 'none';
                alert(`Account created! Welcome, ${name}!`);
                return user;
            });
        })
        .catch((error) => {
            alert(`Error: ${error.message}`);
            throw error;
        });
}

// Google Sign-In
function loginWithGoogle() {
    const provider = new firebase.auth.GoogleAuthProvider();
    return firebase.auth().signInWithPopup(provider)
        .then((result) => {
            const user = result.user;
            console.log('Google login:', user.email);
            document.getElementById('loginModal').style.display = 'none';
            document.getElementById('signupModal').style.display = 'none';
            alert(`Welcome, ${user.displayName}!`);
            return user;
        })
        .catch((error) => {
            alert(`Error: ${error.message}`);
            throw error;
        });
}

// Facebook Sign-In
function loginWithFacebook() {
    const provider = new firebase.auth.FacebookAuthProvider();
    return firebase.auth().signInWithPopup(provider)
        .then((result) => {
            const user = result.user;
            console.log('Facebook login:', user.email);
            document.getElementById('loginModal').style.display = 'none';
            document.getElementById('signupModal').style.display = 'none';
            alert(`Welcome, ${user.displayName}!`);
            return user;
        })
        .catch((error) => {
            alert(`Error: ${error.message}`);
            throw error;
        });
}

// Phone Authentication - Send OTP
function sendOTP(phoneNumber) {
    window.recaptchaVerifier = new firebase.auth.RecaptchaVerifier('sendOtpBtn', {
        'size': 'invisible',
        'callback': (response) => {
            console.log('reCAPTCHA solved');
        }
    });

    const appVerifier = window.recaptchaVerifier;
    return firebase.auth().signInWithPhoneNumber(phoneNumber, appVerifier)
        .then((confirmationResult) => {
            window.confirmationResult = confirmationResult;
            alert(`OTP sent to ${phoneNumber}`);
            return confirmationResult;
        })
        .catch((error) => {
            alert(`Error: ${error.message}`);
            throw error;
        });
}

// Phone Authentication - Verify OTP
function verifyOTP(code) {
    return window.confirmationResult.confirm(code)
        .then((result) => {
            const user = result.user;
            console.log('Phone login:', user.phoneNumber);
            document.getElementById('loginModal').style.display = 'none';
            alert(`Welcome, ${user.phoneNumber}!`);
            return user;
        })
        .catch((error) => {
            alert(`Invalid OTP: ${error.message}`);
            throw error;
        });
}

// Logout
function logout() {
    return firebase.auth().signOut()
        .then(() => {
            console.log('User logged out');
            alert('Logged out successfully!');
        })
        .catch((error) => {
            alert(`Error: ${error.message}`);
        });
}

// Check Auth State
firebase.auth().onAuthStateChanged((user) => {
    if (user) {
        // User is signed in
        console.log('User is logged in:', user.email || user.phoneNumber);
        // Update UI - show user name, hide login button, show logout
        const loginBtn = document.getElementById('loginBtn');
        if (loginBtn) {
            loginBtn.textContent = user.displayName || user.email || 'Account';
            loginBtn.onclick = (e) => {
                e.preventDefault();
                if (confirm('Do you want to logout?')) {
                    logout();
                }
            };
        }
    } else {
        // User is signed out
        console.log('No user logged in');
    }
});
```

---

## Step 6: Update `script.js`

Replace the demo auth functions in `script.js` with Firebase calls:

```javascript
// Replace the existing auth button handlers with these:

// Email Login Button
document.querySelectorAll('.auth-btn-primary').forEach(btn => {
    if (btn.closest('#email-tab')) {
        btn.addEventListener('click', () => {
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            loginWithEmail(email, password);
        });
    }
});

// Signup Button
document.querySelectorAll('.auth-btn-primary').forEach(btn => {
    if (btn.closest('#signupModal')) {
        btn.addEventListener('click', () => {
            const name = document.getElementById('signupName').value;
            const email = document.getElementById('signupEmail').value;
            const password = document.getElementById('signupPassword').value;
            const confirmPassword = document.getElementById('signupConfirmPassword').value;
            
            if (password !== confirmPassword) {
                alert('Passwords do not match!');
                return;
            }
            
            signupWithEmail(email, password, name);
        });
    }
});

// Google Auth Buttons
document.querySelectorAll('.google-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        loginWithGoogle();
    });
});

// Facebook Auth Buttons
document.querySelectorAll('.facebook-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        loginWithFacebook();
    });
});

// Send OTP Button
const sendOtpBtn = document.getElementById('sendOtpBtn');
if (sendOtpBtn) {
    sendOtpBtn.addEventListener('click', () => {
        const phone = document.getElementById('loginPhone').value;
        if (phone) {
            sendOTP(phone);
            document.getElementById('otpInput').classList.remove('hidden');
            document.getElementById('verifyOtpBtn').classList.remove('hidden');
        } else {
            alert('Please enter phone number');
        }
    });
}

// Verify OTP Button
const verifyOtpBtn = document.getElementById('verifyOtpBtn');
if (verifyOtpBtn) {
    verifyOtpBtn.addEventListener('click', () => {
        const otp = document.getElementById('otpInput').value;
        verifyOTP(otp);
    });
}
```

---

## Step 7: Add Script Tags to HTML

Add this **BEFORE** the closing `</body>` tag in all HTML files:

```html
<script src="firebase-auth.js"></script>
<script src="script.js"></script>
```

---

## Step 8: Deploy to Firebase Hosting (FREE)

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase in your project
firebase init

# Select:
# - Hosting
# - Use existing project
# - Select your AKTU-GALLERY project
# - Public directory: . (current directory)
# - Single-page app: No
# - Overwrite index.html: No

# Deploy
firebase deploy
```

Your site will be live at: `https://aktu-gallery.web.app`

---

## 🎉 DONE!

Your authentication is now fully integrated with Firebase!

### Features Working:
✅ Email/Password Login & Signup
✅ Google Sign-In
✅ Facebook Sign-In  
✅ Phone/OTP Authentication
✅ Auto-login on page refresh
✅ Logout functionality
✅ Free hosting on Firebase

---

## 📝 Quick Reference

### Firebase Console URLs:
- Project: https://console.firebase.google.com/project/YOUR_PROJECT_ID
- Authentication: https://console.firebase.google.com/project/YOUR_PROJECT_ID/authentication/users
- Hosting: https://console.firebase.google.com/project/YOUR_PROJECT_ID/hosting

### Test Accounts:
- Email: test@example.com
- Password: test123456
- Phone: +1234567890 (use real number for OTP)

---

**Need Help?** Check Firebase docs: https://firebase.google.com/docs/auth
