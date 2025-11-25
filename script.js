// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {

    // Theme Toggle
    const themeToggle = document.getElementById('themeToggle');
    const currentTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);

    if (themeToggle) {
        themeToggle.textContent = currentTheme === 'dark' ? '🌙' : '☀️';
    }

    // Theme toggle handler
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const theme = document.documentElement.getAttribute('data-theme');
            const newTheme = theme === 'dark' ? 'light' : 'dark';

            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            themeToggle.textContent = newTheme === 'dark' ? '🌙' : '☀️';
        });
    }

    // ===== AUTHENTICATION MODALS =====
    const createAuthModals = () => {
        const modalsHTML = `
            <!-- Login Modal -->
            <div id="loginModal" class="auth-modal">
                <div class="auth-modal-content">
                    <span class="auth-close" data-modal="loginModal">&times;</span>
                    <h2>Welcome Back!</h2>
                    <p class="auth-subtitle">Login to access your account</p>
                    
                    <div class="auth-tabs">
                        <button class="auth-tab active" data-tab="email">Email</button>
                        <button class="auth-tab" data-tab="phone">Phone</button>
                    </div>
                    
                    <div class="auth-tab-content" id="email-tab">
                        <input type="email" placeholder="Email Address" class="auth-input" id="loginEmail">
                        <input type="password" placeholder="Password" class="auth-input" id="loginPassword">
                        <button class="auth-btn-primary">Login</button>
                    </div>
                    
                    <div class="auth-tab-content hidden" id="phone-tab">
                        <input type="tel" placeholder="Phone Number" class="auth-input" id="loginPhone">
                        <button class="auth-btn-primary" id="sendOtpBtn">Send OTP</button>
                        <input type="text" placeholder="Enter OTP" class="auth-input hidden" id="otpInput">
                        <button class="auth-btn-primary hidden" id="verifyOtpBtn">Verify OTP</button>
                    </div>
                    
                    <div class="auth-divider">
                        <span>OR</span>
                    </div>
                    
                    <div class="social-auth">
                        <button class="social-btn google-btn">
                            <span>🔵</span> Continue with Google
                        </button>
                        <button class="social-btn facebook-btn">
                            <span>📘</span> Continue with Facebook
                        </button>
                    </div>
                    
                    <p class="auth-switch">
                        Don't have an account? <a href="#" id="showSignup">Sign Up</a>
                    </p>
                </div>
            </div>

            <!-- Signup Modal -->
            <div id="signupModal" class="auth-modal">
                <div class="auth-modal-content">
                    <span class="auth-close" data-modal="signupModal">&times;</span>
                    <h2>Create Account</h2>
                    <p class="auth-subtitle">Join AKTU GALLERY today</p>
                    
                    <input type="text" placeholder="Full Name" class="auth-input" id="signupName">
                    <input type="email" placeholder="Email Address" class="auth-input" id="signupEmail">
                    <input type="password" placeholder="Password" class="auth-input" id="signupPassword">
                    <input type="password" placeholder="Confirm Password" class="auth-input" id="signupConfirmPassword">
                    <button class="auth-btn-primary">Create Account</button>
                    
                    <div class="auth-divider">
                        <span>OR</span>
                    </div>
                    
                    <div class="social-auth">
                        <button class="social-btn google-btn">
                            <span>🔵</span> Sign up with Google
                        </button>
                        <button class="social-btn facebook-btn">
                            <span>📘</span> Sign up with Facebook
                        </button>
                    </div>
                    
                    <p class="auth-switch">
                        Already have an account? <a href="#" id="showLogin">Login</a>
                    </p>
                </div>
            </div>
        `;

        document.body.insertAdjacentHTML('beforeend', modalsHTML);
    };

    // Initialize auth modals
    createAuthModals();

    // Auth modal handlers
    const loginBtn = document.getElementById('loginBtn');
    const loginModal = document.getElementById('loginModal');
    const signupModal = document.getElementById('signupModal');
    const showSignup = document.getElementById('showSignup');
    const showLogin = document.getElementById('showLogin');

    if (loginBtn) {
        loginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            loginModal.style.display = 'flex';
        });
    }

    if (showSignup) {
        showSignup.addEventListener('click', (e) => {
            e.preventDefault();
            loginModal.style.display = 'none';
            signupModal.style.display = 'flex';
        });
    }

    if (showLogin) {
        showLogin.addEventListener('click', (e) => {
            e.preventDefault();
            signupModal.style.display = 'none';
            loginModal.style.display = 'flex';
        });
    }

    // Close modals
    document.querySelectorAll('.auth-close').forEach(btn => {
        btn.addEventListener('click', () => {
            const modalId = btn.getAttribute('data-modal');
            document.getElementById(modalId).style.display = 'none';
        });
    });

    // Close modal on outside click
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('auth-modal')) {
            e.target.style.display = 'none';
        }
    });

    // Tab switching in login modal
    document.querySelectorAll('.auth-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            const tabName = tab.getAttribute('data-tab');

            // Remove active class from all tabs
            document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            // Hide all tab contents
            document.querySelectorAll('.auth-tab-content').forEach(content => {
                content.classList.add('hidden');
            });

            // Show selected tab content
            document.getElementById(`${tabName}-tab`).classList.remove('hidden');
        });
    });

    // OTP functionality (demo)
    const sendOtpBtn = document.getElementById('sendOtpBtn');
    const otpInput = document.getElementById('otpInput');
    const verifyOtpBtn = document.getElementById('verifyOtpBtn');

    if (sendOtpBtn) {
        sendOtpBtn.addEventListener('click', () => {
            const phone = document.getElementById('loginPhone').value;
            if (phone) {
                alert(`OTP sent to ${phone} (Demo: Use 123456)`);
                otpInput.classList.remove('hidden');
                verifyOtpBtn.classList.remove('hidden');
            } else {
                alert('Please enter phone number');
            }
        });
    }

    if (verifyOtpBtn) {
        verifyOtpBtn.addEventListener('click', () => {
            const otp = otpInput.value;
            if (otp === '123456') {
                alert('Login successful! (Demo mode)');
                loginModal.style.display = 'none';
            } else {
                alert('Invalid OTP');
            }
        });
    }

    // Social auth handlers (demo)
    document.querySelectorAll('.google-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            alert('Google authentication will be integrated with Firebase. This is a demo.');
        });
    });

    document.querySelectorAll('.facebook-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            alert('Facebook authentication will be integrated with Firebase. This is a demo.');
        });
    });

    // Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Animate hamburger to X could be added here
        });
    }

    // Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
                // Close mobile menu if open
                if (navLinks) navLinks.classList.remove('active');
            }
        });
    });

    // FAQ Accordion
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const answer = question.nextElementSibling;
            const isOpen = question.classList.contains('active');

            // Close all other FAQs
            faqQuestions.forEach(q => {
                q.classList.remove('active');
                q.nextElementSibling.style.maxHeight = null;
            });

            // Toggle current FAQ
            if (!isOpen) {
                question.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + "px";
            }
        });
    });

    // Search Functionality
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');

    if (searchBtn && searchInput) {
        const performSearch = () => {
            const query = searchInput.value.trim().toLowerCase();
            if (query) {
                // Simple redirection logic based on keywords
                if (query.includes('cse') || query.includes('computer') || query.includes('code')) {
                    window.location.href = 'cse.html';
                } else if (query.includes('mech') || query.includes('machine') || query.includes('gear')) {
                    window.location.href = 'mechanical.html';
                } else if (query.includes('pyq') || query.includes('paper') || query.includes('question')) {
                    window.location.href = 'pyqs.html';
                } else if (query.includes('blog') || query.includes('tip') || query.includes('news')) {
                    window.location.href = 'blog.html';
                } else {
                    alert(`Searching for: ${query}. Try keywords like 'CSE', 'Mechanical', 'PYQs', or 'Blog'.`);
                }
            }
        };

        searchBtn.addEventListener('click', performSearch);

        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }

    // Intersection Observer for Fade-in Animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply animation classes to elements
    const animatedElements = document.querySelectorAll('.card, .section-title, .hero-content > *');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });

    // Chatbot Initialization
    const initChatbot = () => {
        const chatbotHTML = `
            <button class="chatbot-toggler">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z" fill="white"/>
                    <path d="M8.5 11C9.32843 11 10 10.3284 10 9.5C10 8.67157 9.32843 8 8.5 8C7.67157 8 7 8.67157 7 9.5C7 10.3284 7.67157 11 8.5 11Z" fill="white"/>
                    <path d="M15.5 11C16.3284 11 17 10.3284 17 9.5C17 8.67157 16.3284 8 15.5 8C14.6716 8 14 8.67157 14 9.5C14 10.3284 14.6716 11 15.5 11Z" fill="white"/>
                    <path d="M12 17.5C14.33 17.5 16.32 16.04 17.05 14H6.95C7.68 16.04 9.67 17.5 12 17.5Z" fill="white"/>
                </svg>
            </button>
            <div class="chatbot">
                <header>
                    <div class="header-info">
                        <h2>AKTU GALLERY</h2>
                        <p>Hi! I'm your AKTU GALLERY AI expert</p>
                    </div>
                    <span class="close-btn material-symbols-outlined">close</span>
                </header>
                <ul class="chatbox">
                    <li class="chat incoming">
                        <span class="material-symbols-outlined">🤖</span>
                        <p>Hi there 👋<br>How can I help you today?</p>
                    </li>
                </ul>
                <div class="chat-input-container">
                    <div class="chat-input">
                        <textarea placeholder="Tell us how we can help..." spellcheck="false" required></textarea>
                        <span id="send-btn" class="material-symbols-rounded">send</span>
                    </div>
                    <div class="chat-footer">
                        AI may produce inaccurate information
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', chatbotHTML);

        const chatbotToggler = document.querySelector(".chatbot-toggler");
        const closeBtn = document.querySelector(".close-btn");
        const chatbox = document.querySelector(".chatbox");
        const chatInput = document.querySelector(".chat-input textarea");
        const sendChatBtn = document.querySelector(".chat-input span");

        let userMessage = null;
        const inputInitHeight = chatInput.scrollHeight;

        const createChatLi = (message, className) => {
            const chatLi = document.createElement("li");
            chatLi.classList.add("chat", className);
            let chatContent = className === "outgoing" ? `<p></p>` : `<span class="material-symbols-outlined">🤖</span><p></p>`;
            chatLi.innerHTML = chatContent;
            chatLi.querySelector("p").textContent = message;
            return chatLi;
        }

        const generateResponse = (userMsg) => {
            const API_URL = "https://api.openai.com/v1/chat/completions"; // Placeholder for real API
            const messageElement = chatbox.querySelector("li:last-child p");

            // Simple Rule-based Logic for Demo
            const msg = userMsg.toLowerCase();
            let response = "I'm sorry, I didn't understand that. Can you try asking about 'notes', 'syllabus', or 'exams'?";

            if (msg.includes("hello") || msg.includes("hi")) {
                response = "Hello! Welcome to AKTU GALLERY. How can I assist you with your studies?";
            } else if (msg.includes("note") || msg.includes("pdf")) {
                response = "You can download notes and PDFs from our Resources section. Click on 'Download PDFs' in the menu.";
            } else if (msg.includes("syllabus")) {
                response = "The latest syllabus is available on the official AKTU website, or check our blog for updates.";
            } else if (msg.includes("exam") || msg.includes("date")) {
                response = "Exam schedules are updated in our Blog section. Check out the latest posts!";
            } else if (msg.includes("quantum")) {
                response = "We have Quantum series for CSE and Mechanical branches. Go to the Resources page to download them.";
            }

            // Simulate typing delay
            setTimeout(() => {
                messageElement.textContent = response;
                chatbox.scrollTo(0, chatbox.scrollHeight);
            }, 600);
        }

        const handleChat = () => {
            userMessage = chatInput.value.trim();
            if (!userMessage) return;

            // Append User Message
            chatbox.appendChild(createChatLi(userMessage, "outgoing"));
            chatbox.scrollTo(0, chatbox.scrollHeight);
            chatInput.value = "";
            chatInput.style.height = `${inputInitHeight}px`;

            // Append "Thinking..." Message
            setTimeout(() => {
                const incomingChatLi = createChatLi("Thinking...", "incoming");
                chatbox.appendChild(incomingChatLi);
                chatbox.scrollTo(0, chatbox.scrollHeight);
                generateResponse(userMessage);
            }, 600);
        }

        chatInput.addEventListener("input", () => {
            chatInput.style.height = `${inputInitHeight}px`;
            chatInput.style.height = `${chatInput.scrollHeight}px`;
        });

        chatInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter" && !e.shiftKey && window.innerWidth > 800) {
                e.preventDefault();
                handleChat();
            }
        });

        sendChatBtn.addEventListener("click", handleChat);
        closeBtn.addEventListener("click", () => document.body.classList.remove("show-chatbot"));
        chatbotToggler.addEventListener("click", () => document.body.classList.toggle("show-chatbot"));
    };

    // Initialize Chatbot
    initChatbot();

    // Update Blog Links to point to dynamic page
    document.querySelectorAll('.card-link').forEach(link => {
        if (link.textContent.includes('Read More')) {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                // Find the blog title to get ID (in a real app, ID would be in data attribute)
                const card = link.closest('.card');
                const title = card.querySelector('h3').textContent;
                const blogs = cms.getAll('blogs');
                const blog = blogs.find(b => b.title === title);

                if (blog) {
                    window.location.href = `blog-post.html?id=${blog.id}`;
                } else {
                    window.location.href = 'blog.html';
                }
            });
        }
    });
});
