@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 220 29% 6%;
    --card: 0 0% 100%;
    --card-foreground: 220 29% 6%;
    --popover: 0 0% 100%;
    --popover-foreground: 220 29% 6%;
    /* Raelo red (#ed1c24). No purple anywhere in the palette. */
    --primary: 358 85% 52%;
    --primary-foreground: 0 0% 100%;
    --secondary: 0 0% 96.1%;
    --secondary-foreground: 0 0% 9%;
    --muted: 0 0% 96.1%;
    --muted-foreground: 0 0% 45.1%;
    --accent: 0 0% 96.1%;
    --accent-foreground: 0 0% 9%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 0 0% 98%;
    --border: 0 0% 89.8%;
    --input: 0 0% 89.8%;
    --ring: 358 85% 52%;
    --chart-1: 12 76% 61%;
    --chart-2: 173 58% 39%;
    --chart-3: 197 37% 24%;
    --chart-4: 43 74% 66%;
    --chart-5: 27 87% 67%;
    --radius: 0.75rem;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    @apply bg-background text-foreground antialiased;
  }

  ::selection {
    background: #ed1c24;
    color: #ffffff;
  }
}

@layer components {
  .card {
    @apply rounded-2xl border border-black/[0.06] bg-white shadow-[0_1px_2px_rgba(8,13,22,0.04)];
  }

  .field {
    @apply h-11 w-full rounded-xl border border-black/10 bg-white px-3.5 text-sm text-[#080d16] outline-none transition placeholder:text-black/35 focus:border-[#ed1c24] focus:ring-4 focus:ring-[#ed1c24]/10 disabled:bg-black/[0.03] disabled:text-black/50;
  }

  .field-label {
    @apply mb-1.5 block text-sm font-semibold text-[#080d16];
  }

  .btn-primary {
    @apply inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#ed1c24] px-4 text-sm font-bold text-white shadow-sm transition hover:bg-[#d4171f] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ed1c24]/25 disabled:cursor-not-allowed disabled:opacity-60;
  }

  .btn-dark {
    @apply inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#080d16] px-4 text-sm font-bold text-white shadow-sm transition hover:bg-black focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-black/20 disabled:cursor-not-allowed disabled:opacity-60;
  }

  .btn-ghost {
    @apply inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-black/10 bg-white px-4 text-sm font-semibold text-[#080d16] transition hover:bg-black/[0.03] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-black/10 disabled:cursor-not-allowed disabled:opacity-60;
  }
}
