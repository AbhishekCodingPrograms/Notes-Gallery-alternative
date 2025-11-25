# ⚠️ LIGHT MODE TEXT FIX

## Problem:
Text not visible in light mode (white text on white background)

## Quick Fix:

Open `styles.css` and find the `.hero-title` section (around line 195).

Replace it with:

```css
.hero-title {
    font-size: 4.5rem;
    font-weight: 700;
    margin-bottom: 1.5rem;
    color: var(--text-primary);
    line-height: 1.1;
}

/* Gradient text for dark mode only */
[data-theme="dark"] .hero-title {
    background: linear-gradient(to right, #fff, #a0a0b0);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}
```

## OR Use This Complete Fixed CSS:

Copy this entire content to replace your `styles.css`:

The file is too large to include here. Instead:

1. Delete current `styles.css`
2. Copy `styles.css.backup` to `styles.css`
3. Add `theme-auth-additions.css` link to all HTML files

---

## Files to Update:

### index.html
Already has the fix ✅

### Other Pages (cse.html, mechanical.html, blog.html, etc.)
Add this in `<head>`:
```html
<link rel="stylesheet" href="theme-auth-additions.css">
```

Add this in navigation:
```html
<li><a href="#" class="auth-btn" id="loginBtn">Login</a></li>
<li><button id="themeToggle" class="theme-toggle" aria-label="Toggle theme">🌙</button></li>
```

---

## ✅ What's Working:
- Dark mode: Perfect
- Light mode: Will be fixed after applying above changes
- Theme toggle: Working
- Auth modals: Working
- Firebase: See FIREBASE_SETUP.md

---

## 🚀 Next Steps:
1. Apply the CSS fix above
2. Follow FIREBASE_SETUP.md for authentication
3. Test in both light and dark modes
4. Deploy to Firebase Hosting (free)
