# Prathamesh Bhamare - Portfolio

A production-ready, highly interactive personal portfolio built with modern web technologies. Designed for seamless performance, stunning 3D aesthetics, and an exceptional mobile-first user experience.

## 🚀 Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router & Turbopack)
- **Language:** TypeScript
- **Styling:** Tailwind CSS / Vanilla CSS
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **3D Integrations:** Unicorn Studio Embeds
- **Icons:** Tabler Icons

## ✨ Key Features

- **3D Hero Interface:** Fully responsive hardware-accelerated 3D helmet model with dynamic, scroll-hijacked zoom-out animations.
- **Micro-interactions:** Custom Comet Cards, interactive glowing particle effects, and dynamic grid backgrounds.
- **Scroll Hijacking:** Polished, cinematic entrance animations mapped to window scrolling.
- **Responsive Navigation:** Floating dock component dynamically triggers on desktop and elegantly wraps on mobile viewports.
- **Idols Card Stack:** A custom 3D card swiping mechanism with autoplay loops built entirely on Framer Motion.
- **Contact Protocol:** Serverless API integration (Web3Forms) for immediate "Send to Email" contact functionality.

## ⚡ Setup / Local Deployment

1. Clone this repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set your environment variables in `.env.local` (ensure your Web3Forms access key is added):
   ```env
   NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_key_here
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000)

## 📌 Architecture Note
All major layout shifts and UI renders are powered dynamically via CSS or via lightweight Client Hooks (e.g., `useScroll`, resize listeners) keeping Main Layout SSR optimizations active whenever possible.

*(Designed and built by Prathamesh Bhamare)*
