# Product Carousel Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Transform the static `ProductScreenshot` component into an interactive, auto-playing product carousel with progress indicators, inspired by Stripe.

**Architecture:** We will convert `ProductScreenshot.tsx` into a stateful Client Component that manages an `activeIndex` and `progress`. A `useEffect` interval loop will auto-advance the carousel. The UI will be split into a two-column grid (tabs on the left, screenshot on the right).

**Tech Stack:** React (Next.js App Router Client Component), Tailwind CSS v4, Framer Motion

---

### Task 1: Component Data and State Setup

**Files:**
- Modify: `components/ProductScreenshot.tsx:1-24`

**Step 1: Write the preliminary state and data setup**

Update the component imports to include React hooks and `AnimatePresence`, define the `features` data array, and add the state variables inside the component.

```tsx
"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { LayoutDashboard, FileText, Wrench } from "lucide-react";

const features = [
  {
    id: "dashboard",
    title: "Visão Geral Centralizada",
    description: "Acompanhe orçamentos, OSs abertas e faturamento em tempo real.",
    imgSrc: "/images/product/dashboard-main@2x.webp",
    icon: LayoutDashboard,
  },
  {
    id: "os",
    title: "Ordem de Serviço",
    description: "Controle todo o ciclo de vida da manutenção, do recebimento à entrega.",
    imgSrc: "/images/product/dashboard-main@2x.webp", // Placeholder
    icon: Wrench,
  },
  {
    id: "orçamentos",
    title: "Orçamentos Ágeis",
    description: "Gere orçamentos profissionais em segundos e envie direto ao cliente.",
    imgSrc: "/images/product/dashboard-main@2x.webp", // Placeholder
    icon: FileText,
  }
];

export function ProductScreenshot() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // ... rest of component
```

**Step 2: Start dev server to verify build passes**

Run: `npm run dev`
Expected: Passes

**Step 3: Commit**

```bash
git add components/ProductScreenshot.tsx
git commit -m "feat: Add carousel state and features data structure"
```

---

### Task 2: Auto-Play Interval Logic

**Files:**
- Modify: `components/ProductScreenshot.tsx`

**Step 1: Write the `useEffect` auto-play logic**

Add the interval logic just below the state declarations.

```tsx
  useEffect(() => {
    if (isHovered) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setActiveIndex((current) => (current + 1) % features.length);
          return 0;
        }
        return prev + 2; // ~5 seconds total duration
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isHovered, activeIndex]);
```

**Step 2: Commit**

```bash
git add components/ProductScreenshot.tsx
git commit -m "feat: Implement auto-play interval for carousel"
```

---

### Task 3: Build the Two-Column Layout & Tabs

**Files:**
- Modify: `components/ProductScreenshot.tsx`

**Step 1: Restructure the JSX layout and add the Feature Tabs**

Replace the central `motion.div` wrapper with a grid containing the tabs on the left.

```tsx
        {/* Replace the single max-w-5xl div with this layout */}
        <div 
          className="mx-auto max-w-6xl grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8 items-center"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Left Column: Tabs */}
          <div className="flex flex-col gap-4 lg:col-span-4 max-lg:order-2">
            {features.map((feature, idx) => {
              const isActive = activeIndex === idx;
              return (
                <button
                  key={feature.id}
                  onClick={() => {
                    setActiveIndex(idx);
                    setProgress(0);
                  }}
                  className={`relative flex flex-col items-start rounded-xl p-5 text-left transition-all overflow-hidden ${
                    isActive 
                      ? "bg-white shadow-lg ring-1 ring-gray-200" 
                      : "hover:bg-gray-50 opacity-70 hover:opacity-100"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <feature.icon className={`h-5 w-5 ${isActive ? "text-brand-primary" : "text-gray-500"}`} />
                    <h3 className={`font-semibold ${isActive ? "text-gray-900" : "text-gray-700"}`}>
                      {feature.title}
                    </h3>
                  </div>
                  <p className={`mt-2 text-sm ${isActive ? "text-gray-600" : "text-gray-500"}`}>
                    {feature.description}
                  </p>
                  
                  {/* Progress Bar */}
                  {isActive && (
                    <motion.div
                      className="absolute bottom-0 left-0 h-1 bg-brand-primary"
                      initial={{ width: "0%" }}
                      animate={{ width: \`${progress}%\` }}
                      transition={{ duration: 0.1, ease: "linear" }}
                    />
                  )}
                </button>
              );
            })}
          </div>
          
          {/* Right Column: Showcase (Setup for Task 4) */}
          <div className="relative lg:col-span-8 max-lg:order-1">
             {/* ... existing showcase code will go here ... */}
          </div>
        </div>
```

**Step 2: Commit**

```bash
git add components/ProductScreenshot.tsx
git commit -m "feat: Build carousel grid layout and interactive tabs"
```

---

### Task 4: Animate the Image Transitions

**Files:**
- Modify: `components/ProductScreenshot.tsx`

**Step 1: Wrap the image in `AnimatePresence` inside the showcase column**

```tsx
          {/* Right Column: Showcase */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative lg:col-span-8 max-lg:order-1"
          >
            <div className="absolute -inset-8 -z-10 rounded-3xl bg-brand-secondary/20 blur-3xl" />

            <div className="overflow-hidden rounded-xl bg-white shadow-2xl">
              {/* Browser chrome */}
              <div className="flex items-center gap-2 border-b border-gray-200 bg-gray-50 px-4 py-3">
                <div className="flex gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-red-400" />
                  <div className="h-3 w-3 rounded-full bg-yellow-400" />
                  <div className="h-3 w-3 rounded-full bg-green-400" />
                </div>
                <div className="ml-4 flex-1 rounded-md bg-gray-200 px-4 py-1.5 text-center text-xs text-gray-500">
                  app.integra-erp.app.br
                </div>
              </div>

              {/* Dashboard screenshot with transitions */}
              <div className="relative aspect-video bg-gray-100 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIndex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={features[activeIndex].imgSrc}
                      alt={features[activeIndex].title}
                      fill
                      className="object-cover object-top"
                      priority={activeIndex === 0}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
```

**Step 2: Start dev server and manually test**

Test steps: The carousel should auto-play, pause on hover, highlight active tab, and smoothly transition between features.

**Step 3: Commit**

```bash
git add components/ProductScreenshot.tsx
git commit -m "feat: Add AnimatePresence transitions to carousel images"
```
