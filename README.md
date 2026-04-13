# Alpha Bank — Banking Without Limits

A high-end, fully responsive, animated banking website that competes visually with HSBC, Chase, and Revolut. Built with pure HTML, CSS, and JavaScript — premium fintech UI with glassmorphism, gradient animations, and micro-interactions.

---

## 🌟 Live Pages

| Page | Path | Description |
|------|------|-------------|
| **Home** | `index.html` | Marketing landing page |
| **Login** | `login.html` | Modern banking login |
| **Sign Up** | `signup.html` | Multi-step account creation |
| **Forgot Password** | `forgot-password.html` | Email-based password recovery |
| **Customer Dashboard** | `dashboard.html` | Personal banking interface |
| **Admin Dashboard** | `admin.html` | Admin control panel |

---

## 🎯 Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| **Customer** | demo@alphabank.com | password123 |
| **Admin** | admin@alphabank.com | admin123 |

---

## ✅ Completed Features

### 🏠 Marketing Home Page (`index.html`)
- [x] Animated hero section with floating credit cards (3D tilt effect on mouse move)
- [x] Continuous gradient orb background animations
- [x] Moving light streaks effect
- [x] Features section (8 cards with icon hover animations + glow top border)
- [x] Dashboard preview mock UI with animated chart bars
- [x] Services section (4 service cards)
- [x] Animated counter statistics (customers, transactions, countries, satisfaction)
- [x] Testimonials carousel (auto-slide + touch support + dot navigation)
- [x] Live currency converter (USD, EUR, GBP, NGN, JPY)
- [x] Call-to-action section with glowing button
- [x] Full footer with social links
- [x] Toast notification system
- [x] Scroll-based reveal animations (fade, slide from left/right)
- [x] Day/Night mode toggle (smooth transition)
- [x] Responsive navbar with hamburger menu
- [x] Smooth page transitions

### 🔐 Auth Pages
- [x] **Login** — social auth buttons, show/hide password, demo credentials, redirect to dashboard/admin
- [x] **Signup** — 3-step wizard (Personal → Security → Verify), password strength meter, OTP input, account type selection
- [x] **Forgot Password** — email submission, 15-minute countdown timer, step confirmation view

### 💳 Customer Dashboard (`dashboard.html`)
- [x] Animated sidebar with section navigation
- [x] Overview: 4 balance cards, quick actions
- [x] Spending chart (weekly/monthly/quarterly/yearly toggle)
- [x] Category donut chart
- [x] Recent transactions table with status badges
- [x] Currency holdings (USD, EUR, GBP)
- [x] Savings goals with animated progress bars
- [x] All Transactions view with search + filter
- [x] Cards management with freeze/settings
- [x] Analytics section (cash flow + savings trend charts)
- [x] Account overview
- [x] Profile section
- [x] Settings with theme toggle
- [x] Send Money modal (quick contacts, amount shortcuts, processing animation)
- [x] Mobile responsive with sliding sidebar

### ⚙️ Admin Dashboard (`admin.html`)
- [x] KPI cards with animated counters (users, revenue, transactions, fraud alerts)
- [x] Transaction volume line chart (daily)
- [x] Revenue breakdown donut chart
- [x] Fraud alerts panel (with hold/dismiss/approve actions)
- [x] Recent signups panel
- [x] System health status (API, Core Banking, Auth, Payments)
- [x] User management table (search, filter, view/edit/suspend)
- [x] All Transactions table (risk badges, approve/flag actions)
- [x] Security center (threat blocking, active alerts, 2FA stats)
- [x] Analytics section (growth charts, geographic distribution, revenue vs target)
- [x] Audit log table
- [x] System settings

---

## 🎨 Design System

### Colors
- **Primary**: Electric Blue `#2563EB`
- **Accent**: Neon Purple `#7C3AED`
- **Cyan**: `#06B6D4`
- **Gold**: `#F59E0B`
- **Success**: `#00C853`
- **Danger**: `#FF4444`

### Typography
- **Headings**: Space Grotesk (700–900)
- **Body**: Inter (300–700)

### Design Style
- Glassmorphism (`backdrop-filter: blur`, semi-transparent backgrounds)
- Soft shadows + glowing elements
- Gradient backgrounds with floating orbs
- CSS custom properties for seamless day/night mode switching
- Mobile-first responsive grid system

---

## 📁 File Structure

```
├── index.html              # Marketing landing page
├── login.html              # Login page
├── signup.html             # Multi-step signup
├── forgot-password.html    # Password recovery
├── dashboard.html          # Customer dashboard
├── admin.html              # Admin control panel
│
├── css/
│   ├── style.css           # Core styles, animations, variables
│   ├── auth.css            # Auth page styles
│   ├── dashboard.css       # Dashboard/sidebar styles
│   └── admin.css           # Admin-specific styles
│
└── js/
    ├── main.js             # Landing page JS (carousel, counters, currency)
    ├── dashboard.js        # Customer dashboard JS (charts, modals)
    └── admin.js            # Admin dashboard JS (charts, tables)
```

---

## 🔧 Tech Stack

| Technology | Purpose |
|-----------|---------|
| HTML5 | Semantic markup |
| CSS3 | Glassmorphism, animations, CSS variables |
| Vanilla JS | DOM manipulation, interactivity |
| Chart.js (CDN) | Interactive charts (bar, line, donut) |
| Font Awesome (CDN) | Icons |
| Google Fonts | Inter + Space Grotesk typography |

---

## 🚀 Animations Implemented

1. **Floating gradient orbs** — CSS keyframe animations on background blobs
2. **Light streaks** — Moving horizontal gradient lines
3. **Credit card floating** — 3D rotation + vertical float + mouse tilt
4. **Scroll reveals** — IntersectionObserver fade/slide in
5. **Animated counters** — Eased number counting on scroll into view
6. **Button hover** — Glow shadow + translate Y + ripple effect
7. **Loading bar** — Simulated progress on page load
8. **Toast notifications** — Slide in/out with CSS keyframes
9. **Carousel** — CSS transform translate with touch/swipe support
10. **Dashboard float** — Dashboard preview gently bobs up and down
11. **Chart bars** — CSS scale grow animation on load
12. **Logo pulse** — Box shadow glow pulse animation
13. **Theme transition** — CSS custom property transitions (0.5s ease)

---

## 🔮 Recommended Next Steps

- [ ] Connect RESTful Table API for real data persistence
- [ ] Add WebSocket for real-time balance/notification updates
- [ ] Implement biometric/passkey authentication
- [ ] Build investment portfolio screen with live crypto prices
- [ ] Add PDF statement download (client-side via jsPDF)
- [ ] Dark mode system preference detection (`prefers-color-scheme`)
- [ ] Skeleton loading screens on data fetch
- [ ] Currency converter with live exchange rate API
- [ ] Push notification support (Service Worker)
- [ ] Accessibility audit (ARIA roles, keyboard navigation)
