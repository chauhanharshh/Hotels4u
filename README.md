# Uttrakhand Hotels4U — Next.js Website

## 🚀 Setup & Run

### 1. Dependencies install karein
```bash
npm install
```

### 2. Dev server start karein
```bash
npm run dev
```

Browser mein open karein: [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```
hotels4u/
├── app/
│   ├── globals.css       # Global styles + CSS variables + animations
│   ├── layout.js         # Root layout (metadata yahan hai)
│   └── page.js           # Main page — sab components yahan import hain
│
├── components/
│   ├── AOSInit.js        # AOS animation library initializer (client-only)
│   ├── Navbar.js         # Fixed navbar with scroll effect + mobile menu
│   ├── Hero.js           # Hero section with floating orbs, animations
│   ├── About.js          # About + stats + process cards
│   ├── Properties.js     # Featured properties grid
│   ├── Services.js       # Services cards grid
│   ├── Career.js         # Job listings
│   ├── Contact.js        # Contact form + info
│   └── Footer.js         # Footer with links
│
├── public/               # Yahan apni images rakhein (logo, property photos)
├── tailwind.config.js    # Custom colors, fonts, keyframes
├── postcss.config.js
├── next.config.js
├── jsconfig.json         # Path alias (@/ = root)
└── package.json
```

---

## 🎨 Customization

### Logo add karna
`components/Hero.js` mein `H4U` wala div ko replace karein:
```jsx
import Image from 'next/image'
// ...
<Image src="/logo.png" alt="Hotels4U Logo" width={320} height={320} />
```
Aur apni `logo.png` file `public/` folder mein rakhein.

### Property photos add karna
`components/Properties.js` mein emoji ko `<Image>` se replace karein aur photos `public/` mein rakhein.

### Contact form backend se connect karna
`components/Contact.js` ke `handleSubmit` function mein apna API call lagaein:
```js
await fetch('/api/contact', {
  method: 'POST',
  body: JSON.stringify(formData),
})
```

### Colors change karna
`app/globals.css` mein `:root` variables update karein.

---

## 🛠️ Build for Production
```bash
npm run build
npm start
```

## 📦 Tech Stack
- **Next.js 14** — App Router
- **Tailwind CSS** — Utility-first styling
- **AOS** — Animate On Scroll
- **Google Fonts** — Playfair Display + Inter
