'use client'; // Interactivity aur Scroll ke liye zaroori hai

export default function Home() {
  // WhatsApp Link with Message
  const whatsappLink = "https://wa.me/919057100181?text=Hello%20Social%20Sling,%20I%20want%20to%20grow%20my%20business%20with%20social%20media.";

  return (
    <main className="min-h-screen bg-[#020603] text-white selection:bg-[#2ecc71]/30 scroll-smooth">

      {/* 1. NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-10 py-6 bg-black/40 backdrop-blur-md border-b border-white/5">
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
        >
          <div className="w-8 h-8 bg-[#2ecc71] rounded-lg flex items-center justify-center italic font-black text-black shadow-[0_0_15px_rgba(46,204,113,0.4)]">S</div>
          <h1 className="text-lg font-extrabold uppercase tracking-tight">SOCIAL SLING</h1>
        </div>
        <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
          <button className="bg-[#2ecc71] text-black px-6 py-2 rounded-full font-bold text-sm hover:scale-105 transition-all active:scale-95 shadow-[0_0_20px_rgba(46,204,113,0.2)]">
            WhatsApp
          </button>
        </a>
      </nav>

      {/* 2. HERO SECTION */}
      <section className="pt-48 pb-20 flex flex-col items-center text-center px-6 relative overflow-hidden">
        <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full mb-8 text-[10px] font-bold tracking-[3px] text-gray-400 uppercase">
          <span className="w-2 h-2 bg-[#2ecc71] rounded-full animate-pulse"></span> Digital Marketing Agency
        </div>
        <h2 className="text-6xl md:text-[100px] leading-[0.9] font-extrabold tracking-tighter mb-8">
          Grow Your Business <br />
          <span className="text-[#2ecc71]">With Social Media</span> 🚀
        </h2>
        <div className="flex flex-col md:flex-row gap-4 relative z-10">
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
            <button className="bg-[#2ecc71] text-black px-8 py-4 rounded-full font-bold text-lg shadow-[0_0_30px_rgba(46,204,113,0.3)] hover:bg-white transition-colors">
              Contact on WhatsApp
            </button>
          </a>
          
          {/* Scroll Functionality Idhar Add Ki Hai */}
          <a href="#services-section">
            <button className="bg-white/5 border border-white/10 px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition">
              Our Services →
            </button>
          </a>
        </div>
      </section>

      {/* 3. MARQUEE */}
      <div className="bg-[#0a0a0a] border-y border-white/5 py-6 overflow-hidden flex whitespace-nowrap">
        <div className="flex animate-marquee gap-32 items-center">
          {[...Array(2)].map((_, setIdx) => (
            <div key={setIdx} className="flex gap-32 items-center">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex items-center gap-20 text-xs font-bold text-gray-500 uppercase tracking-[4px]">
                  <div className="flex items-center gap-4"><span className="text-[#2ecc71]">⚡</span> Grow on Instagram</div>
                  <div className="flex items-center gap-4"><span className="text-[#2ecc71]">⚡</span> Real Customers</div>
                  <div className="flex items-center gap-4"><span className="text-[#2ecc71]">⚡</span> More Reels</div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 4. ABOUT SECTION */}
      <section className="py-24 px-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div>
          <span className="text-[#2ecc71] font-bold text-xs uppercase tracking-[3px] mb-4 block">About Us</span>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-8 leading-tight tracking-tight">
            We Grow Local Businesses <br /> on Instagram & Digital Platforms
          </h2>
          <p className="text-gray-400 text-lg mb-6 leading-relaxed">
            Social Sling is a marketing agency that helps local businesses grow with professional content, reels and marketing strategies.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: "Happy Clients", val: "50+" },
            { label: "Reels Created", val: "500+" },
            { label: "Avg. Growth", val: "2X" },
            { label: "Support", val: "24/7" },
          ].map((item, index) => (
            <div key={index} className="bg-white/5 border border-white/10 p-10 rounded-3xl text-center hover:bg-white/[0.08] transition duration-500">
              <h3 className="text-3xl font-black text-[#2ecc71] mb-2">{item.val}</h3>
              <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. SERVICES SECTION - (Scroll ID Yahan Add Ki Hai) */}
      <section id="services-section" className="py-24 px-10 max-w-7xl mx-auto text-center scroll-mt-24">
        <span className="text-[#2ecc71] font-bold text-[10px] uppercase tracking-[4px] mb-4 block text-center">What We Offer</span>
        <h2 className="text-5xl font-extrabold mb-4 text-center">Our Services</h2>
        <p className="text-gray-500 mb-20 text-sm max-w-lg mx-auto text-center">Everything your business needs to grow online — under one roof.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-[#0c0c0c] border border-orange-500/20 p-8 rounded-3xl text-left hover:border-orange-500 transition-all duration-500 group">
            <div className="flex justify-between items-start mb-6">
              <span className="bg-orange-600/20 text-orange-500 text-[9px] font-bold px-3 py-1 rounded-md uppercase border border-orange-500/20">⭐ Core Service</span>
              <div className="w-10 h-10 bg-orange-600/10 rounded-lg flex items-center justify-center text-xl border border-orange-500/20 group-hover:scale-110 transition">📢</div>
            </div>
            <h3 className="text-lg font-bold mb-1">Paid Advertising</h3>
            <span className="text-orange-500/60 text-[10px] font-medium block mb-6 italic">5 services</span>
            <ul className="space-y-3 text-gray-400 text-[12px]">
              <li className="flex items-center gap-3"> <span className="text-orange-500">◈</span> Facebook Ads Management</li>
              <li className="flex items-center gap-3"> <span className="text-orange-500">◈</span> Instagram Ads</li>
              <li className="flex items-center gap-3"> <span className="text-orange-500">◈</span> Lead Generation Campaigns</li>
              <li className="flex items-center gap-3"> <span className="text-orange-500">◈</span> WhatsApp Ads Campaign</li>
              <li className="flex items-center gap-3"> <span className="text-orange-500">◈</span> Retargeting Ads</li>
            </ul>
          </div>

          <div className="bg-[#0c0c0c] border border-red-500/20 p-8 rounded-3xl text-left hover:border-red-500 transition-all duration-500 group">
            <div className="flex justify-between items-start mb-6">
              <span className="bg-red-600/20 text-red-500 text-[9px] font-bold px-3 py-1 rounded-md uppercase border border-red-500/20">⭐ Core Service</span>
              <div className="w-10 h-10 bg-red-600/10 rounded-lg flex items-center justify-center text-xl border border-red-500/20 group-hover:scale-110 transition">🎬</div>
            </div>
            <h3 className="text-lg font-bold mb-1 leading-tight">Content Creation & Video Production</h3>
            <span className="text-red-500/60 text-[10px] font-medium block mb-6 italic">5 services</span>
            <ul className="space-y-3 text-gray-400 text-[12px]">
              <li className="flex items-center gap-3"> <span className="text-red-500">◈</span> Professional Reels Shooting & Editing</li>
              <li className="flex items-center gap-3"> <span className="text-red-500">◈</span> Cinematic Ad Videos</li>
              <li className="flex items-center gap-3"> <span className="text-red-500">◈</span> Product Shoot</li>
              <li className="flex items-center gap-3"> <span className="text-red-500">◈</span> Drone Shoot</li>
              <li className="flex items-center gap-3"> <span className="text-red-500">◈</span> Voiceover Ad Videos</li>
            </ul>
          </div>

          <div className="bg-[#0c0c0c] border border-blue-500/20 p-8 rounded-3xl text-left hover:border-blue-500 transition-all duration-500 group">
            <div className="flex justify-between items-start mb-6">
              <span className="bg-blue-600/20 text-blue-500 text-[9px] font-bold px-3 py-1 rounded-md uppercase border border-blue-500/20">⭐ Core Service</span>
              <div className="w-10 h-10 bg-blue-600/10 rounded-lg flex items-center justify-center text-xl border border-blue-500/20 group-hover:scale-110 transition">📍</div>
            </div>
            <h3 className="text-lg font-bold mb-1">OTA Listing & Optimization</h3>
            <span className="text-blue-500/60 text-[10px] font-medium block mb-6 italic">5 services</span>
            <ul className="space-y-3 text-gray-400 text-[12px]">
              <li className="flex items-center gap-3"> <span className="text-blue-500">◈</span> MakeMyTrip Listing Setup</li>
              <li className="flex items-center gap-3"> <span className="text-blue-500">◈</span> Goibibo Listing Setup</li>
              <li className="flex items-center gap-3"> <span className="text-blue-500">◈</span> Booking.com Listing Setup</li>
              <li className="flex items-center gap-3"> <span className="text-blue-500">◈</span> Profile Optimization</li>
              <li className="flex items-center gap-3"> <span className="text-blue-500">◈</span> Ranking Improvement</li>
            </ul>
          </div>

          {[
            { title: "Social Media Management", icon: "📱", color: "purple", count: "5 services", list: ["Complete Social Media Management", "Monthly Content Planning", "Trending Reels Ideas", "Profile Optimization", "Competitor Analysis"] },
            { title: "Design & Branding", icon: "🎨", color: "yellow", count: "2 services", list: ["Poster / Offer Graphics Design", "Brand Visual Identity Setup"] },
            { title: "Website Services", icon: "💻", color: "blue", count: "3 services", list: ["Landing Page Design", "Website Optimization", "Basic Website Setup"] },
            { title: "Automation & Marketing", icon: "💬", color: "cyan", count: "2 services", list: ["WhatsApp Automation", "Lead Handling System"] },
            { title: "Local Business Marketing", icon: "🏘️", color: "green", count: "4 services", list: ["Google My Business Optimization", "Google Map Listing Setup", "Local SEO (Map Ranking)", "Review Management"] },
            { title: "SEO Services", icon: "🔍", color: "indigo", count: "5 services", list: ["Search Engine Optimization (SEO)", "On-Page SEO", "Off-Page SEO", "Keyword Research", "Website SEO Audit"] },
          ].map((service, idx) => (
            <div key={idx} className="bg-[#0c0c0c] border border-white/5 p-8 rounded-3xl text-left hover:border-white/20 transition-all group">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center text-xl border border-white/10 group-hover:scale-110 transition">{service.icon}</div>
                <div>
                  <h3 className="text-[15px] font-bold leading-none">{service.title}</h3>
                  <span className="text-gray-500 text-[9px]">{service.count}</span>
                </div>
              </div>
              <ul className="space-y-2 text-gray-500 text-[12px]">
                {service.list.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 6. WHY CHOOSE US SECTION */}
      <section className="py-24 px-10 max-w-7xl mx-auto text-center">
        <span className="text-[#2ecc71] font-bold text-[10px] uppercase tracking-[4px] mb-4 block text-center">Our Edge</span>
        <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-center">Why Choose Social Sling?</h2>
        <p className="text-gray-500 mb-16 text-sm max-w-2xl mx-auto text-center">
          We don't just post content — we build businesses. Here's what makes us different.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          <div className="bg-[#0d1a0d] border border-green-500/10 p-10 rounded-[2.5rem] group hover:border-green-500/30 transition-all duration-500">
            <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center text-2xl mb-8 group-hover:scale-110 transition">🎯</div>
            <h3 className="text-2xl font-bold mb-4">We Bring Real Customers</h3>
            <p className="text-gray-400 text-[13px] leading-relaxed">
              No bot followers. No fake views. Our strategies attract real people who are genuinely interested in your products or services.
            </p>
          </div>

          <div className="bg-[#1a160d] border border-yellow-500/10 p-10 rounded-[2.5rem] group hover:border-yellow-500/30 transition-all duration-500">
            <div className="w-12 h-12 bg-yellow-500/20 rounded-xl flex items-center justify-center text-2xl mb-8 group-hover:scale-110 transition">⚡</div>
            <h3 className="text-2xl font-bold mb-4">Fast Delivery</h3>
            <p className="text-gray-400 text-[13px] leading-relaxed">
              Quick turnaround on content, reels, and creatives. We work fast so your business never misses a trending moment.
            </p>
          </div>

          <div className="bg-[#0d121a] border border-blue-500/10 p-10 rounded-[2.5rem] group hover:border-blue-500/30 transition-all duration-500">
            <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center text-2xl mb-8 group-hover:scale-110 transition">💰</div>
            <h3 className="text-2xl font-bold mb-4">Built for Local Businesses</h3>
            <p className="text-gray-400 text-[13px] leading-relaxed">
              Premium quality made accessible for restaurants, salons, showrooms and hotels. Agency-level work, customized for your budget.
            </p>
          </div>

          <div className="bg-[#140d1a] border border-purple-500/10 p-10 rounded-[2.5rem] group hover:border-purple-500/30 transition-all duration-500">
            <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center text-2xl mb-8 group-hover:scale-110 transition">📈</div>
            <h3 className="text-2xl font-bold mb-4">Result-Focused Strategy</h3>
            <p className="text-gray-400 text-[13px] leading-relaxed">
              Every reel, post, and story we create has one goal — grow your business. We track results and optimize for what actually works.
            </p>
          </div>
        </div>
      </section>

      {/* 7. PRICING SECTION */}
      <section className="py-24 px-10 max-w-7xl mx-auto text-center">
        <span className="text-[#2ecc71] font-bold text-[10px] uppercase tracking-[4px] mb-4 block text-center">Pricing</span>
        <h2 className="text-5xl font-extrabold mb-4 text-center">Custom Packages Available</h2>
        <p className="text-gray-500 mb-20 text-sm max-w-xl mx-auto leading-relaxed font-medium text-center">
          Every business is different. We build packages around your goals — not a fixed menu.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { t: "Tell us your goal", d: "What do you want — more customers or more followers?", i: "🎯" },
            { t: "We build your package", d: "We pick the right services specifically for your goals.", i: "📦" },
            { t: "We deliver results", d: "A clear plan and a team focused on your growth.", i: "🚀" }
          ].map((step, idx) => (
            <div key={idx} className="bg-[#0c0c0c] border border-white/5 p-10 rounded-[2.5rem] text-left hover:border-[#2ecc71]/30 transition group">
              <div className="text-3xl mb-8 group-hover:scale-110 transition duration-300">{step.i}</div>
              <h3 className="text-xl font-bold mb-4 leading-none">{step.t}</h3>
              <p className="text-gray-500 text-[13px] leading-relaxed font-medium">{step.d}</p>
            </div>
          ))}
        </div>

        <div className="bg-[#051105] border border-[#2ecc71]/20 p-12 rounded-[2.5rem] text-center group hover:border-[#2ecc71]/40 transition-all duration-700">
          <span className="text-[#2ecc71] font-bold text-[10px] uppercase tracking-[4px] mb-4 block">GET A QUOTE</span>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-6 tracking-tight">Contact us for pricing</h2>
          <p className="text-gray-400 text-sm mb-10 max-w-lg mx-auto leading-relaxed">
            Custom packages available based on your needs. Message us on WhatsApp and we'll get back to you within minutes.
          </p>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
            <button className="bg-[#2ecc71] text-black px-12 py-5 rounded-full font-bold text-lg hover:bg-white transition flex items-center gap-3 mx-auto shadow-[0_10px_40px_rgba(46,204,113,0.2)]">
              <span>💬</span> Get a Custom Quote
            </button>
          </a>
        </div>
      </section>

      {/* 8. EXTRA SERVICES SECTION */}
      <section className="py-24 px-10 max-w-7xl mx-auto text-center">
        <span className="text-[#2ecc71] font-bold text-[10px] uppercase tracking-[4px] mb-4 block text-center">Specialized</span>
        <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-center">Extra Services</h2>
        <p className="text-gray-500 mb-16 text-sm max-w-2xl mx-auto leading-relaxed text-center">
          Need something specific? We offer specialized services you can add to any plan.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { t: "Car / Bike Delivery", i: "📸", c: "bg-[#1a120b]", b: "border-orange-900/50" },
            { t: "Birthday / Anniversary", i: "✨", c: "bg-[#1a0b16]", b: "border-purple-900/50" },
            { t: "Voiceover Ad Video", i: "🎙️", c: "bg-[#0b111a]", b: "border-blue-900/50" },
            { t: "Google Map Setup", i: "🗺️", c: "bg-[#0b1a0e]", b: "border-green-900/50" }
          ].map((s, idx) => (
            <div key={idx} className={`${s.c} border ${s.b} p-8 rounded-3xl flex flex-col items-center justify-between group transition duration-500`}>
              <div className="text-3xl mb-6">{s.i}</div>
              <h3 className="text-[14px] font-bold mb-8 text-center">{s.t} Video Shoot</h3>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="w-full">
                <button className="w-full py-3 border border-white/10 rounded-full text-[10px] font-bold uppercase hover:bg-white hover:text-black transition">Contact for Pricing</button>
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* 9. INSTAGRAM CTA SECTION */}
      <section className="py-32 px-10 relative overflow-hidden bg-[#020603]">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-4 text-white">
            Want customers from <br />
            <span className="text-[#2ecc71]">Instagram?</span>
          </h2>
          <p className="text-gray-400 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
            Let's talk about your business goals. We'll create a plan that brings real followers and real customers.
          </p>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
            <button className="bg-[#2ecc71] text-black px-12 py-5 rounded-full font-extrabold text-xl flex items-center gap-4 mx-auto hover:bg-white transition-all duration-300 shadow-[0_0_50px_rgba(46,204,113,0.4)] active:scale-95">
              <span className="text-2xl">💬</span> Contact on WhatsApp
            </button>
          </a>
        </div>
      </section>

      {/* 10. CONTACT US SECTION */}
      <section className="py-24 px-10 max-w-7xl mx-auto text-center">
        <span className="text-[#2ecc71] font-bold text-[10px] uppercase tracking-[4px] mb-4 block text-center">Get In Touch</span>
        <h2 className="text-4xl md:text-5xl font-extrabold mb-20 text-white tracking-tight">Contact Us</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          <div className="bg-[#0c0c0c] border border-white/5 p-10 rounded-[2.5rem] flex flex-col gap-8">
            <div className="flex items-center gap-6 group">
              <div className="w-12 h-12 bg-[#2ecc71]/10 rounded-full flex items-center justify-center text-[#2ecc71] border border-[#2ecc71]/20 group-hover:bg-[#2ecc71] group-hover:text-black transition-all">📞</div>
              <div>
                <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">Call / WhatsApp</p>
                <p className="text-xl font-bold">+91 9057100181</p>
              </div>
            </div>
            <a href="https://instagram.com/socialsling.in" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 group">
              <div className="w-12 h-12 bg-[#2ecc71]/10 rounded-full flex items-center justify-center text-[#2ecc71] border border-[#2ecc71]/20 group-hover:bg-[#2ecc71] group-hover:text-black transition-all">📸</div>
              <div>
                <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">Instagram</p>
                <p className="text-xl font-bold">@socialsling.in</p>
              </div>
            </a>
            <div className="flex items-center gap-6 group">
              <div className="w-12 h-12 bg-[#2ecc71]/10 rounded-full flex items-center justify-center text-[#2ecc71] border border-[#2ecc71]/20 group-hover:bg-[#2ecc71] group-hover:text-black transition-all">💬</div>
              <div>
                <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">WhatsApp</p>
                <p className="text-xl font-bold">Chat with us now</p>
              </div>
            </div>
          </div>

          <div className="bg-[#0c0c0c] border border-white/5 p-10 rounded-[2.5rem] flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold mb-4">Ready to start?</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-10 font-medium">
                Drop us a message on WhatsApp and we'll get back to you within minutes. Let's build your online presence together.
              </p>
            </div>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="w-full">
              <button className="w-full bg-[#2ecc71] text-black py-5 rounded-full font-extrabold text-lg flex items-center justify-center gap-3 hover:bg-white transition-all shadow-[0_10px_40px_rgba(46,204,113,0.2)]">
                <span>💬</span> Message on WhatsApp
              </button>
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 px-10 border-t border-white/5 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-[#2ecc71] rounded flex items-center justify-center italic font-black text-black text-[10px]">S</div>
          <h1 className="text-sm font-extrabold uppercase tracking-tight">SOCIAL SLING</h1>
        </div>
        <p className="text-gray-600 text-[10px] font-bold uppercase tracking-widest text-center">
          © 2021 Social Sling. All rights reserved.
        </p>
        <div className="flex gap-4">
          <a href="https://instagram.com/socialsling.in" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-sm hover:bg-[#2ecc71] hover:text-black transition-all cursor-pointer">📸</a>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-sm hover:bg-[#2ecc71] hover:text-black transition-all cursor-pointer">💬</a>
        </div>
      </footer>

    </main>
  );
}