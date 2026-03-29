'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Paperclip, MonitorSmartphone, LayoutTemplate, Presentation, FileText, MousePointer2, Instagram, Sparkles, Wand2, Rocket, CheckCircle2, ChevronDown, Zap, BarChart3, Layers, Blocks, CreditCard, Mail, Webhook, ShoppingCart } from 'lucide-react';

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="relative bg-[#fafafa]" style={{
      backgroundSize: '30px 30px',
      backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30' stroke='rgba(0,0,0,.03)' stroke-width='2' fill='none'><path d='M0,0 l0,30 l30,0' /></svg>")`,
      backgroundRepeat: 'repeat'
    }}>
      <div className="absolute top-0 left-0 w-full h-[400px] bg-gradient-to-b from-white to-transparent"></div>
      
      <div className="min-h-screen text-neutral-900 overflow-hidden bg-transparent relative">
        <nav className="relative z-10 flex items-center justify-between gap-2 sm:gap-4 px-3 py-4 sm:px-6">
          <Link href="/" className="flex items-center shrink-0 font-bold text-2xl tracking-tight text-neutral-900">
            <div className="w-8 h-8 bg-blue-600 rounded-lg mr-2 flex items-center justify-center shadow-sm">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
            </div>
            Funnel AI
          </Link>
          <div className="flex items-center gap-6">
            <Link href="#pricing" className="hidden sm:inline text-sm sm:text-base font-medium text-neutral-500 hover:text-neutral-900 transition-colors leading-none h-12 px-3 py-4 whitespace-nowrap">
              Pricing
            </Link>
            <div className="flex items-center gap-2">
              <button type="button" className="text-sm sm:text-base font-medium tracking-[0.02em] text-neutral-600 box-border bg-white hover:bg-neutral-50 h-11 border border-neutral-200 leading-none px-5 py-2 rounded-lg transition-colors whitespace-nowrap hidden sm:inline-flex shadow-sm">
                Log In
              </button>
              <button type="button" className="text-sm sm:text-base leading-none h-11 px-5 py-2 whitespace-nowrap bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-sm">
                <span className="sm:hidden">Get started</span>
                <span className="hidden sm:inline">Get started for free</span>
              </button>
            </div>
          </div>
        </nav>

        <main id="main-content" className="relative z-10">
          <div className="relative overflow-hidden">
            <section className="relative z-10 mx-auto max-w-6xl px-6 pb-16 pt-12 sm:pt-20 text-center min-h-[85svh] flex flex-col justify-center">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="flex justify-center flex-col gap-4"
              >
                <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-neutral-900 mb-2">
                  Finally, AI funnels you <span className="relative inline-block text-blue-600">can edit</span>
                </h1>
                <p className="mx-auto max-w-2xl text-lg font-medium text-neutral-500 sm:text-xl">
                  Create fully-editable, high-converting sales funnels on a real canvas you control. No more rigid templates.
                </p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mt-12"
              >
                <div className="flex flex-col gap-3">
                  <div className="w-full max-w-3xl mx-auto bg-white shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] border border-gray-200/60 rounded-3xl relative overflow-hidden">
                    <form>
                      <div className="p-5 pb-3">
                        <div className="relative w-full">
                          <div className="flex items-center max-w-full flex-wrap gap-2 justify-center sm:justify-start mb-4">
                            {['Sales Funnel', 'Lead Gen', 'Webinar', 'E-commerce', 'Portfolio', 'Other'].map((type, i) => (
                              <button key={type} type="button" className={`flex items-center justify-center gap-1.5 rounded-full transition-all duration-200 h-9 text-sm font-medium px-3.5 py-1.5 border ${i === 0 ? 'bg-neutral-900 text-white border-neutral-900 shadow-sm' : 'bg-white text-neutral-600 border-gray-200 hover:bg-gray-50'}`}>
                                {i === 0 && <LayoutTemplate className="w-4 h-4" />}
                                {i === 1 && <MousePointer2 className="w-4 h-4" />}
                                {i === 2 && <Presentation className="w-4 h-4" />}
                                {i === 3 && <MonitorSmartphone className="w-4 h-4" />}
                                {i === 4 && <FileText className="w-4 h-4" />}
                                {type}
                              </button>
                            ))}
                          </div>
                          <textarea 
                            rows={2} 
                            className="w-full px-2 py-2 bg-transparent text-gray-900 placeholder-gray-400 text-xl sm:text-2xl font-medium resize-none focus:outline-none" 
                            placeholder="Describe your product and target audience..."
                          ></textarea>
                        </div>
                      </div>
                      <div className="px-5 py-4 flex justify-between items-center gap-3 border-t border-gray-100 bg-gray-50/50">
                        <button type="button" className="h-10 inline-flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-full transition-colors hover:bg-gray-100 text-gray-600 text-sm font-medium bg-white shadow-sm">
                          <Paperclip className="w-4 h-4" />
                          <span className="hidden sm:inline">Attach assets</span>
                        </button>
                        <button type="button" className="h-10 px-6 py-2 text-sm font-semibold flex items-center gap-1.5 transition-all bg-blue-600 text-white rounded-full hover:bg-blue-700 shadow-sm">
                          Generate Funnel
                        </button>
                      </div>
                    </form>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-2">
                  <section className="w-full max-w-3xl mx-auto">
                    <div className="flex items-center justify-center gap-2 mb-4">
                      <h2 className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Examples</h2>
                    </div>
                    <ul className="flex flex-wrap justify-center gap-2 px-1 md:px-0 list-none m-0 p-0">
                      {['Course launch funnel', 'Agency portfolio', 'SaaS pricing page', 'Lead magnet opt-in'].map((example) => (
                        <li key={example}>
                          <button type="button" className="px-4 py-2 rounded-2xl text-left transition-all duration-150 ease inline-block border border-gray-200 hover:border-gray-300 hover:bg-white hover:shadow-sm text-sm font-medium text-gray-600 bg-white/50 backdrop-blur-sm">
                            {example}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-16 flex flex-wrap items-center justify-center gap-3"
              >
                <button type="button" className="inline-flex items-center gap-2 rounded-full bg-neutral-900 px-6 py-3.5 text-base font-semibold text-white hover:bg-neutral-800 transition-all hover:scale-105 shadow-xl shadow-neutral-900/20">
                  <Play className="w-4 h-4 fill-current" />
                  Watch video
                </button>
              </motion.div>

              {/* Product Showcase */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="relative mx-auto max-w-5xl mt-20 px-4 sm:px-6 w-full"
              >
                <div className="relative rounded-2xl sm:rounded-[2rem] border border-gray-200/50 bg-white/40 backdrop-blur-xl p-2 sm:p-4 shadow-2xl shadow-blue-900/10">
                  <div className="absolute inset-0 bg-gradient-to-tr from-blue-100/30 via-transparent to-purple-100/30 rounded-[2rem]"></div>
                  <div className="relative rounded-xl sm:rounded-[1.5rem] overflow-hidden border border-gray-200/80 bg-gray-50 aspect-[16/9] sm:aspect-[21/9] flex items-center justify-center shadow-inner">
                    <Image src="https://picsum.photos/seed/dashboard/1200/800" alt="Funnel AI Interface" fill className="object-cover opacity-90" />
                    <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-white/20 to-transparent"></div>
                    
                    {/* Floating UI Element */}
                    <motion.div 
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 1, duration: 0.5 }}
                      className="absolute bottom-4 sm:bottom-8 left-4 sm:left-8 right-4 sm:right-auto bg-white/95 backdrop-blur-md border border-white/40 p-4 rounded-2xl shadow-xl flex items-center gap-4 sm:pr-12"
                    >
                      <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                        <Sparkles className="w-6 h-6 text-blue-600"/>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-neutral-900 mb-1">AI generating layout...</p>
                        <div className="h-2 w-32 sm:w-48 bg-gray-100 rounded-full overflow-hidden">
                          <motion.div 
                            className="h-full bg-blue-600 rounded-full" 
                            animate={{ width: ["0%", "100%"] }} 
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} 
                          />
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </section>

            {/* Decorative background gradients */}
            <div className="pointer-events-none absolute bottom-0 left-0 -translate-x-1/2 translate-y-1/2 h-[700px] w-[120vw] sm:h-[1000px] opacity-30" style={{ background: 'radial-gradient(50% 50% at 50% 50%, rgba(37, 99, 235, 0.4) 0%, rgba(37, 99, 235, 0) 100%)', filter: 'blur(50px)' }}></div>
            <div className="pointer-events-none absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 h-[700px] w-[120vw] sm:h-[1000px] opacity-30" style={{ background: 'radial-gradient(50% 50% at 50% 50%, rgba(59, 130, 246, 0.4) 0%, rgba(59, 130, 246, 0) 100%)', filter: 'blur(50px)' }}></div>
          </div>

          <div className="bg-white relative z-20">
            <motion.section 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="mx-auto max-w-6xl px-6 py-20"
            >
              <h2 className="mb-12 text-center font-medium text-lg text-neutral-500">Trusted by top marketers and agencies</h2>
              <div className="relative flex overflow-hidden w-full">
                <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
                <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>
                
                <motion.div 
                  className="flex whitespace-nowrap items-center gap-16 sm:gap-24 opacity-50 grayscale pr-16 sm:pr-24"
                  animate={{ x: ["0%", "-50%"] }}
                  transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
                >
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="flex items-center gap-16 sm:gap-24 shrink-0">
                      <div className="text-2xl font-bold font-serif tracking-tight">Acme Corp</div>
                      <div className="text-2xl font-black tracking-tighter">GLOBAL</div>
                      <div className="text-2xl font-bold italic">TechFlow</div>
                      <div className="text-2xl font-bold uppercase tracking-widest">Nexus</div>
                      <div className="text-2xl font-bold">Vanguard</div>
                    </div>
                  ))}
                </motion.div>
              </div>
            </motion.section>

            {/* How it works */}
            <section className="py-24 overflow-hidden bg-white border-t border-gray-100">
              <div className="mx-auto max-w-6xl px-6">
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7 }}
                  className="text-center mb-20"
                >
                  <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 tracking-tight mb-6">From idea to live funnel in <span className="text-blue-600">minutes</span></h2>
                  <p className="text-lg text-neutral-500 max-w-2xl mx-auto">No coding, no design skills required. Just tell the AI what you need and watch it build your entire sales process.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
                  <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-blue-100 via-blue-300 to-blue-100 border-t border-dashed border-blue-300 z-0"></div>
                  
                  {[
                    { icon: <Wand2 className="w-6 h-6 text-blue-600" />, title: "1. Describe your goal", desc: "Type a simple prompt explaining your product, target audience, and the goal of your funnel." },
                    { icon: <Layers className="w-6 h-6 text-blue-600" />, title: "2. AI generates the structure", desc: "Our engine creates a multi-page funnel with high-converting copy and a beautiful layout." },
                    { icon: <Rocket className="w-6 h-6 text-blue-600" />, title: "3. Edit and publish", desc: "Tweak the design on our drag-and-drop canvas, connect your domain, and go live." }
                  ].map((step, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, y: 40 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, delay: i * 0.2 }}
                      className="relative z-10 flex flex-col items-center text-center"
                    >
                      <div className="w-24 h-24 rounded-full bg-white border-4 border-gray-50 shadow-xl flex items-center justify-center mb-6 relative">
                        <div className="absolute inset-0 rounded-full bg-blue-50 animate-ping opacity-20"></div>
                        {step.icon}
                      </div>
                      <h3 className="text-xl font-bold text-neutral-900 mb-3">{step.title}</h3>
                      <p className="text-neutral-500 leading-relaxed">{step.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* Features Bento Grid */}
            <section className="py-24 bg-gray-50/50 border-t border-gray-100">
              <div className="mx-auto max-w-6xl px-6">
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7 }}
                  className="mb-16"
                >
                  <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 tracking-tight mb-6">Everything you need to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">convert</span></h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[280px]">
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
                    className="md:col-span-2 bg-white rounded-[2rem] p-8 shadow-sm border border-gray-200/60 relative overflow-hidden group"
                  >
                    <div className="relative z-10 w-full md:w-1/2">
                      <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center mb-6"><Blocks className="w-6 h-6 text-blue-600"/></div>
                      <h3 className="text-2xl font-bold text-neutral-900 mb-3">True Drag & Drop Canvas</h3>
                      <p className="text-neutral-500">Unlike other AI tools that give you rigid templates, we give you a fully editable canvas. Move anything anywhere.</p>
                    </div>
                    <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-20 group-hover:opacity-100 transition-opacity duration-500 translate-x-8 group-hover:translate-x-0 hidden md:block">
                      <Image src="https://picsum.photos/seed/canvas/600/600" alt="Canvas" fill className="object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent"></div>
                    </div>
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}
                    className="bg-gradient-to-br from-neutral-900 to-neutral-800 rounded-[2rem] p-8 shadow-xl text-white relative overflow-hidden"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-6"><FileText className="w-6 h-6 text-white"/></div>
                    <h3 className="text-2xl font-bold mb-3">AI Copywriting</h3>
                    <p className="text-white/70">Our AI is trained on millions of high-converting sales pages to write copy that sells.</p>
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}
                    className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-200/60"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-purple-50 flex items-center justify-center mb-6"><Zap className="w-6 h-6 text-purple-600"/></div>
                    <h3 className="text-2xl font-bold text-neutral-900 mb-3">Auto A/B Testing</h3>
                    <p className="text-neutral-500">The AI automatically creates variants of your headlines and buttons to find the winner.</p>
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }}
                    className="md:col-span-2 bg-white rounded-[2rem] p-8 shadow-sm border border-gray-200/60 relative overflow-hidden"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center mb-6"><BarChart3 className="w-6 h-6 text-emerald-600"/></div>
                    <h3 className="text-2xl font-bold text-neutral-900 mb-3">Real-time Analytics</h3>
                    <p className="text-neutral-500 max-w-md">Track pageviews, opt-in rates, and sales directly inside your dashboard. No need for complex Google Analytics setups.</p>
                    <div className="absolute right-0 bottom-0 w-64 h-48 opacity-40 hidden md:block">
                      <svg viewBox="0 0 200 100" className="w-full h-full stroke-emerald-400 fill-emerald-50/50" strokeWidth="2"><path d="M0,100 L20,80 L40,85 L60,50 L80,60 L100,20 L120,30 L140,10 L160,25 L180,5 L200,15 L200,100 Z" /></svg>
                    </div>
                  </motion.div>
                </div>
              </div>
            </section>

            <section className="pb-24 pt-12 overflow-hidden bg-white border-y border-gray-100">
              <div className="mx-auto max-w-6xl px-6">
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7 }}
                >
                  <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-neutral-900 tracking-tight">Start with a <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Template</span></h2>
                  <p className="text-center font-medium text-lg text-neutral-500 mb-16">Use these proven funnel structures and make them your own.</p>
                </motion.div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {[
                    { title: 'Fundraising Announcement', pages: 1, type: 'Social Post', icon: <Instagram className="w-4 h-4" />, img: 'https://picsum.photos/seed/fund/600/800' },
                    { title: 'Course Launch Funnel', pages: 4, type: 'Sales Funnel', icon: <LayoutTemplate className="w-4 h-4" />, img: 'https://picsum.photos/seed/course/600/800' },
                    { title: 'Webinar Registration', pages: 3, type: 'Webinar', icon: <Presentation className="w-4 h-4" />, img: 'https://picsum.photos/seed/webinar/600/800' },
                  ].map((template, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, y: 40 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, delay: i * 0.1 }}
                      whileHover="hover"
                      className="bg-white rounded-[2rem] p-3 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 cursor-pointer group"
                    >
                      <div className="relative h-[280px] w-full mb-4">
                        <motion.div 
                          variants={{ hover: { rotate: -6, x: -15, y: 10 } }} 
                          transition={{ type: "spring", stiffness: 300, damping: 20 }}
                          className="absolute inset-0 bg-gray-200 rounded-[1.5rem] origin-bottom-left" 
                        />
                        <motion.div 
                          variants={{ hover: { rotate: 6, x: 15, y: 10 } }} 
                          transition={{ type: "spring", stiffness: 300, damping: 20 }}
                          className="absolute inset-0 bg-gray-200 rounded-[1.5rem] origin-bottom-right" 
                        />
                        <motion.div 
                          variants={{ hover: { y: -10 } }}
                          transition={{ type: "spring", stiffness: 300, damping: 20 }}
                          className="absolute inset-0 bg-gray-100 rounded-[1.5rem] z-10 overflow-hidden shadow-sm border border-gray-200/50"
                        >
                          <Image src={template.img} alt={template.title} fill className="object-cover" />
                        </motion.div>
                      </div>

                      <div className="px-2 pb-2">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="font-semibold text-lg text-neutral-900">{template.title}</h3>
                            <div className="flex items-center gap-1.5 text-sm text-neutral-500 mt-1">
                              {template.icon}
                              <span>{template.type}</span>
                            </div>
                          </div>
                          <span className="px-3 py-1 rounded-full border border-gray-200 text-xs font-medium text-neutral-600 shrink-0">
                            {template.pages} Page{template.pages > 1 ? 's' : ''}
                          </span>
                        </div>
                        
                        <button 
                          className="px-5 py-2.5 bg-neutral-900 text-white rounded-xl flex items-center gap-2 text-sm font-semibold transition-colors hover:bg-black"
                        >
                          <MousePointer2 className="w-4 h-4 fill-current -rotate-90" />
                          Copy this file
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* Integrations */}
            <section className="py-24 bg-gray-50/50 border-b border-gray-100 overflow-hidden">
              <div className="mx-auto max-w-6xl px-6 text-center">
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7 }}
                >
                  <h2 className="text-4xl font-bold text-neutral-900 mb-6 tracking-tight">Plays nicely with your stack</h2>
                  <p className="text-lg text-neutral-500 max-w-2xl mx-auto mb-16">Connect your favorite payment gateways, email marketing tools, and CRMs in one click.</p>
                </motion.div>

                <div className="relative max-w-4xl mx-auto h-[300px] flex items-center justify-center">
                  {/* Center Node */}
                  <motion.div 
                    initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ type: "spring", bounce: 0.5 }}
                    className="relative z-20 w-24 h-24 bg-blue-600 rounded-2xl shadow-2xl shadow-blue-600/40 flex items-center justify-center"
                  >
                    <svg className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                    </svg>
                  </motion.div>

                  {/* Orbiting Nodes */}
                  {[
                    { icon: <CreditCard />, color: "text-indigo-600", bg: "bg-indigo-50", angle: 0, delay: 0.1 },
                    { icon: <Mail />, color: "text-amber-600", bg: "bg-amber-50", angle: 72, delay: 0.2 },
                    { icon: <Webhook />, color: "text-orange-600", bg: "bg-orange-50", angle: 144, delay: 0.3 },
                    { icon: <ShoppingCart />, color: "text-green-600", bg: "bg-green-50", angle: 216, delay: 0.4 },
                    { icon: <Layers />, color: "text-purple-600", bg: "bg-purple-50", angle: 288, delay: 0.5 },
                  ].map((node, i) => {
                    const radius = 140;
                    const x = Math.cos((node.angle * Math.PI) / 180) * radius;
                    const y = Math.sin((node.angle * Math.PI) / 180) * radius;
                    
                    return (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: 0, y: 0 }}
                        whileInView={{ opacity: 1, x, y }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", stiffness: 50, delay: node.delay }}
                        className={`absolute z-10 w-16 h-16 rounded-full ${node.bg} shadow-lg border border-white flex items-center justify-center`}
                      >
                        <div className={node.color}>{node.icon}</div>
                      </motion.div>
                    );
                  })}
                  
                  {/* Connecting lines (simplified visual) */}
                  <div className="absolute inset-0 border border-dashed border-gray-300 rounded-full scale-[0.85] opacity-50"></div>
                </div>
              </div>
            </section>

            <motion.section 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              id="testimonials" 
              className="mx-auto max-w-6xl px-6 py-24"
            >
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 tracking-tight">What marketers are saying</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
                {/* Column 1 */}
                <div className="flex flex-col gap-6">
                  <div className="rounded-[2.5rem] shadow-xl bg-gradient-to-br from-blue-600 to-indigo-700 p-8 text-white transform transition-transform hover:-translate-y-1">
                    <p className="font-serif text-[22px] leading-snug mb-8">
                      &quot;Funnel AI has democratized funnel creation for our entire team. It&apos;s saving us time and money compared to agencies. And it&apos;s actually driving leads.&quot;
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-lg font-bold">JS</div>
                      <div>
                        <p className="font-bold">Jennifer Schnadig</p>
                        <p className="text-sm text-white/80 font-medium">Chief of Staff, Fermat Commerce</p>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-[2.5rem] shadow-lg bg-white p-8 border border-gray-100 transform transition-transform hover:-translate-y-1">
                    <p className="font-serif text-[22px] leading-snug mb-8 text-neutral-900">
                      &quot;The layout and structure of Funnel AI&apos;s pages blew me away. It has become my go-to tool.&quot;
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-lg font-bold text-gray-600">KM</div>
                      <div>
                        <p className="font-bold text-neutral-900">Kellen Malstrom</p>
                        <p className="text-sm text-neutral-500 font-medium">Senior Director of Growth, Noetica</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Column 2 */}
                <div className="flex flex-col gap-6 md:pt-12">
                  <div className="rounded-[2.5rem] shadow-lg bg-white p-8 border border-gray-100 transform transition-transform hover:-translate-y-1">
                    <p className="font-serif text-[22px] leading-snug mb-8 text-neutral-900">
                      &quot;We moved off ClickFunnels and haven&apos;t looked back.&quot;
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-lg font-bold text-gray-600">MT</div>
                      <div>
                        <p className="font-bold text-neutral-900">Mitch Thompson</p>
                        <p className="text-sm text-neutral-500 font-medium">CEO, PandoPartner</p>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-[2.5rem] shadow-xl bg-gradient-to-br from-neutral-900 to-neutral-800 p-8 text-white transform transition-transform hover:-translate-y-1">
                    <p className="font-serif text-[22px] leading-snug mb-8">
                      &quot;I have ClickFunnels, I&apos;ve tried other AI builders. Funnel AI is just easier. I made a lead magnet funnel in minutes and it was beautiful.&quot;
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-lg font-bold">JA</div>
                      <div>
                        <p className="font-bold">Julie Aragon</p>
                        <p className="text-sm text-white/80 font-medium">Owner &amp; Mortgage Broker</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Column 3 */}
                <div className="flex flex-col gap-6 lg:pt-24">
                  <div className="rounded-[2.5rem] shadow-xl bg-gradient-to-br from-blue-500 to-cyan-500 p-8 text-white transform transition-transform hover:-translate-y-1">
                    <p className="font-serif text-[22px] leading-snug mb-8">
                      &quot;Funnel AI turned our generic landing pages into something that actually converts.&quot;
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-lg font-bold">BD</div>
                      <div>
                        <p className="font-bold">Ben Donald</p>
                        <p className="text-sm text-white/80 font-medium">Growth Lead, Magic Spoon</p>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-[2.5rem] shadow-lg bg-white p-8 border border-gray-100 transform transition-transform hover:-translate-y-1">
                    <p className="font-serif text-[22px] leading-snug mb-8 text-neutral-900">
                      &quot;I made three funnels in my first week: a sales page, an opt-in, a webinar registration and it took me minutes instead of hours.&quot;
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-lg font-bold text-gray-600">MA</div>
                      <div>
                        <p className="font-bold text-neutral-900">Matt Allen</p>
                        <p className="text-sm text-neutral-500 font-medium">CEO, DifferentKind</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* Pricing */}
            <section id="pricing" className="py-24 bg-white border-t border-gray-100">
              <div className="mx-auto max-w-6xl px-6">
                <div className="text-center mb-16">
                  <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 tracking-tight mb-6">Simple, transparent pricing</h2>
                  <p className="text-lg text-neutral-500 max-w-2xl mx-auto">Start for free, upgrade when you need more power.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                  {/* Free Plan */}
                  <div className="rounded-[2rem] p-8 border border-gray-200 bg-white shadow-sm flex flex-col">
                    <h3 className="text-xl font-bold text-neutral-900 mb-2">Starter</h3>
                    <div className="flex items-baseline gap-1 mb-6">
                      <span className="text-4xl font-extrabold text-neutral-900">$0</span>
                      <span className="text-neutral-500 font-medium">/mo</span>
                    </div>
                    <p className="text-neutral-500 mb-8">Perfect for trying out the AI builder.</p>
                    <ul className="flex flex-col gap-4 mb-8 flex-1">
                      {['1 Funnel', 'AI Copywriting', 'Funnel AI Subdomain', '100 visits/mo'].map((feature, i) => (
                        <li key={i} className="flex items-center gap-3 text-neutral-600 font-medium">
                          <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0" /> {feature}
                        </li>
                      ))}
                    </ul>
                    <button className="w-full py-3.5 rounded-xl border-2 border-gray-200 text-neutral-900 font-bold hover:border-gray-300 transition-colors">
                      Get Started
                    </button>
                  </div>

                  {/* Pro Plan */}
                  <div className="rounded-[2rem] p-8 border-2 border-blue-600 bg-blue-50/30 shadow-xl shadow-blue-900/5 flex flex-col relative transform md:-translate-y-4">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold tracking-wide uppercase">
                      Most Popular
                    </div>
                    <h3 className="text-xl font-bold text-neutral-900 mb-2">Pro</h3>
                    <div className="flex items-baseline gap-1 mb-6">
                      <span className="text-4xl font-extrabold text-neutral-900">$29</span>
                      <span className="text-neutral-500 font-medium">/mo</span>
                    </div>
                    <p className="text-neutral-500 mb-8">For creators and small businesses.</p>
                    <ul className="flex flex-col gap-4 mb-8 flex-1">
                      {['Unlimited Funnels', 'Custom Domains', 'A/B Testing', 'Stripe Integration', '10,000 visits/mo'].map((feature, i) => (
                        <li key={i} className="flex items-center gap-3 text-neutral-900 font-medium">
                          <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0" /> {feature}
                        </li>
                      ))}
                    </ul>
                    <button className="w-full py-3.5 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-colors shadow-md">
                      Start 14-Day Trial
                    </button>
                  </div>

                  {/* Agency Plan */}
                  <div className="rounded-[2rem] p-8 border border-gray-200 bg-white shadow-sm flex flex-col">
                    <h3 className="text-xl font-bold text-neutral-900 mb-2">Agency</h3>
                    <div className="flex items-baseline gap-1 mb-6">
                      <span className="text-4xl font-extrabold text-neutral-900">$99</span>
                      <span className="text-neutral-500 font-medium">/mo</span>
                    </div>
                    <p className="text-neutral-500 mb-8">For agencies managing multiple clients.</p>
                    <ul className="flex flex-col gap-4 mb-8 flex-1">
                      {['Everything in Pro', 'Client Workspaces', 'White-labeling', 'Priority Support', 'Unlimited visits'].map((feature, i) => (
                        <li key={i} className="flex items-center gap-3 text-neutral-600 font-medium">
                          <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0" /> {feature}
                        </li>
                      ))}
                    </ul>
                    <button className="w-full py-3.5 rounded-xl border-2 border-gray-200 text-neutral-900 font-bold hover:border-gray-300 transition-colors">
                      Contact Sales
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* FAQ */}
            <section className="py-24 bg-gray-50/50 border-t border-gray-100">
              <div className="mx-auto max-w-3xl px-6">
                <div className="text-center mb-16">
                  <h2 className="text-4xl font-bold text-neutral-900 tracking-tight mb-4">Frequently asked questions</h2>
                </div>
                
                <div className="flex flex-col gap-4">
                  {[
                    { q: "Do I need coding skills to use Funnel AI?", a: "Not at all. Our AI generates the entire structure and code for you. If you want to make changes, our visual drag-and-drop editor is as easy to use as Canva or Figma." },
                    { q: "Can I connect my own custom domain?", a: "Yes! On the Pro and Agency plans, you can connect unlimited custom domains. We automatically provision SSL certificates for you." },
                    { q: "How does the AI copywriting work?", a: "You provide a simple prompt describing your product and target audience. Our AI, trained on thousands of high-converting funnels, generates persuasive headlines, body copy, and calls-to-action tailored to your niche." },
                    { q: "Can I export the code?", a: "Currently, Funnel AI is a hosted platform to ensure features like A/B testing and analytics work seamlessly. We handle all the hosting and infrastructure for you." }
                  ].map((faq, i) => (
                    <div key={i} className="bg-white border border-gray-200 rounded-2xl overflow-hidden transition-all duration-200">
                      <button 
                        onClick={() => setOpenFaq(openFaq === i ? null : i)}
                        className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                      >
                        <span className="font-bold text-lg text-neutral-900">{faq.q}</span>
                        <ChevronDown className={`w-5 h-5 text-neutral-400 transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`} />
                      </button>
                      <AnimatePresence>
                        {openFaq === i && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <div className="px-6 pb-5 text-neutral-500 leading-relaxed">
                              {faq.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <motion.section 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="px-6 py-24 text-center bg-blue-50/50 border-t border-blue-100/50"
            >
              <div className="max-w-3xl mx-auto">
                <p className="font-medium text-xl text-blue-600 mb-6">Real editable funnels. Real canvas. Full control.</p>
                <h2 className="text-5xl md:text-6xl font-extrabold text-neutral-900 mb-10 tracking-tight">Fly through funnel building</h2>
                <button type="button" className="h-14 px-8 text-lg font-semibold bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 hover:-translate-y-1">
                  Get started for free
                </button>
              </div>
            </motion.section>
          </div>
        </main>

        <footer className="relative border-t border-neutral-200 bg-white" role="contentinfo">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 text-sm text-neutral-600 sm:grid-cols-2 lg:grid-cols-4">
            <div className="col-span-1 lg:col-span-1">
              <Link href="/" className="flex items-center shrink-0 font-bold text-xl tracking-tight text-neutral-900 mb-4">
                <div className="w-6 h-6 bg-blue-600 rounded mr-2 flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                  </svg>
                </div>
                Funnel AI
              </Link>
              <p className="text-neutral-500 font-medium">Build high-converting funnels with AI in seconds.</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-neutral-900">Product</h3>
              <ul className="mt-4 flex flex-col gap-3 list-none p-0">
                <li><Link href="#" className="text-neutral-500 hover:text-blue-600 font-medium transition-colors">Features</Link></li>
                <li><Link href="#" className="text-neutral-500 hover:text-blue-600 font-medium transition-colors">Templates</Link></li>
                <li><Link href="#" className="text-neutral-500 hover:text-blue-600 font-medium transition-colors">Pricing</Link></li>
                <li><Link href="#" className="text-neutral-500 hover:text-blue-600 font-medium transition-colors">Showcase</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-neutral-900">Company</h3>
              <ul className="mt-4 flex flex-col gap-3 list-none p-0">
                <li><Link href="#" className="text-neutral-500 hover:text-blue-600 font-medium transition-colors">About</Link></li>
                <li><Link href="#" className="text-neutral-500 hover:text-blue-600 font-medium transition-colors">Blog</Link></li>
                <li><Link href="#" className="text-neutral-500 hover:text-blue-600 font-medium transition-colors">Careers</Link></li>
                <li><Link href="#" className="text-neutral-500 hover:text-blue-600 font-medium transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-neutral-900">Legal</h3>
              <ul className="mt-4 flex flex-col gap-3 list-none p-0">
                <li><Link href="#" className="text-neutral-500 hover:text-blue-600 font-medium transition-colors">Privacy Policy</Link></li>
                <li><Link href="#" className="text-neutral-500 hover:text-blue-600 font-medium transition-colors">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-neutral-100 py-8 text-center text-sm font-medium text-neutral-400">
            <p>© {new Date().getFullYear()} Funnel AI. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
