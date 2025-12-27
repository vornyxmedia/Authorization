/**
 * Vornyx Media - Authentication & App Logic v2
 * Version: 2.0.0
 * 
 * This is a prototype authentication system for demo purposes.
 * In production, implement proper backend authentication with OAuth/JWT.
 */

// ============================================
// Configuration
// ============================================

const CONFIG = {
    SESSION_KEY: 'vornyx_session',
    DEFAULT_USER: {
        name: 'Sarah Chen',
        email: 'sarah.chen@vornyxmedia.com',
        role: 'Admin',
        avatar: 'SC'
    },
    ROUTES: {
        LOGIN: '/index.html',
        DASHBOARD: '/dashboard.html'
    }
};

// ============================================
// Session Management
// ============================================

class SessionManager {
    static getSession() {
        try {
            const session = localStorage.getItem(CONFIG.SESSION_KEY);
            return session ? JSON.parse(session) : null;
        } catch (error) {
            console.error('Error reading session:', error);
            return null;
        }
    }

    static setSession(user) {
        try {
            const session = {
                user,
                timestamp: Date.now(),
                expiresAt: Date.now() + (24 * 60 * 60 * 1000) // 24 hours
            };
            localStorage.setItem(CONFIG.SESSION_KEY, JSON.stringify(session));
            return true;
        } catch (error) {
            console.error('Error saving session:', error);
            return false;
        }
    }

    static clearSession() {
        try {
            localStorage.removeItem(CONFIG.SESSION_KEY);
            return true;
        } catch (error) {
            console.error('Error clearing session:', error);
            return false;
        }
    }

    static isAuthenticated() {
        const session = this.getSession();
        if (!session) return false;
        
        // Check if session has expired
        if (session.expiresAt && Date.now() > session.expiresAt) {
            this.clearSession();
            return false;
        }
        
        return true;
    }

    static getCurrentUser() {
        const session = this.getSession();
        return session?.user || null;
    }
}

// ============================================
// Router
// ============================================

class Router {
    static getCurrentPage() {
        const path = window.location.pathname;
        if (path.includes('dashboard')) return 'dashboard';
        return 'login';
    }

    static navigate(page) {
        const routes = {
            login: 'index.html',
            dashboard: 'dashboard.html'
        };
        
        const route = routes[page];
        if (route) {
            window.location.href = route;
        }
    }

    static protectRoute() {
        const currentPage = this.getCurrentPage();
        const isAuthenticated = SessionManager.isAuthenticated();

        if (currentPage === 'dashboard' && !isAuthenticated) {
            this.navigate('login');
            return false;
        }

        if (currentPage === 'login' && isAuthenticated) {
            this.navigate('dashboard');
            return false;
        }

        return true;
    }
}

// ============================================
// Login Page Controller
// ============================================

class LoginController {
    constructor() {
        this.form = document.getElementById('loginForm');
        this.emailInput = document.getElementById('email');
        this.passwordInput = document.getElementById('password');
        this.togglePasswordBtn = document.querySelector('.toggle-password');
        this.googleBtn = document.getElementById('googleBtn');
        this.microsoftBtn = document.getElementById('microsoftBtn');
        this.ssoBtn = document.getElementById('ssoBtn');

        if (this.form) {
            this.init();
        }
    }

    init() {
        this.bindEvents();
    }

    bindEvents() {
        // Form submission
        this.form.addEventListener('submit', (e) => this.handleLogin(e));

        // Password toggle
        if (this.togglePasswordBtn) {
            this.togglePasswordBtn.addEventListener('click', () => this.togglePassword());
        }

        // Email validation on blur
        if (this.emailInput) {
            this.emailInput.addEventListener('blur', () => this.validateEmail());
            this.emailInput.addEventListener('input', () => this.clearEmailValidation());
        }

        // Social logins
        if (this.googleBtn) {
            this.googleBtn.addEventListener('click', () => this.handleSocialLogin('google'));
        }
        if (this.microsoftBtn) {
            this.microsoftBtn.addEventListener('click', () => this.handleSocialLogin('microsoft'));
        }
        if (this.ssoBtn) {
            this.ssoBtn.addEventListener('click', () => this.handleSSOLogin());
        }

        // Forgot password
        const forgotLink = document.querySelector('.forgot-link');
        if (forgotLink) {
            forgotLink.addEventListener('click', (e) => this.handleForgotPassword(e));
        }

        // Back link
        const backLink = document.querySelector('.back-link');
        if (backLink) {
            backLink.addEventListener('click', (e) => {
                e.preventDefault();
                this.showToast('Back navigation - would return to landing page');
            });
        }

        // Sign up link
        const signupLink = document.querySelector('.signup-link');
        if (signupLink) {
            signupLink.addEventListener('click', (e) => {
                e.preventDefault();
                this.showToast('Sign up flow would start here');
            });
        }
    }

    togglePassword() {
        const type = this.passwordInput.type === 'password' ? 'text' : 'password';
        this.passwordInput.type = type;
        
        const eyeOpen = this.togglePasswordBtn.querySelector('.eye-open');
        const eyeClosed = this.togglePasswordBtn.querySelector('.eye-closed');
        
        if (type === 'text') {
            eyeOpen.classList.add('hidden');
            eyeClosed.classList.remove('hidden');
        } else {
            eyeOpen.classList.remove('hidden');
            eyeClosed.classList.add('hidden');
        }
    }

    validateEmail() {
        const email = this.emailInput.value;
        const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        const statusIcon = this.emailInput.parentElement.querySelector('.input-status');
        
        if (email && isValid && statusIcon) {
            statusIcon.classList.remove('hidden');
        }
    }

    clearEmailValidation() {
        const statusIcon = this.emailInput.parentElement.querySelector('.input-status');
        if (statusIcon) {
            statusIcon.classList.add('hidden');
        }
    }

    handleLogin(e) {
        e.preventDefault();

        const email = this.emailInput?.value;
        const password = this.passwordInput?.value;

        if (!email || !password) {
            this.showToast('Please enter both email and password', 'error');
            return;
        }

        // Validate email format
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            this.showToast('Please enter a valid email address', 'error');
            return;
        }

        // For prototype: Accept any credentials
        const user = this.createUserFromEmail(email);
        this.performLogin(user);
    }

    handleSocialLogin(provider) {
        const providerNames = {
            google: 'Google',
            microsoft: 'Microsoft'
        };

        this.showToast(`Connecting to ${providerNames[provider]}...`);

        // Simulate OAuth delay
        setTimeout(() => {
            const user = {
                ...CONFIG.DEFAULT_USER,
                provider: provider
            };
            this.performLogin(user);
        }, 1000);
    }

    handleSSOLogin() {
        this.showToast('SSO login - Enter your company domain');
        
        const domain = prompt('Enter your company domain (e.g., company.com):');
        
        if (domain) {
            const user = {
                ...CONFIG.DEFAULT_USER,
                email: `user@${domain}`,
                provider: 'sso'
            };
            this.performLogin(user);
        }
    }

    handleForgotPassword(e) {
        e.preventDefault();
        this.showToast('Password reset link would be sent to your email');
    }

    createUserFromEmail(email) {
        const emailPart = email.split('@')[0];
        const nameParts = emailPart.split(/[._-]/);
        const firstName = this.capitalize(nameParts[0] || 'User');
        const lastName = this.capitalize(nameParts[1] || '');
        const fullName = lastName ? `${firstName} ${lastName}` : firstName;
        
        return {
            name: fullName,
            email: email,
            role: 'Admin',
            avatar: this.getInitials(fullName),
            provider: 'email'
        };
    }

    performLogin(user) {
        // Show loading state
        const submitBtn = this.form.querySelector('button[type="submit"]');
        const originalContent = submitBtn.innerHTML;
        
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
            <svg class="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10" stroke-opacity="0.25"/>
                <path d="M12 2a10 10 0 0 1 10 10" stroke-opacity="1"/>
            </svg>
            Signing in...
        `;

        // Simulate API delay
        setTimeout(() => {
            SessionManager.setSession(user);
            Router.navigate('dashboard');
        }, 1200);
    }

    showToast(message, type = 'info') {
        // Remove existing toast
        const existingToast = document.querySelector('.toast');
        if (existingToast) {
            existingToast.remove();
        }

        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;
        
        const bgColor = type === 'error' ? '#ef4444' : '#1a1a3a';
        
        toast.style.cssText = `
            position: fixed;
            bottom: 24px;
            left: 50%;
            transform: translateX(-50%);
            background: ${bgColor};
            color: #fff;
            padding: 14px 28px;
            border-radius: 12px;
            font-size: 14px;
            font-weight: 500;
            z-index: 1000;
            box-shadow: 0 10px 40px rgba(0,0,0,0.2);
            animation: toastIn 0.3s ease;
        `;

        document.body.appendChild(toast);

        setTimeout(() => {
            toast.style.animation = 'toastOut 0.3s ease forwards';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    capitalize(str) {
        return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    }

    getInitials(name) {
        return name
            .split(' ')
            .map(part => part.charAt(0))
            .join('')
            .toUpperCase()
            .slice(0, 2);
    }
}

// ============================================
// Dashboard Controller
// ============================================

class DashboardController {
    constructor() {
        this.logoutBtn = document.getElementById('logoutBtn');
        this.user = SessionManager.getCurrentUser();

        if (document.body.classList.contains('dashboard-page')) {
            this.init();
        }
    }

    init() {
        this.updateUserInfo();
        this.updateDate();
        this.bindEvents();
    }

    updateUserInfo() {
        if (!this.user) return;

        // Update sidebar user name
        const sidebarUserName = document.getElementById('sidebarUserName');
        if (sidebarUserName) {
            sidebarUserName.textContent = this.user.name;
        }

        // Update header user name
        const headerUserName = document.getElementById('headerUserName');
        if (headerUserName) {
            headerUserName.textContent = this.user.name;
        }

        // Update welcome message
        const welcomeName = document.getElementById('welcomeName');
        if (welcomeName) {
            const firstName = this.user.name.split(' ')[0];
            welcomeName.textContent = firstName;
        }

        // Update avatar
        const userAvatar = document.getElementById('userAvatar');
        if (userAvatar) {
            userAvatar.textContent = this.user.avatar || this.getInitials(this.user.name);
        }
    }

    updateDate() {
        const dateElement = document.getElementById('currentDate');
        if (dateElement) {
            const options = { month: 'short', day: 'numeric', year: 'numeric' };
            const today = new Date().toLocaleDateString('en-US', options);
            dateElement.textContent = today;
        }
    }

    bindEvents() {
        // Logout button
        if (this.logoutBtn) {
            this.logoutBtn.addEventListener('click', () => this.handleLogout());
        }

        // Navigation links
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => this.handleNavClick(e));
        });

        // Action buttons
        const actionBtns = document.querySelectorAll('.action-btn');
        actionBtns.forEach(btn => {
            btn.addEventListener('click', (e) => this.handleActionClick(e));
        });

        // Workspace cards
        const workspaceCards = document.querySelectorAll('.workspace-card');
        workspaceCards.forEach(card => {
            card.addEventListener('click', () => this.handleWorkspaceClick(card));
        });

        // Collapse sidebar button
        const collapseBtn = document.querySelector('.collapse-btn');
        if (collapseBtn) {
            collapseBtn.addEventListener('click', () => this.toggleSidebar());
        }
    }

    handleLogout() {
        const confirmed = confirm('Are you sure you want to sign out?');
        
        if (confirmed) {
            SessionManager.clearSession();
            Router.navigate('login');
        }
    }

    handleNavClick(e) {
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => item.classList.remove('active'));
        
        const parentItem = e.target.closest('.nav-item');
        if (parentItem) {
            parentItem.classList.add('active');
        }
    }

    handleActionClick(e) {
        const btn = e.target.closest('.action-btn');
        const text = btn?.textContent?.trim();
        
        if (text) {
            this.showToast(`${text} - Feature coming soon!`);
        }
    }

    handleWorkspaceClick(card) {
        const name = card.querySelector('.workspace-name')?.textContent;
        if (name) {
            this.showToast(`Opening "${name}"...`);
        }
    }

    toggleSidebar() {
        const sidebar = document.querySelector('.sidebar');
        const mainContent = document.querySelector('.main-content');
        
        sidebar.classList.toggle('collapsed');
        mainContent.classList.toggle('sidebar-collapsed');
    }

    showToast(message) {
        const existingToast = document.querySelector('.toast');
        if (existingToast) {
            existingToast.remove();
        }

        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        toast.style.cssText = `
            position: fixed;
            bottom: 24px;
            right: 24px;
            background: #1a1a3a;
            color: #fff;
            padding: 14px 24px;
            border-radius: 12px;
            border: 1px solid #2a2a4a;
            font-size: 14px;
            font-weight: 500;
            z-index: 1000;
            box-shadow: 0 10px 40px rgba(0,0,0,0.3);
            animation: toastIn 0.3s ease;
        `;

        document.body.appendChild(toast);

        setTimeout(() => {
            toast.style.animation = 'toastOut 0.3s ease forwards';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    getInitials(name) {
        return name
            .split(' ')
            .map(part => part.charAt(0))
            .join('')
            .toUpperCase()
            .slice(0, 2);
    }
}

// ============================================
// Global Styles for Animations
// ============================================

const globalStyles = document.createElement('style');
globalStyles.textContent = `
    @keyframes toastIn {
        from {
            opacity: 0;
            transform: translateX(-50%) translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
    }
    
    @keyframes toastOut {
        from {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
        to {
            opacity: 0;
            transform: translateX(-50%) translateY(20px);
        }
    }
    
    @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
    
    .animate-spin {
        animation: spin 1s linear infinite;
    }
    
    .sidebar.collapsed {
        width: 72px;
    }
    
    .sidebar.collapsed .nav-link span,
    .sidebar.collapsed .nav-section-title,
    .sidebar.collapsed .user-info,
    .sidebar.collapsed .nav-badge {
        display: none;
    }
    
    .main-content.sidebar-collapsed {
        margin-left: 72px;
    }
    
    /* Input focus glow */
    .form-group input:focus {
        animation: inputGlow 0.3s ease;
    }
    
    @keyframes inputGlow {
        0% { box-shadow: 0 0 0 0 rgba(139, 92, 246, 0.4); }
        100% { box-shadow: 0 0 0 4px rgba(139, 92, 246, 0.1); }
    }
`;
document.head.appendChild(globalStyles);

// ============================================
// Initialize Application
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Check route protection
    if (!Router.protectRoute()) {
        return;
    }

    // Initialize appropriate controller
    const currentPage = Router.getCurrentPage();
    
    if (currentPage === 'login') {
        new LoginController();
    } else if (currentPage === 'dashboard') {
        new DashboardController();
    }

    console.log('🚀 Vornyx Media Prototype v2 initialized');
    console.log('📍 Current page:', currentPage);
    console.log('🔐 Authenticated:', SessionManager.isAuthenticated());
});

// ============================================
// Export for testing
// ============================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        SessionManager,
        Router,
        LoginController,
        DashboardController,
        CONFIG
    };
}
