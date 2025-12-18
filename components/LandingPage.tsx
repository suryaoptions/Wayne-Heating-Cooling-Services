
import React, { useState, useEffect } from 'react';
import LeadForm from './LeadForm';
import ImageVisualizer from './ImageVisualizer';
import { BUSINESS_INFO, SERVICES, SOCIAL_LINKS } from '../constants';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  CheckCircle, 
  ExternalLink, 
  ShieldCheck, 
  Zap, 
  Thermometer, 
  Star, 
  HelpCircle,
  Home,
  Mountain,
  Info,
  Images,
  Briefcase,
  MessageSquare,
  Wind
} from 'lucide-react';

const LandingPage: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'hardscaping', 'about', 'service-areas', 'gallery', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'hardscaping', label: 'Hardscaping', icon: Mountain },
    { id: 'about', label: 'About', icon: Info },
    { id: 'service-areas', label: 'Service Areas', icon: MapPin },
    { id: 'gallery', label: 'Gallery', icon: Images },
    { id: 'projects', label: 'Projects', icon: Briefcase },
    { id: 'contact', label: 'Contact', icon: MessageSquare },
  ];

  return (
    <div className="flex min-h-screen bg-white">
      {/* FIXED LEFT SIDEBAR */}
      <aside className="fixed inset-y-0 left-0 w-72 bg-white border-r border-gray-100 flex flex-col z-50 shadow-sm hidden md:flex">
        <div className="p-8 border-b border-gray-50">
          <div className="flex items-center mb-2">
            <Wind className="text-blue-600 mr-2" size={28} />
            <h1 className="text-xl font-bold tracking-tight text-slate-900 leading-tight">
              Wayne <span className="text-blue-700">Comfort</span>
            </h1>
          </div>
          <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-slate-400">Heating & Cooling Experts</p>
        </div>

        <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`w-full flex items-center space-x-4 px-6 py-4 rounded-2xl text-sm font-bold tracking-wide transition-all group ${
                activeSection === item.id 
                  ? 'bg-blue-50 text-blue-700 shadow-sm' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <item.icon size={20} className={activeSection === item.id ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-900'} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-8 border-t border-gray-50 bg-slate-50/50">
          <div className="mb-6">
            <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-3">Support Hot-Line</p>
            <a href={`tel:${BUSINESS_INFO.phone}`} className="text-lg font-bold text-blue-800 block hover:text-blue-600 transition-colors">
              {BUSINESS_INFO.phone}
            </a>
          </div>
          <button 
            onClick={() => scrollToSection('contact')}
            className="w-full bg-blue-700 text-white py-4 rounded-2xl font-bold text-sm hover:bg-blue-800 transition-all shadow-md active:scale-95"
          >
            Request Service
          </button>
        </div>
      </aside>

      {/* MOBILE HEADER (Navigation is still in Sidebar, but we need a logo/trigger on mobile) */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-100 z-50 flex items-center justify-between px-6">
        <div className="flex items-center">
          <Wind className="text-blue-600 mr-2" size={24} />
          <h1 className="text-lg font-bold text-slate-900">Wayne Comfort</h1>
        </div>
        <a href={`tel:${BUSINESS_INFO.phone}`} className="text-blue-700 font-bold">
          <Phone size={20} />
        </a>
      </div>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 md:ml-72 bg-white">
        
        {/* HERO SECTION */}
        <section id="home" className="relative min-h-screen flex items-center bg-slate-950 overflow-hidden pt-16 md:pt-0">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1513584684374-8bdb7483fe8f?auto=format&fit=crop&q=80&w=2000" 
              className="w-full h-full object-cover opacity-30"
              alt="Luxury home in Wayne NJ"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/70 to-transparent"></div>
          </div>

          <div className="relative z-10 max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center py-20">
            <div className="space-y-12 animate-in fade-in slide-in-from-left duration-1000">
              <div className="inline-flex items-center bg-blue-600/10 border border-blue-400/20 text-blue-300 px-6 py-2.5 rounded-full text-xs font-bold tracking-widest uppercase backdrop-blur-sm">
                <Star size={14} className="mr-2 fill-current text-orange-400" /> Top-Rated HVAC & Hardscaping
              </div>
              
              <div className="space-y-6">
                <h2 className="text-5xl md:text-[80px] font-bold text-white leading-[1] tracking-tight">
                  Total Home <br />
                  <span className="text-blue-500">Perfected.</span>
                </h2>
                <p className="text-lg md:text-2xl text-slate-300 max-w-xl leading-relaxed font-medium">
                  Wayne NJ's premier choice for expert climate control and premium backyard hardscaping. Your sanctuary, inside and out.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-8 pt-4">
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="bg-orange-600 hover:bg-orange-500 text-white px-12 py-5 rounded-2xl font-bold text-lg shadow-2xl transition-all transform hover:-translate-y-1"
                >
                  Free Expert Quote
                </button>
                <div className="flex items-center space-x-4 pl-8 border-l border-white/10 hidden sm:flex">
                  <div className="space-y-1">
                    <div className="text-white font-bold text-lg flex items-center">
                      <ShieldCheck className="text-blue-500 mr-2" size={20} /> Licensed & Insured
                    </div>
                    <div className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-bold">NJ Master Contractor</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:ml-12 animate-in fade-in slide-in-from-bottom duration-1000 hidden lg:block">
              <LeadForm onSuccess={() => alert("Thank you! Our team will contact you shortly.")} />
            </div>
          </div>
        </section>

        {/* HARDSCAPING & VISUALIZER */}
        <section id="hardscaping" className="py-32 px-6 max-w-6xl mx-auto">
          <div className="text-center mb-20 space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">Premium Hardscaping Solutions</h2>
            <p className="text-gray-500 text-xl max-w-3xl mx-auto">From elegant stone patios to custom outdoor kitchens, we blend your home's exterior with luxury design.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 mb-20">
            <div className="bg-slate-50 p-10 rounded-[2.5rem] space-y-6 border border-slate-100">
               <div className="w-16 h-16 bg-blue-100 text-blue-700 rounded-3xl flex items-center justify-center">
                 <Mountain size={32} />
               </div>
               <h3 className="text-2xl font-bold text-slate-900">Custom Patios & Walkways</h3>
               <p className="text-gray-600 leading-relaxed">We use high-grade natural stone and pavers to create durable, beautiful outdoor flooring that complements your NJ home architecture.</p>
               <ul className="space-y-3">
                 {["Natural Stone Setting", "Paver Driveways", "Pool Decks", "Retaining Walls"].map(item => (
                   <li key={item} className="flex items-center text-sm font-semibold text-slate-700">
                     <CheckCircle size={16} className="text-blue-500 mr-2" /> {item}
                   </li>
                 ))}
               </ul>
            </div>
            <div className="bg-slate-50 p-10 rounded-[2.5rem] space-y-6 border border-slate-100">
               <div className="w-16 h-16 bg-orange-100 text-orange-700 rounded-3xl flex items-center justify-center">
                 <Zap size={32} />
               </div>
               <h3 className="text-2xl font-bold text-slate-900">Outdoor Comfort Systems</h3>
               <p className="text-gray-600 leading-relaxed">Integrated heating and cooling for your outdoor spaces, ensuring your backyard is usable even in the peak of summer or winter.</p>
               <ul className="space-y-3">
                 {["Outdoor Fireplaces", "Mist Cooling Systems", "Kitchen HVAC Venting", "Heated Patios"].map(item => (
                   <li key={item} className="flex items-center text-sm font-semibold text-slate-700">
                     <CheckCircle size={16} className="text-blue-500 mr-2" /> {item}
                   </li>
                 ))}
               </ul>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-32">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-4">Visualize Your Transformation</h2>
              <p className="text-gray-500 max-w-xl mx-auto">Upload a photo of your yard or wall and let our AI show you the future of your property.</p>
            </div>
            <ImageVisualizer />
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="py-32 px-6 bg-slate-50 overflow-hidden">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-24 items-center">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=1000" 
                className="w-full h-[600px] object-cover rounded-[3rem] shadow-2xl z-10 relative"
                alt="HVAC and Hardscaping Experts"
              />
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-blue-600 rounded-[3rem] -z-10 rotate-12 opacity-10"></div>
            </div>
            <div className="space-y-10">
              <div className="space-y-6">
                <h2 className="text-4xl md:text-6xl font-bold text-slate-900 leading-tight">
                  Wayne's Premier <br />
                  <span className="text-blue-600">Home Authority</span>
                </h2>
                <p className="text-xl text-gray-600 font-medium">Over 20 years of climate control and landscape design excellence in New Jersey.</p>
                <p className="text-lg text-gray-500 leading-relaxed">
                  We started with a simple mission: to make every home in Wayne a masterpiece of comfort. Today, we bridge the gap between indoor HVAC efficiency and outdoor luxury hardscaping.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="p-6 bg-white rounded-3xl shadow-sm border border-slate-100">
                  <div className="text-3xl font-bold text-blue-700">2.5k+</div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Projects Done</p>
                </div>
                <div className="p-6 bg-white rounded-3xl shadow-sm border border-slate-100">
                  <div className="text-3xl font-bold text-orange-700">100%</div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Local Focus</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICE AREAS */}
        <section id="service-areas" className="py-32 px-6 max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-10">
            <div className="space-y-4">
              <h2 className="text-4xl font-bold text-slate-900 tracking-tight">Our Service Region</h2>
              <p className="text-gray-500 text-xl">Prompt dispatch to all neighboring communities in Passaic County.</p>
            </div>
            <div className="flex items-center bg-blue-50 px-8 py-4 rounded-full border border-blue-100 text-blue-700 font-bold uppercase tracking-widest text-xs">
              <MapPin size={18} className="mr-2" /> Active Field Dispatch
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {["Wayne, NJ", "Totowa, NJ", "Pompton Lakes, NJ", "Clifton, NJ", "Pequannock, NJ", "Woodland Park, NJ"].map((area, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-gray-100 text-center hover:bg-blue-700 hover:text-white transition-all group shadow-sm">
                <MapPin className="mx-auto mb-4 text-blue-500 group-hover:text-white transition-colors" size={28} />
                <p className="font-bold text-base">{area}</p>
              </div>
            ))}
          </div>
        </section>

        {/* GALLERY SECTION */}
        <section id="gallery" className="py-32 px-6 bg-slate-50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-20 space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">Visual Inspiration</h2>
              <p className="text-gray-500 text-xl">A glimpse into the comfort and beauty we bring to Wayne homes.</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                "https://images.unsplash.com/photo-1599933333394-84ad19503762",
                "https://images.unsplash.com/photo-1513584684374-8bdb7483fe8f",
                "https://images.unsplash.com/photo-1621905252507-b354bcadcabc",
                "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
                "https://images.unsplash.com/photo-1595853035070-59a39fe84de1",
                "https://images.unsplash.com/photo-1584622650111-993a426fbf0a",
                "https://images.unsplash.com/photo-1516455590571-18256e5bb9ff",
                "https://images.unsplash.com/photo-1581094281212-d1933b207567"
              ].map((url, i) => (
                <div key={i} className={`overflow-hidden rounded-2xl shadow-sm hover:shadow-xl transition-all aspect-square ${i === 0 || i === 7 ? 'md:col-span-2 md:aspect-auto' : ''}`}>
                  <img src={`${url}?auto=format&fit=crop&q=80&w=800`} className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" alt={`Project ${i}`} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="py-32 px-6 max-w-6xl mx-auto">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">Recent Projects</h2>
            <p className="text-gray-500 text-xl">See how we've transformed homes across the county.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              { title: "The Valley Estate", type: "Full HVAC + Hardscaping", location: "Wayne, NJ" },
              { title: "Riverside Modern", type: "Outdoor Kitchen & Heating", location: "Totowa, NJ" },
              { title: "Pequannock Retreat", type: "High-Efficiency Furnace Upgrade", location: "Pequannock, NJ" }
            ].map((project, i) => (
              <div key={i} className="group bg-white rounded-[2rem] border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-500">
                <div className="aspect-video overflow-hidden">
                  <img src={`https://images.unsplash.com/photo-${1512917774080 + i}-9991f1c4c750?auto=format&fit=crop&q=80&w=800`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={project.title} />
                </div>
                <div className="p-8 space-y-4">
                  <div className="text-[10px] uppercase font-bold text-blue-600 tracking-widest">{project.type}</div>
                  <h3 className="text-xl font-bold text-slate-900">{project.title}</h3>
                  <div className="flex items-center text-slate-500 text-sm">
                    <MapPin size={14} className="mr-1" /> {project.location}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="py-32 px-6 bg-slate-950 text-white">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-20">
            <div className="space-y-12">
              <div className="space-y-6">
                <h2 className="text-4xl md:text-6xl font-bold tracking-tight">Let's Build Your <br /><span className="text-blue-500">Masterpiece.</span></h2>
                <p className="text-xl text-slate-400">Request a free estimate for your next HVAC upgrade or hardscaping project.</p>
              </div>
              
              <div className="space-y-8">
                <div className="flex items-center space-x-6">
                  <div className="w-14 h-14 bg-slate-900 rounded-2xl flex items-center justify-center text-blue-500">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Emergency Call</p>
                    <p className="text-xl font-bold">{BUSINESS_INFO.phone}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="w-14 h-14 bg-slate-900 rounded-2xl flex items-center justify-center text-blue-500">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Send Inquiry</p>
                    <p className="text-xl font-bold">{BUSINESS_INFO.email}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="w-14 h-14 bg-slate-900 rounded-2xl flex items-center justify-center text-blue-500">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Service Area</p>
                    <p className="text-xl font-bold">{BUSINESS_INFO.address}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-[2rem] overflow-hidden text-slate-900">
              <LeadForm onSuccess={() => alert("Success! We'll be in touch.")} />
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="py-20 px-6 border-t border-gray-50 text-center">
          <div className="max-w-6xl mx-auto space-y-10">
            <div className="flex items-center justify-center space-x-3 mb-10">
              <Wind className="text-blue-600" size={32} />
              <h2 className="text-2xl font-bold text-slate-900">Wayne Comfort</h2>
            </div>
            <div className="flex justify-center space-x-10 text-xs font-bold uppercase tracking-widest text-slate-400">
              <a href="#" className="hover:text-blue-600 transition-colors">Privacy</a>
              <a href="#" className="hover:text-blue-600 transition-colors">Terms</a>
              <a href="#" className="hover:text-blue-600 transition-colors">NJ License</a>
            </div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em]">© 2024 Wayne Heating & Cooling Services. All Rights Reserved.</p>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default LandingPage;
