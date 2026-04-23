@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
@import "tailwindcss";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --color-gold-start: #fbbf24;
  --color-gold-end: #d97706;
}

@layer base {
  body {
    background-color: #0f172a; /* slate-900 - slightly lighter and more blue-ish */
    color: #f8fafc; /* slate-50 */
    background-image: radial-gradient(circle at 50% -20%, #1e293b 0%, #0f172a 100%);
    background-attachment: fixed;
  }
}

@layer components {
  .glass {
    background: rgba(255, 255, 255, 0.05);
    backdrop-filter: blur(8px);
    border: 1px solid rgba(255, 255, 255, 0.08);
  }

  .gold-gradient {
    background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
  }

  .input-dark {
    background: rgba(30, 41, 59, 0.5); /* slate-800 based */
    border: 1px solid rgba(255, 255, 255, 0.08);
    color: #fff;
    transition: all 0.2s ease;
  }

  .input-dark:focus {
    border-color: #fbbf24;
    outline: none;
    box-shadow: 0 0 0 1px #fbbf24;
  }

  .no-scrollbar::-webkit-scrollbar {
    display: none;
  }
}
