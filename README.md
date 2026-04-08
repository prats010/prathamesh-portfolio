# 🌌 Prathamesh Bhamare – Next-Gen 3D Web Portfolio

Link: https://prathamesh-portfolio-wheat.vercel.app/

Welcome to the open-source repository for my personal developer portfolio! This project was built to showcase my transition into AI/ML engineering, utilizing cutting-edge web technologies to deliver an immersive, cinema-grade experience on both desktop and mobile devices.

Feel free to browse the source code to see how the 3D embeds, interactive Framer Motion components, and scroll-hijacking visual layouts were built.

---

## 🚀 The Tech Stack

This portfolio is engineered using a robust, modern technology stack focused on raw speed, dynamic animations, and pristine SSR (Server-Side Rendering) patterns:

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router & Turbopack)
- **Core Library:** React 19
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) & Vanilla CSS
- **Animations & Routing:** [Framer Motion](https://www.framer.com/motion/)
- **3D Modeling & Rendering:** [Unicorn Studio](https://unicorn.studio/) SDK
- **Component Libraries / Inspiration:** Custom derivations heavily inspired by [Aceternity UI](https://ui.aceternity.com/)
- **Icons:** [Tabler Icons React](https://tabler.io/icons)
- **Contact API:** [Web3Forms](https://web3forms.com/) (Serverless Email Delivery)

---

## 🏗️ Detailed Section Breakdown & Animation Architecture

Every section of the portfolio is designed with bespoke animations and carefully tuned interactions. Below is a deep dive into how each section works:

### 1. The 3D Hero Section (`HeroSection.tsx`)
**The Goal:** Provide an immediate, jaw-dropping visual entry sequence.
- **The Core:** The background features a high-fidelity **3D Sci-Fi Helmet** modeled and rendered via the **Unicorn Studio** API network. It runs on a WebGL canvas injected directly via an embed script in a React `useEffect`.
- **The Animation (Scroll Hijacking):** The hero employs an advanced **Scroll Hijack** mechanic. Instead of normal scrolling, `onWheel` and `onTouchMove` event listeners intercept user input. These events feed mathematical vectors into a Framer Motion layout array, causing the 3D Helmet to dynamically **scale down (zoom out)** from `1.25x` to `0.92x` while rounding the borders.
- **Micro-interactions:** Floating data nodes (active projects, model accuracy) fade and translate gracefully based on interpolation arrays hooked directly to the scroll percentage. Mobile boundaries are mathematically enforced so the helmet fits perfectly.

### 2. About Me (`About.tsx`)
**The Goal:** A sleek transition into my professional background and key statistics.
- **The Core:** Clean, minimalist dark-mode grids showcasing AI/ML statistics using Tabler Icons.
- **The Animation:** Uses Framer Motion's `whileInView` observers coupled with staggered delays. As the user views the screen, invisible cards pop upwards (`y: 30` to `y: 0`) and fade into existence sequentially (delay intervals offset by `i * 0.1` seconds). The Download Resume button offers a subtle color-fill transition on hover.

### 3. Projects (`Projects.tsx` & `comet-card.tsx`)
**The Goal:** Highlight production-ready projects inside highly interactive visual wrappers.
- **The Core:** Employs heavily modified layout wrappers inspired by **Aceternity UI**. Projects are mapped from a static JSON-like array into dynamic cards with integrated GitHub and "Live Demo" routing.
- **The Animation:** The cards deploy **"Comet Animations"**—a specialized looping CSS gradient mask that orbits the border of the project card indefinitely, giving it a sci-fi "charging" effect. Clicking a project gracefully expands the card's data without abrupt DOM shifts.

### 4. My Inspirations (`IdolsCardStack.tsx` & `card-stack.tsx`)
**The Goal:** A creative, interactive way to showcase my idols (Max Verstappen, Rohit Sharma, Lionel Messi) beyond a boring list.
- **The Core:** A beautifully engineered **3D Fan Card Stack**. The data integrates imagery, dynamic text sizing, and custom left-bordered quote properties.
- **The Animation:** The cards use absolute positioning married to `Math.max` matrix offset formulas. Framer Motion dictates the scale, Z-index overlapping, and degree spread of every child card relative to the active parent card. 
- **Interaction Mechanics:** Includes an internal `setTimeout` cycle for a seamless 3-second auto-advance loop. The cards also natively support Framer Motion's `drag="x"` property, allowing the user to literally "flick" cards off the top of the deck to trigger the array reshuffle.

### 5. Contact Layer (`Contact.tsx`)
**The Goal:** A seamless, backend-free contact solution mimicking a high-end SaaS product.
- **The Core:** Fully integrates the **Web3Forms** serverless API. It skips intermediate mail clients entirely by establishing a direct `fetch` POST wrapper bridging the form state to Gmail.
- **The Animation:** Framer Motion handles the dynamic layout shifts of the Success/Error states. Upon dispatch, checkmarks elegantly slide up from underneath the submit button and automatically dissolve after 5 seconds using internal hooks.

### 6. The Floating Navigation Dock (`floating-dock.tsx`)
**The Core:** A highly polished dock navigation matrix inspired by MacOS interactions (derived from Aceternity UI patterns).
**The Animation:** It utilizes `useScroll()` and `useMotionValueEvent()` hook pipelines. When the user clears the 3D Hero section (calculated via `window.innerHeight * 0.8`), the dock dynamically drops down into view (`y: -20` to `y: 0`). For individual icons, moving the mouse triggers proximity-based `useTransform` logic that seamlessly magnifies the icon closest to the cursor.

---

## 🛠️ File Structure

```text
├── public/                 # Static assets, fonts, idols/ project images, and resume.pdf
├── src/
│   ├── app/
│   │   ├── page.tsx        # Main orchestrator component combining all sections
│   │   ├── layout.tsx      # Global HTML wrapper + Metadata schema
│   │   └── globals.css     # Hardcoded scrollbar & Tailwind overrides
│   ├── components/
│   │   ├── sections/       # Primary chunks of the UI (Hero, About, Projects, Contact, Idols)
│   │   └── ui/             # Reusable interactive atomic components (CardStack, Dock, TracingBeam, CometCard)
│   ├── data/               # Static raw database objects (Skills lists, Project arrays)
│   └── lib/                # Shared utilities and global Framer Motion easing parameters
├── .env.local              # Local environment variables securely stored
└── next.config.ts          # Turbopack and Image optimization config
```

---

## ⚡ Running it Locally

If you'd like to clone this and run your own version:

1. **Clone the repo**
   ```bash
   git clone https://github.com/prats010/prathamesh-portfolio.git
   cd prathamesh-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure the Environment**
   To make the Contact Form work locally, create a `.env.local` file at the root:
   ```env
   NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_web3forms_api_key_here
   ```

4. **Launch Development Server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to view the project in your browser. Note: Mobile testing over your network may require an `allowedDevOrigins` bypass in Next 16 depending on your router permissions.

---

## 🌍 Deployment

Built flawlessly to deploy seamlessly on [Vercel](https://vercel.com/).
All components are strictly optimized to compile ahead-of-time unless `'use client'` specific interactivity forces a client-side boundary. Don't forget to push your `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` to your Vercel Environment Variables!

*(Designed and built by Prathamesh Bhamare)*
