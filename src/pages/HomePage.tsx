// import { useState, useCallback, useRef } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { LayoutTemplate, GripVertical, Code, ArrowRight, Mail } from 'lucide-react';

// /** 3D tilt card for home - mouse-follow perspective */
// function HomeCard3D({
//   children,
//   className = '',
//   entranceDelay = 0,
//   onClick,
// }: {
//   children: React.ReactNode;
//   className?: string;
//   entranceDelay?: number;
//   onClick?: () => void;
// }) {
//   const ref = useRef<HTMLDivElement>(null);
//   const [tilt, setTilt] = useState({ x: 0, y: 0 });

//   const onMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
//     if (!ref.current) return;
//     const rect = ref.current.getBoundingClientRect();
//     const x = (e.clientX - rect.left) / rect.width - 0.5;
//     const y = (e.clientY - rect.top) / rect.height - 0.5;
//     setTilt({ x: -y * 14, y: x * 14 });
//   }, []);

//   const onMouseLeave = useCallback(() => setTilt({ x: 0, y: 0 }), []);

//   return (
//     <div
//       ref={ref}
//       className={`home-card-3d cursor-pointer h-full min-h-[260px] ${className}`}
//       onClick={onClick}
//       onMouseMove={onMouseMove}
//       onMouseLeave={onMouseLeave}
//       style={{ animationDelay: `${entranceDelay}ms` }}
//     >
//       <div
//         className="home-card-3d-inner h-full"
//         style={
//           {
//             '--tilt-x': `${tilt.x}deg`,
//             '--tilt-y': `${tilt.y}deg`,
//           } as React.CSSProperties
//         }
//       >
//         {children}
//       </div>
//     </div>
//   );
// }

// const cards = [
//   {
//     id: 'templates',
//     title: 'Templates',
//     description: 'Choose from branded email templates and start in seconds',
//     icon: LayoutTemplate,
//     href: '/templates',
//     gradient: 'from-violet-500/10 via-primary/5 to-fuchsia-500/10',
//     iconBg: 'bg-primary/15 text-primary',
//     ctaColor: 'text-primary',
//   },
//   {
//     id: 'drag-drop',
//     title: 'Drag and drop',
//     description: 'Build your email with blocks—no code needed',
//     icon: GripVertical,
//     href: '/editor',
//     gradient: 'from-emerald-500/10 via-teal-500/5 to-cyan-500/10',
//     iconBg: 'bg-emerald-500/15 text-emerald-600',
//     ctaColor: 'text-emerald-600',
//   },
//   {
//     id: 'code',
//     title: 'Code your own',
//     description: 'Write custom HTML for full control',
//     icon: Code,
//     href: '/code-editor',
//     gradient: 'from-amber-500/10 via-orange-500/5 to-rose-500/10',
//     iconBg: 'bg-amber-500/15 text-amber-600',
//     ctaColor: 'text-amber-600',
//   },
// ];

// export default function HomePage() {
//   const navigate = useNavigate();

//   return (
//     <div className="min-h-screen bg-[#fafbfc] overflow-x-hidden">
//       {/* Subtle grid pattern */}
//       <div className="fixed inset-0 bg-[linear-gradient(to_right,hsl(220_13%_91%_/_0.6)_1px,transparent_1px),linear-gradient(to_bottom,hsl(220_13%_91%_/_0.6)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" aria-hidden />

//       {/* Menu bar */}
//       <nav className="sticky top-0 z-50 w-full border-b border-border/80 bg-white/90 backdrop-blur-md shadow-sm">
//         <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
//           <button
//             onClick={() => navigate('/')}
//             className="flex items-center gap-2 text-foreground hover:opacity-90 transition-opacity"
//           >
//             <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
//               <Mail className="h-5 w-5" />
//             </div>
//             <span className="text-lg font-semibold tracking-tight">Custom Email Template</span>
//           </button>
//           <div className="flex items-center gap-1">
//             <button
//               onClick={() => navigate('/templates')}
//               className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors"
//             >
//               Templates
//             </button>
//             <button
//               onClick={() => navigate('/editor')}
//               className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors"
//             >
//               Editor
//             </button>
//             <button
//               onClick={() => navigate('/code-editor')}
//               className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors"
//             >
//               Code
//             </button>
//           </div>
//         </div>
//       </nav>

//       {/* Main content */}
//       <main className="relative flex min-h-[calc(100vh-3.5rem)] flex-col items-center justify-center px-4 py-12 sm:px-6 sm:py-16">
//         {/* Hero */}
//         <header className="text-center mb-12 sm:mb-16">
//           <h1 className="text-3xl font-bold text-foreground tracking-tight sm:text-4xl md:text-5xl mb-3">
//             Custom Email Template
//           </h1>
//           <p className="text-base text-muted-foreground sm:text-lg max-w-lg mx-auto">
//             Create professional emails with templates, drag-and-drop, or your own code.
//           </p>
//         </header>

//         {/* 3 cards */}
//         <div className="grid w-full max-w-4xl grid-cols-1 gap-6 sm:gap-8 md:grid-cols-3">
//           {cards.map((card, index) => (
//             <HomeCard3D
//               key={card.id}
//               entranceDelay={index * 120}
//               onClick={() => navigate(card.href)}
//             >
//               <div className={`h-full rounded-2xl border border-border/80 bg-white/90 backdrop-blur-sm overflow-hidden bg-gradient-to-br ${card.gradient} shadow-[0_1px_3px_rgba(0,0,0,0.05)] hover:border-primary/20 hover:shadow-lg transition-all duration-300`}>
//                 <div className="p-8 flex flex-col items-center text-center min-h-[260px] justify-between">
//                   <div className={`w-16 h-16 rounded-2xl ${card.iconBg} flex items-center justify-center shadow-sm`}>
//                     <card.icon className="w-8 h-8" strokeWidth={1.5} />
//                   </div>
//                   <div>
//                     <h2 className="text-xl font-semibold text-foreground mb-2">{card.title}</h2>
//                     <p className="text-sm text-muted-foreground leading-relaxed mb-6">
//                       {card.description}
//                     </p>
//                   </div>
//                   <span className={`inline-flex items-center gap-1.5 text-sm font-medium ${card.ctaColor}`}>
//                     Get started
//                     <ArrowRight className="w-4 h-4" />
//                   </span>
//                 </div>
//               </div>
//             </HomeCard3D>
//           ))}
//         </div>
//       </main>
//     </div>
//   );
// }

import React, { useState, useCallback, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LayoutTemplate, GripVertical, Code, ArrowRight, Mail, Sparkles, Github, Twitter, Linkedin, Heart } from 'lucide-react';
import AppNav from '@/components/AppNav';
import { useTheme } from '@/contexts/ThemeContext';

// 
// STYLES: Luxury Gold & Black Theme
// 
const styles = `
  @keyframes float {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-12px) rotate(2deg); }
  }

  @keyframes shimmer {
    0% { background-position: -200% center; }
    100% { background-position: 200% center; }
  }

  @keyframes pulse-slow {
    0%, 100% { opacity: 0.1; }
    50% { opacity: 0.2; }
  }

  /* Realistic Metallic Gold Text */
  .text-shine-gold {
    background: linear-gradient(
      to right,
      #bf953f 0%,
      #fcf6ba 25%,
      #b38728 50%,
      #fbf5b7 75%,
      #aa771c 100%
    );
    background-size: 200% auto;
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    animation: shimmer 8s linear infinite;
  }

  /* Card Glow Border */
  .luxury-card-wrapper::before {
    content: '';
    position: absolute;
    inset: -2px;
    border-radius: 24px;
    padding: 2px;
    background: linear-gradient(135deg, rgba(191,149,63,0.2), rgba(0,0,0,0), rgba(251,245,183,0.3));
    -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    opacity: 0.5;
    transition: opacity 0.5s ease;
    pointer-events: none;
  }

  .luxury-card-wrapper:hover::before {
    opacity: 1;
    background: linear-gradient(135deg, #bf953f, #fcf6ba, #d4af37);
  }

  .luxury-card-glow {
    position: absolute;
    inset: 0;
    border-radius: 24px;
    background: radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(191,149,63,0.15), transparent 50%);
    opacity: 0;
    transition: opacity 0.3s;
    pointer-events: none;
  }

  /* Footer specific styles */
  .footer-link {
    position: relative;
    transition: all 0.3s ease;
  }
  
  .footer-link::after {
    content: '';
    position: absolute;
    bottom: -2px;
    left: 0;
    width: 0;
    height: 1px;
    background: #d4af37;
    transition: width 0.3s ease;
  }

  .footer-link:hover::after {
    width: 100%;
  }
`;

//
// COMPONENT: Gold Dust Particle Background
//
const GoldDustBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId: number;
    let particles: { x: number; y: number; vx: number; vy: number; size: number; alpha: number }[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const createParticles = () => {
      particles = [];
      const count = 60; 
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          size: Math.random() * 2 + 0.5,
          alpha: Math.random() * 0.5 + 0.3,
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(218, 165, 32, ${p.alpha})`; 
        ctx.fill();

        particles.slice(i + 1).forEach((p2) => {
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 200) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(191, 149, 63, ${0.1 - dist / 2000})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resize);
    resize();
    createParticles();
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      <style>{`body { background-color: #000; }`}</style>
      <canvas 
        ref={canvasRef} 
        className="fixed inset-0 z-0" 
        style={{ background: 'radial-gradient(circle at 50% 50%, #0a0a0a, #000000)' }}
      />
    </>
  );
};

//
// COMPONENT: 3D Interactive Card
//
function GoldCard({
  children,
  onClick,
  className = '',
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<React.CSSProperties>({});

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 20; 
    const rotateY = (centerX - x) / 20;

    setStyle({
      transform: `perspective(1000px) rotateX(${-rotateX}deg) rotateY(${-rotateY}deg) scale3d(1.02, 1.02, 1.02)`,
      '--mouse-x': `${x}px`,
      '--mouse-y': `${y}px`,
    } as React.CSSProperties);
  };

  const handleMouseLeave = () => {
    setStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
    });
  };

  return (
    <div
      ref={ref}
      className={`luxury-card-wrapper relative rounded-3xl transition-transform duration-300 ease-out ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={style}
    >
      <div className="luxury-card-glow" style={style as React.CSSProperties}></div>
      <div className="relative h-full bg-black/60 backdrop-blur-md rounded-3xl p-8 border border-white/5 overflow-hidden">
        {children}
      </div>
    </div>
  );
}

//
// DATA
//
const features = [
  {
    title: "Templates",
    desc: "Access a curated library of premium email designs ready for deployment.",
    icon: LayoutTemplate,
    href: "/templates",
    gradient: "from-amber-500 to-yellow-500"
  },
  {
    title: "Visual Editor",
    desc: "Drag-and-drop elegance. Build sophisticated layouts without code.",
    icon: GripVertical,
    href: "/editor",
    gradient: "from-orange-500 to-amber-500"
  },
  {
    title: "Code Studio",
    desc: "Fine-tune every pixel with a powerful development environment.",
    icon: Code,
    href: "/code-editor",
    gradient: "from-yellow-600 to-orange-600"
  }
];

const footerLinks = {
  product: [
    { name: 'Features', href: '#' },
    { name: 'Templates', href: '/templates' },
    { name: 'Integrations', href: '#' },
    { name: 'Pricing', href: '#' },
  ],
  company: [
    { name: 'About', href: '#' },
    { name: 'Blog', href: '#' },
    { name: 'Careers', href: '#' },
    { name: 'Press Kit', href: '#' },
  ],
  legal: [
    { name: 'Terms of Service', href: '#' },
    { name: 'Privacy Policy', href: '#' },
    { name: 'Cookie Policy', href: '#' },
  ],
};

//
// PAGE COMPONENT
//
export default function HomePage() {
  const navigate = useNavigate();
  const { isLuxe } = useTheme();

  if (!isLuxe) {
    return (
      <div className="min-h-screen bg-background text-foreground flex flex-col">
        <AppNav />
        <main className="flex-1 flex flex-col items-center justify-center pt-28 pb-16 px-6">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight mb-3">
              Custom Email Template
            </h1>
            <p className="text-muted-foreground text-lg max-w-lg mx-auto">
              Create professional emails with templates, drag-and-drop, or your own code.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
            {features.map((item) => (
              <button
                key={item.title}
                type="button"
                onClick={() => navigate(item.href)}
                className="group text-left p-8 rounded-2xl border border-border bg-card hover:border-primary/50 hover:shadow-lg transition-all duration-200"
              >
                <div className={`w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5`}>
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">{item.desc}</p>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary group-hover:gap-2 transition-all">
                  Get started <ArrowRight className="w-4 h-4" />
                </span>
              </button>
            ))}
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden font-sans selection:bg-amber-500/30 selection:text-amber-100 flex flex-col">
      <style>{styles}</style>
      
      {/* Background Animation */}
      <GoldDustBackground />

      <AppNav />

      {/* Main Content */}
      <main className="relative z-10 flex-grow flex flex-col items-center justify-center pt-32 pb-24 px-6">
        {/* Hero Section */}
        <div className="text-center mb-6">
          <div className="text-6xl md:text-8xl font-bold tracking-tighter text-white mb-2">
            BEYOND
          </div>
          <div className="text-6xl md:text-8xl font-bold tracking-tighter text-shine-gold">
            IMAGINATION
          </div>
        </div>

        <p className="text-lg md:text-xl text-neutral-500 max-w-2xl text-center mb-20 leading-relaxed">
          Create emails that are not just read, but experienced. 
          Stunning templates, powerful tools, infinite possibilities.
        </p>

        {/* Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl mb-24">
          {features.map((item) => (
            <GoldCard 
              key={item.title} 
              onClick={() => navigate(item.href)}
              className="h-[320px]"
            >
              <div className="flex flex-col h-full justify-between relative z-10">
                <div>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} bg-opacity-10 flex items-center justify-center mb-6 shadow-lg transition-transform duration-500 hover:scale-110`}>
                    <item.icon className="w-6 h-6 text-black" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-neutral-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
                
                <div className="flex items-center gap-2 text-amber-400 group cursor-pointer mt-4">
                  <span className="text-sm font-semibold">Enter</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
                </div>
              </div>
            </GoldCard>
          ))}
        </div>

        {/* Divider with Gold Gradient */}
        <div className="w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent mb-24" />

        {/* Footer Section */}
        <footer className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-4 gap-12 text-left">
          
          {/* Brand Column */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-yellow-600 flex items-center justify-center">
                <Mail className="w-4 h-4 text-black" />
              </div>
              <span className="text-lg font-bold text-shine-gold">LUXEMAIL</span>
            </div>
            <p className="text-neutral-500 text-sm leading-relaxed mb-6">
              Premium email design platform for modern businesses and creators.
            </p>
            <div className="flex gap-4">
              {[Twitter, Linkedin, Github].map((Icon, i) => (
                <a key={i} href="#" className="text-neutral-500 hover:text-amber-400 transition-colors">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Product</h4>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="footer-link text-neutral-400 hover:text-white text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="footer-link text-neutral-400 hover:text-white text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="footer-link text-neutral-400 hover:text-white text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </footer>
      </main>

      {/* Bottom Copyright Bar */}
      <div className="relative z-10 w-full border-t border-white/5 py-6">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-neutral-600">
          <span>© {new Date().getFullYear()} LuxeMail Inc. All rights reserved.</span>
        </div>
      </div>
    </div>
  );
}