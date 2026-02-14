import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 overflow-x-hidden selection:bg-emerald-200 selection:text-emerald-900">
      {/* Decorative Background Elements */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-emerald-200/40 rounded-full blur-[100px] animate-blob mix-blend-multiply" />
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-indigo-200/40 rounded-full blur-[100px] animate-blob animation-delay-2000 mix-blend-multiply" />
        <div className="absolute -bottom-32 left-1/3 w-[600px] h-[600px] bg-pink-200/30 rounded-full blur-[100px] animate-blob animation-delay-4000 mix-blend-multiply" />
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.03]"></div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 lg:pt-48 lg:pb-32 px-4">
        <div className="container mx-auto text-center max-w-5xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/70 backdrop-blur-md border border-emerald-100/50 text-emerald-800 text-xs font-semibold mb-8 shadow-sm animate-fade-in-up hover:scale-105 transition-transform cursor-default">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Trusted by 10,000+ Families
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-gray-900 mb-6 drop-shadow-sm leading-[0.9] animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Care tailored for <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 animate-shine">
              what matters most.
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed animate-fade-in-up font-medium" style={{ animationDelay: '0.2s' }}>
            Experience peace of mind with our intelligent, elderly-friendly monitoring system. Real-time health insights, simplified.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <Link href="/login" className="w-full sm:w-auto">
              <Button variant="primary" className="w-full sm:w-auto text-lg px-8 py-6 rounded-2xl shadow-xl shadow-emerald-500/20 hover:shadow-2xl hover:shadow-emerald-500/30 hover:-translate-y-1 transition-all duration-300 min-w-[200px] font-bold">
                Get Started Free
              </Button>
            </Link>
            <Link href="/login" className="w-full sm:w-auto">
              <Button variant="secondary" className="w-full sm:w-auto text-lg px-8 py-6 rounded-2xl hover:-translate-y-1 transition-all duration-300 min-w-[200px] bg-white/60 backdrop-blur-md border border-white/60 font-medium">
                Watch Demo
              </Button>
            </Link>
          </div>

          <div className="mt-16 flex flex-col items-center gap-4 animate-fade-in-up opacity-80" style={{ animationDelay: '0.4s' }}>
            <p className="text-sm font-semibold text-gray-400 uppercase tracking-widest">Powering Next-Gen Care</p>
            <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
              {/* Simple text logos for now, would be SVGs in production */}
              <span className="text-xl font-bold font-serif text-gray-600">Health+</span>
              <span className="text-xl font-bold font-mono text-gray-600">MediConnect</span>
              <span className="text-xl font-bold font-sans text-gray-600">PureLife</span>
              <span className="text-xl font-bold font-serif text-gray-600 italic">CareVista</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Bento Grid */}
      <section className="py-24 relative z-10 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-20">
            <h2 className="text-sm font-bold text-emerald-600 tracking-widest uppercase mb-3">Features</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">Everything within reach.</h3>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto">Designed with a focus on accessibility and clarity given the elderly demographic.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
            {/* Feature 1 - Large */}
            <div className="md:col-span-2 row-span-1 md:row-span-2 group relative p-8 rounded-[2.5rem] bg-white border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-500">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-emerald-100 flex items-center justify-center text-2xl mb-6 text-emerald-600">❤️</div>
                  <h4 className="text-3xl font-bold text-gray-900 mb-2">Daily Health Pulse</h4>
                  <p className="text-gray-500 text-lg max-w-sm">One-click check-ins for mood, medication, and notes. Simple enough for anyone.</p>
                </div>
                <div className="mt-8 w-full bg-gray-50 rounded-xl h-64 border border-gray-100 p-4 relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-500">
                  {/* Mock UI Element */}
                  <div className="absolute top-4 left-4 right-4 h-8 bg-white rounded-lg shadow-sm w-3/4 animate-pulse"></div>
                  <div className="absolute top-16 left-4 right-4 h-8 bg-white rounded-lg shadow-sm w-1/2 animate-pulse animation-delay-2000"></div>
                  <div className="absolute bottom-4 right-4 w-12 h-12 bg-emerald-500 rounded-full shadow-lg shadow-emerald-500/30 flex items-center justify-center text-white font-bold text-xl">+</div>
                </div>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="group relative p-8 rounded-[2.5rem] bg-white border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-500">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-150 duration-700"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-xl mb-4 text-blue-600">📊</div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Vital Tracking</h4>
                <p className="text-gray-500">Monitor BP, Sugar, and Heart Rate with lovely, easy-to-read charts.</p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="group relative p-8 rounded-[2.5rem] bg-white border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-500">
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-50 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-150 duration-700"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center text-xl mb-4 text-red-600">🚨</div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Emergency Alert</h4>
                <p className="text-gray-500">Dedicated panic button instantly notifying family and caregivers.</p>
              </div>
            </div>

            {/* Feature 4 - Medium */}
            <div className="md:col-span-2 group relative p-8 rounded-[2.5rem] bg-gray-900 overflow-hidden hover:shadow-2xl transition-all duration-500">
              <div className="absolute inset-0 bg-[radial-gradient(#ffffff33_1px,transparent_1px)] [background-size:16px_16px] opacity-20"></div>
              <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-black opacity-90"></div>
              <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 h-full">
                <div className="flex-1">
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-xl mb-6 text-white backdrop-blur-md">📱</div>
                  <h4 className="text-2xl font-bold text-white mb-2">Caregiver Dashboard</h4>
                  <p className="text-gray-400">Real-time supervision from anywhere in the world. Peace of mind in your pocket.</p>
                </div>
                <div className="w-full md:w-1/2 h-40 bg-gray-800/50 rounded-xl border border-gray-700/50 p-4 relative group-hover:translate-x-2 transition-transform duration-500">
                  <div className="w-full h-full flex flex-col gap-2">
                    <div className="w-full h-2 bg-gray-700 rounded-full"></div>
                    <div className="w-2/3 h-2 bg-gray-700 rounded-full"></div>
                    <div className="flex gap-2 mt-auto">
                      <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500/50"></div>
                      <div className="w-8 h-8 rounded-full bg-blue-500/20 border border-blue-500/50"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Feature 5 */}
            <div className="group relative p-8 rounded-[2.5rem] bg-white border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-500">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-50 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-150 duration-700"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center text-xl mb-4 text-amber-600">🔒</div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Secure & Private</h4>
                <p className="text-gray-500">Bank-grade encryption for all health data.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-emerald-900 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff33_1px,transparent_1px)] [background-size:16px_16px] opacity-20"></div>
          <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-emerald-500/20 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-teal-500/20 rounded-full blur-[100px]"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-20 h-20 bg-emerald-500/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-10 border border-emerald-500/30 shadow-lg shadow-emerald-900/50">
              <span className="text-4xl text-emerald-300 font-serif">"</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-medium text-white leading-tight mb-12 drop-shadow-lg">
              The peace of mind ElderCare provides is priceless. I finally sleep well knowing my father is safe and checking in daily.
            </h2>
            <div className="flex items-center justify-center gap-4 animate-fade-in-up">
              <div className="w-14 h-14 bg-gray-200 rounded-full overflow-hidden border-2 border-emerald-500 shadow-md">
                <div className="w-full h-full bg-gray-300 flex items-center justify-center text-xl">👩</div>
              </div>
              <div className="text-left">
                <div className="text-white font-bold text-lg">Sarah Jenkins</div>
                <div className="text-emerald-400 text-sm font-medium">Full-time Caregiver</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 pt-20 pb-10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
            <div className="max-w-xs">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-gradient-to-tr from-emerald-500 to-teal-400 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
                  <span className="text-white font-bold text-xl">E</span>
                </div>
                <span className="text-2xl font-bold text-gray-900">ElderCare</span>
              </div>
              <p className="text-gray-500 leading-relaxed">
                Empowering families with modern tools for elderly care. Simple, secure, and always there when you need it.
              </p>
            </div>
            <div className="flex flex-wrap gap-16">
              <div>
                <h4 className="font-bold text-gray-900 mb-6">Product</h4>
                <ul className="space-y-4 text-gray-500">
                  <li><Link href="#" className="hover:text-emerald-600 transition-colors">Features</Link></li>
                  <li><Link href="#" className="hover:text-emerald-600 transition-colors">Security</Link></li>
                  <li><Link href="#" className="hover:text-emerald-600 transition-colors">Pricing</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-6">Company</h4>
                <ul className="space-y-4 text-gray-500">
                  <li><Link href="#" className="hover:text-emerald-600 transition-colors">About Us</Link></li>
                  <li><Link href="#" className="hover:text-emerald-600 transition-colors">Contact</Link></li>
                  <li><Link href="#" className="hover:text-emerald-600 transition-colors">Careers</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-6">Legal</h4>
                <ul className="space-y-4 text-gray-500">
                  <li><Link href="#" className="hover:text-emerald-600 transition-colors">Privacy</Link></li>
                  <li><Link href="#" className="hover:text-emerald-600 transition-colors">Terms</Link></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">© 2026 ElderCare Systems Inc. All rights reserved.</p>
            <div className="flex gap-6">
              {/* Social Icons Placeholder */}
              <div className="w-5 h-5 bg-gray-200 rounded-full hover:bg-emerald-500 transition-colors"></div>
              <div className="w-5 h-5 bg-gray-200 rounded-full hover:bg-emerald-500 transition-colors"></div>
              <div className="w-5 h-5 bg-gray-200 rounded-full hover:bg-emerald-500 transition-colors"></div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
