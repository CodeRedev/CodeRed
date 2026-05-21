import { useState } from 'react';

const socialLinks = [
  { name: 'Discord Community', url: 'https://discord.gg/SjUpdASBxV', icon: <i className="fa-brands fa-discord"></i>, color: '#5865F2' },
  { name: 'Discord Store', url: 'https://discord.gg/ffqqmk6Urt', icon: <i className="fa-brands fa-discord"></i>, color: '#7289DA' },
  { name: 'TikTok', url: 'https://tiktok.com/@coderedev', icon: <i className="fa-brands fa-tiktok"></i>, color: '#FF0050' },
  { name: 'GitHub', url: 'https://github.com/coderedev', icon: <i className="fa-brands fa-github"></i>, color: '#8B949E' },
  { name: 'Tebex Store', url: 'https://yourstore.tebex.io', icon: <i className="fas fa-store"></i>, color: '#2ECC71', disabled: true },
];

const services = [
  { icon: <i className="fa-solid fa-car"></i>, text: 'Custom Vehicle Development' },
  { icon: <i className="fa-solid fa-tshirt"></i>, text: 'Clothing & EUP Modding' },
  { icon: <i className="fa-solid fa-gear"></i>, text: 'Custom FiveM Scripts' },
  { icon: <i className="fa-solid fa-paint-brush"></i>, text: 'UI/UX Design' },
  { icon: <i className="fa-solid fa-bolt"></i>, text: 'Code Optimization' },
  { icon: <i className="fa-solid fa-wrench"></i>, text: 'Server Integration' },
];

const Code = () => {
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-zinc-950 font-sans antialiased">
      {/* Subtle gradient orb */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-gradient-to-b from-cyan-500/15 to-transparent blur-3xl pointer-events-none" />
      
      <div className="relative py-16 px-4 sm:px-6">
        <div className="w-full max-w-md mx-auto space-y-8">
          
          {/* Profile Card */}
          <div className="text-center space-y-4">
            {/* Avatar */}
            <div className="relative inline-block">
              <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-cyan-100 to-cyan-100 p-[2px]">
                <div className="w-full h-full rounded-full bg-zinc-900 flex items-center justify-center overflow-hidden">
                  <img src="/logo.png" alt="Logo" className=" object-contain" />
                </div>
              </div>
              <div className="absolute bottom-0.5 right-0.5 w-5 h-5 bg-cyan-400 rounded-full border-2 border-zinc-950" />
            </div>
            
            {/* Name */}
            <div>
              <h1 className="text-2xl font-semibold text-white tracking-tight">
                CodeRed
              </h1>
              <p className="text-zinc-500 mt-1">
                FiveM Developer & Creator
              </p>
            </div>
          </div>

          {/* Bio */}
          <div className="text-center">
            <p className="text-zinc-400 text-sm leading-relaxed">
              Passionate FiveM developer creating high-quality custom content. Specializing in vehicles, clothing, scripts, and modern UI design for immersive server experiences.
            </p>
          </div>

          {/* Services Pills */}
          <div className="flex flex-wrap justify-center gap-2">
            {services.map((service) => (
              <span 
                key={service.text}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-zinc-900/20 border border-zinc-800 rounded-full text-sm text-zinc-400 hover:text-zinc-300 hover:border-zinc-700 transition-colors"
              >
                <span>{service.icon}</span>
                <span>{service.text}</span>
              </span>
            ))}
          </div>

          {/* Divider */}
          <div className="flex items-center gap-4">
            <div className="flex-1 h-px bg-zinc-800" />
            <span className="text-zinc-600 text-xs uppercase tracking-wider">Connect</span>
            <div className="flex-1 h-px bg-zinc-800" />
          </div>

          {/* Social Links */}
          <div className="space-y-2">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.disabled ? undefined : link.url}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => !link.disabled && setHoveredLink(link.name)}
                onMouseLeave={() => setHoveredLink(null)}
                onClick={(e) => link.disabled && e.preventDefault()}
                className={`group flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  link.disabled 
                    ? 'opacity-40 cursor-not-allowed bg-zinc-900/50 border border-zinc-800/50' 
                    : 'bg-zinc-900/20 border border-zinc-800 hover:bg-zinc-800/70 hover:border-zinc-700'
                }`}
                style={{
                  borderColor: !link.disabled && hoveredLink === link.name ? link.color : undefined,
                  backgroundColor: !link.disabled && hoveredLink === link.name ? `${link.color}08` : undefined,
                }}
              >
                <div 
                  className="text-zinc-500 transition-colors duration-200"
                  style={{ color: !link.disabled && hoveredLink === link.name ? link.color : undefined }}
                >
                  {link.icon}
                </div>
                <span className="text-zinc-300 text-sm flex-1">
                  {link.name}
                  {link.disabled && <span className="ml-2 text-zinc-600 text-xs">Coming Soon</span>}
                </span>
                <svg 
                  className={`w-4 h-4 text-zinc-600 transition-transform duration-200 ${!link.disabled && hoveredLink === link.name ? 'translate-x-0.5' : ''}`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            ))}
          </div>

          {/* Footer */}
          <p className="text-center text-zinc-700 text-xs pt-4">
            © 2024 • All rights reserved
          </p>
        </div>
      </div>
    </div>
  );
};

export default Code;

