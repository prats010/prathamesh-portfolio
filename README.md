# 🌌 Prathamesh Bhamare – Next-Gen 3D Web Portfolio

Welcome to the open-source repository for my personal developer portfolio! This project was built to showcase my transition into AI/ML engineering, utilizing cutting-edge web technologies to deliver an immersive, cinema-grade experience on both desktop and mobile devices.

Feel free to browse the source code to see how the 3D embeds, interactive Framer Motion components, and scroll-hijacking visual layouts were built.

---

## 🚀 The Tech Stack

This portfolio is engineered using a robust, modern technology stack focused on raw speed, dynamic animations, and pristine SSR (Server-Side Rendering) patterns:

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router & Turbopack)
- **Core Library:** React 19
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) & Native CSS
- **Animations & Interactions:** [Framer Motion](https://www.framer.com/motion/)
- **3D Integrations:** [Unicorn Studio](https://unicorn.studio/) SDK
- **Icons:** [Tabler Icons React](https://tabler.io/icons)
- **Contact API:** [Web3Forms](https://web3forms.com/) (Serverless Email Delivery)

---

## ✨ Standout Features & Architecture

This repository is packed with unique interactive components that deviate from standard templates.

### 1. Hardware-Accelerated 3D Hero (`HeroSection.tsx`)
- Embeds a fully responsive, high-poly 3D helmet model directly via a Unicorn Studio canvas.
- Features **Dynamic Scroll Hijacking:** Using the `onWheel` and `onTouchMove` listeners, the user triggers an animated zoom-out and shrink sequence mapped to actual wheel delta vectors, delaying the standard window scroll until the animation formally resolves to `progressRef.current >= 1`.
- Safe mobile bounds implemented mathematically so the model perfectly frames on small screens.

### 2. Autoplay 3D Card Stack (`IdolsCardStack.tsx` & `card-stack.tsx`)
- A custom-built 3D fanning stack of cards highlighting my inspirations.
- Features `useMotionValue` dragging, spring animations, and a seamless `setTimeout` looping mechanism.
- Responsive scaling using local state to recalculate overlap angles and sizes the moment the device orientation shifts (preventing awful hydration mismatch traps).

### 3. Serverless Contact Protocol (`Contact.tsx`)
- Features a secure `fetch()` connection directly to Web3Forms using a strict `POST` method.
- Complete with loading, success, and error interaction states inside a unified `useState`.

### 4. Advanced Navigation Mechanics
- Uses Aceternity's `FloatingDock` combined with `framer-motion`'s `useScroll()` & `useMotionValueEvent()` so the bottom navigation seamlessly appears from the ether only *after* the user clears the cinematic Hero intro.

---

## 🛠️ File Structure

```text
├── public/                 # Static assets, fonts, idols/ project images, and resume.pdf
├── src/
│   ├── app/
│   │   ├── page.tsx        # Main orchestrator component combining all sections
│   │   ├── layout.tsx      # Global HTML wrapper + Metadata schema
│   │   └── globals.css     # Hardcoded scrollbar & watermark override CSS
│   ├── components/
│   │   ├── sections/       # Primary chunks of the UI (Hero, About, Projects, Contact)
│   │   └── ui/             # Reusable interactive atomic components (CardStack, Dock, TracingBeam)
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
   # or yarn install / pnpm install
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
