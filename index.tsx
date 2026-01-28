
import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { 
  Info, Briefcase, MapPin, Building2, TrendingUp, Star, Mail, Phone, 
  ArrowRight, CheckCircle2, Menu, X, ChevronRight, Search, Landmark, 
  Trees, Facebook, Instagram, Linkedin, MessageCircle, Quote, ShieldCheck,
  ChevronDown, BarChart3, Users
} from 'lucide-react';

// --- Types & Data ---

type Page = 'HOME' | 'ABOUT' | 'SERVICES' | 'PROJECTS' | 'LOCATIONS' | 'LISTINGS' | 'DETAILS' | 'INVESTMENT' | 'REVIEWS' | 'CONTACT';

interface Property {
  id: string;
  title: string;
  location: string;
  area: 'Islamabad' | 'Murree';
  price: string;
  size: string;
  beds: number;
  baths: number;
  image: string;
  type: 'Residential' | 'Commercial' | 'Plot';
  status: 'Ongoing' | 'Completed' | 'Upcoming';
  features: string[];
  description: string;
}

const PROPERTIES: Property[] = [
  {
    id: 'p1',
    title: 'The Murree Heights Penthouse',
    location: 'Mall Road, Murree',
    area: 'Murree',
    price: 'PKR 45,000,000',
    size: '2400 sqft',
    beds: 3,
    baths: 3,
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800',
    type: 'Residential',
    status: 'Completed',
    features: ['Mountain View', 'Central Heating', '24/7 Security', 'Private Terrace'],
    description: 'A luxurious penthouse offering breathtaking views of the Himalayas and the colonial charm of Mall Road.'
  },
  {
    id: 'p2',
    title: 'Executive Enclave Villa',
    location: 'Sector E-7, Islamabad',
    area: 'Islamabad',
    price: 'PKR 120,000,000',
    size: '1 Kanal',
    beds: 5,
    baths: 6,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800',
    type: 'Residential',
    status: 'Ongoing',
    features: ['Swimming Pool', 'Smart Home', 'Lush Garden', 'Solar Power'],
    description: 'Modern architecture meets unparalleled comfort in the heart of the capital’s most prestigious sector.'
  },
  {
    id: 'p3',
    title: 'Silver Oak Commercial Hub',
    location: 'Blue Area, Islamabad',
    area: 'Islamabad',
    price: 'Starting PKR 15M',
    size: 'Various',
    beds: 0,
    baths: 1,
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800',
    type: 'Commercial',
    status: 'Upcoming',
    features: ['Corporate Offices', 'Retail Space', 'High ROI', 'Underground Parking'],
    description: 'The future of business in Islamabad’s premier commercial district, designed for global enterprises.'
  },
  {
    id: 'p4',
    title: 'Pine Ridge Estates',
    location: 'Bhurban, Murree',
    area: 'Murree',
    price: 'PKR 28,500,000',
    size: '10 Marla',
    beds: 3,
    baths: 3,
    image: 'https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&q=80&w=800',
    type: 'Residential',
    status: 'Ongoing',
    features: ['Forest Facing', 'Eco-friendly', 'Private Deck', 'Gas Connection'],
    description: 'Serene living surrounded by pine forests and fresh mountain air, perfect for a vacation retreat.'
  }
];

// --- Core Layout Components ---

const Navbar = ({ currentPage, setPage }: { currentPage: Page, setPage: (p: Page) => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { label: string, page: Page }[] = [
    { label: 'Home', page: 'HOME' },
    { label: 'About Us', page: 'ABOUT' },
    { label: 'Services', page: 'SERVICES' },
    { label: 'Projects', page: 'PROJECTS' },
    { label: 'Locations', page: 'LOCATIONS' },
    { label: 'Listings', page: 'LISTINGS' },
    { label: 'Invest', page: 'INVESTMENT' },
    { label: 'Contact', page: 'CONTACT' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${scrolled ? 'bg-[#0E141B]/95 backdrop-blur-lg border-b border-[#1F2933] py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center cursor-pointer group" onClick={() => setPage('HOME')}>
          <div className="w-12 h-12 bg-[#C9A24D] rounded-xl flex items-center justify-center mr-4 shadow-xl transition-transform group-hover:rotate-12">
            <Building2 className="text-white w-7 h-7" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-[#F5F7FA] leading-none uppercase">Insignia MAC</h1>
            <p className="text-[9px] uppercase tracking-[0.3em] text-[#C9A24D] font-bold mt-1">MAC Estate & Builders</p>
          </div>
        </div>
        
        <div className="hidden lg:flex items-center space-x-8">
          {navItems.map((item) => (
            <button
              key={item.page}
              onClick={() => setPage(item.page)}
              className={`text-xs uppercase font-bold tracking-widest transition-colors hover:text-[#C9A24D] ${currentPage === item.page ? 'text-[#C9A24D]' : 'text-[#C9D1D9]'}`}
            >
              {item.label}
            </button>
          ))}
          <button onClick={() => setPage('CONTACT')} className="bg-[#C9A24D] text-[#0E141B] px-6 py-3 rounded-full text-xs font-black uppercase tracking-widest hover:scale-105 transition-transform glow-gold">
            Consult Now
          </button>
        </div>

        <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden text-[#F5F7FA] p-2">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
      
      {/* Mobile Menu */}
      <div className={`lg:hidden fixed inset-0 top-[80px] bg-[#0E141B] z-[90] transition-transform duration-500 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col p-8 space-y-6">
          {navItems.map((item) => (
            <button
              key={item.page}
              onClick={() => { setPage(item.page); setIsOpen(false); }}
              className={`text-2xl font-serif text-left ${currentPage === item.page ? 'text-[#C9A24D]' : 'text-[#F5F7FA]'}`}
            >
              {item.label}
            </button>
          ))}
          <button 
            onClick={() => { setPage('CONTACT'); setIsOpen(false); }}
            className="bg-[#C9A24D] text-[#0E141B] w-full py-5 rounded-2xl text-lg font-black uppercase tracking-widest mt-4"
          >
            Schedule Meeting
          </button>
        </div>
      </div>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-[#0E141B] border-t border-[#1F2933] pt-24 pb-12">
    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
      <div>
        <div className="flex items-center mb-8">
          <div className="w-10 h-10 bg-[#C9A24D] rounded-lg flex items-center justify-center mr-3">
            <Building2 className="text-white w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold text-[#F5F7FA] tracking-tight">Insignia Marketing MAC</h2>
        </div>
        <p className="text-[#8B949E] text-sm leading-relaxed mb-10">
          The ultimate authority in high-tier real estate marketing. We specialize in bringing investor-ready opportunities to Murree and Islamabad’s elite circles.
        </p>
        <div className="flex space-x-4">
          {[
            { Icon: Facebook, link: '#' },
            { Icon: Instagram, link: '#' },
            { Icon: MessageCircle, link: '#' },
            { Icon: Linkedin, link: '#' }
          ].map((item, idx) => (
            <a
              key={idx}
              href={item.link}
              className="w-12 h-12 rounded-full border border-[#1F2933] flex items-center justify-center text-[#C9D1D9] transition-premium social-glow"
            >
              <item.Icon size={20} />
            </a>
          ))}
        </div>
      </div>
      
      <div>
        <h3 className="text-sm uppercase tracking-[0.2em] font-black text-[#C9A24D] mb-8">Quick Links</h3>
        <ul className="space-y-4 text-[#C9D1D9] text-sm font-medium">
          <li><a href="#" className="hover:text-[#C9A24D] transition-colors">Latest Projects</a></li>
          <li><a href="#" className="hover:text-[#C9A24D] transition-colors">Invest Guide</a></li>
          <li><a href="#" className="hover:text-[#C9A24D] transition-colors">Service Areas</a></li>
          <li><a href="#" className="hover:text-[#C9A24D] transition-colors">Property Listings</a></li>
        </ul>
      </div>

      <div>
        <h3 className="text-sm uppercase tracking-[0.2em] font-black text-[#C9A24D] mb-8">Offices</h3>
        <ul className="space-y-4 text-[#C9D1D9] text-sm font-medium">
          <li className="flex gap-3"><MapPin size={16} className="text-[#C9A24D] shrink-0" /> Blue Area, Islamabad</li>
          <li className="flex gap-3"><MapPin size={16} className="text-[#C9A24D] shrink-0" /> Mall Road, Murree</li>
          <li className="flex gap-3"><MapPin size={16} className="text-[#C9A24D] shrink-0" /> Bhurban Heights</li>
        </ul>
      </div>

      <div>
        <h3 className="text-sm uppercase tracking-[0.2em] font-black text-[#C9A24D] mb-8">Contact</h3>
        <div className="space-y-4 text-[#C9D1D9] text-sm font-medium">
          <p className="flex items-center gap-3"><Phone size={16} className="text-[#C9A24D]" /> 051-123-4567</p>
          <p className="flex items-center gap-3"><Mail size={16} className="text-[#C9A24D]" /> info@insigniamac.com</p>
          <button className="bg-[#141C25] border border-[#1F2933] w-full py-4 rounded-xl text-xs uppercase tracking-widest font-black text-[#C9A24D] hover:bg-[#C9A24D] hover:text-[#0E141B] transition-premium">
            Member Login
          </button>
        </div>
      </div>
    </div>
    
    <div className="max-w-7xl mx-auto px-6 pt-12 border-t border-[#1F2933] flex flex-col md:flex-row justify-between items-center text-[#8B949E] text-[10px] uppercase tracking-[0.1em]">
      <p className="mb-4 md:mb-0">© 2024 Insignia Marketing MAC. All Rights Reserved.</p>
      <p className="font-black text-[#C9D1D9]">
        Built, designed & developed by Maheen
      </p>
    </div>
  </footer>
);

// --- Content Components ---

const PropertyCard: React.FC<{ property: Property, onClick: () => void }> = ({ property, onClick }) => (
  <div onClick={onClick} className="group cursor-pointer bg-[#141C25] rounded-[2rem] overflow-hidden border border-[#1F2933] transition-premium hover:-translate-y-3 hover:border-[#C9A24D]/30">
    <div className="relative h-64 overflow-hidden">
      <img src={property.image} alt={property.title} className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110" />
      <div className="absolute top-5 left-5 bg-[#C9A24D] text-[#0E141B] px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-2xl">
        {property.status}
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#0E141B]/80 to-transparent opacity-60" />
      <div className="absolute bottom-5 left-5 text-[#F5F7FA] font-bold text-lg">
        {property.price}
      </div>
    </div>
    <div className="p-8">
      <div className="flex items-center text-[#C9A24D] mb-3">
        <MapPin size={14} className="mr-2" />
        <span className="text-[10px] font-black uppercase tracking-[0.15em]">{property.location}</span>
      </div>
      <h3 className="text-xl font-bold text-[#F5F7FA] mb-4 group-hover:text-[#C9A24D] transition-colors">{property.title}</h3>
      <div className="grid grid-cols-3 gap-2 text-[#8B949E] text-[10px] border-t border-[#1F2933] pt-6 font-bold uppercase tracking-widest">
        <div className="flex flex-col">
          <span className="text-[#C9A24D] mb-1">Beds</span>
          <span className="text-[#F5F7FA]">{property.beds || '-'}</span>
        </div>
        <div className="flex flex-col">
          <span className="text-[#C9A24D] mb-1">Baths</span>
          <span className="text-[#F5F7FA]">{property.baths || '-'}</span>
        </div>
        <div className="flex flex-col">
          <span className="text-[#C9A24D] mb-1">Area</span>
          <span className="text-[#F5F7FA] truncate">{property.size}</span>
        </div>
      </div>
    </div>
  </div>
);

// --- Page Components ---

const HomePage = ({ setPage, setSelectedProperty }: { setPage: (p: Page) => void, setSelectedProperty: (p: Property) => void }) => (
  <div className="animate-fade-in">
    {/* 1. Hero Section */}
    <section className="relative h-screen flex items-center justify-center px-6 overflow-hidden">
      <div className="absolute inset-0 z-0 scale-105 animate-pulse-slow">
        <img src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover opacity-40" alt="Hero" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0E141B]/50 to-[#0E141B]" />
      </div>
      <div className="relative z-10 text-center max-w-5xl">
        <span className="inline-block text-[#C9A24D] font-black tracking-[0.5em] uppercase mb-2 text-xs md:text-sm">Exclusive Real Estate Advisory</span>
        <h1 className="text-5xl md:text-8xl font-bold text-[#F5F7FA] mb-10 leading-[1] tracking-tight">
          Invest in <span className="text-[#C9A24D] italic">Absolute</span> Luxury
        </h1>
        <p className="text-lg md:text-xl text-[#C9D1D9] mb-12 max-w-3xl mx-auto font-light leading-relaxed">
          Premium property consultancy for global investors focusing on Islamabad's elite sectors and Murree's scenic peaks.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button 
            onClick={() => setPage('LISTINGS')}
            className="w-full sm:w-auto px-12 py-5 bg-[#C9A24D] text-[#0E141B] font-black rounded-full transition-premium hover:scale-105 glow-gold uppercase tracking-widest text-sm"
          >
            View Portfolio
          </button>
          <button 
            onClick={() => setPage('INVESTMENT')}
            className="w-full sm:w-auto px-12 py-5 bg-transparent border-2 border-[#1F2933] text-[#F5F7FA] font-black rounded-full transition-premium hover:border-[#C9A24D] hover:text-[#C9A24D] uppercase tracking-widest text-sm"
          >
            Investment Guide
          </button>
        </div>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer" onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}>
        <ChevronDown size={32} className="text-[#8B949E]" />
      </div>
    </section>

    {/* 2. Company Intro */}
    <section className="py-32 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">
      <div className="relative">
        <div className="aspect-[4/5] rounded-[3rem] overflow-hidden border border-[#1F2933] shadow-2xl">
          <img src="https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGhvdXNlfGVufDB8fDB8fHww" className="w-full h-full object-cover opacity-90" alt="Office" />
        </div>
        <div className="absolute -bottom-10 -right-10 bg-[#C9A24D] p-10 rounded-[2.5rem] shadow-2xl hidden md:block">
          <ShieldCheck size={48} className="text-[#0E141B] mb-4" />
          <h4 className="text-2xl font-bold text-[#0E141B] mb-1">100% Verified</h4>
          <p className="text-[#0E141B] text-xs font-black uppercase tracking-widest opacity-70">Legal Documentation</p>
        </div>
      </div>
      <div>
        <span className="text-[#C9A24D] font-black uppercase tracking-widest text-[10px] mb-6 block">Legacy & Excellence</span>
        <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">Decades of Market Mastery in Islamabad</h2>
        <p className="text-[#C9D1D9] text-lg font-light leading-relaxed mb-10">
          Insignia Marketing MAC (MAC Estate & Builders) represents the pinnacle of real estate consultancy. We provide a bridge between local heritage and global investment standards.
        </p>
        <div className="grid grid-cols-2 gap-12 mb-12 border-t border-[#1F2933] pt-10">
          <div>
            <div className="text-4xl font-bold text-[#F5F7FA] mb-2">12+</div>
            <p className="text-[#8B949E] text-xs font-black uppercase tracking-widest">Years Experience</p>
          </div>
          <div>
            <div className="text-4xl font-bold text-[#F5F7FA] mb-2">500+</div>
            <p className="text-[#8B949E] text-xs font-black uppercase tracking-widest">Global Clients</p>
          </div>
        </div>
        <button onClick={() => setPage('ABOUT')} className="group flex items-center text-[#C9A24D] font-black uppercase tracking-[0.2em] text-xs hover:gap-4 transition-all">
          Explore Our Story <ArrowRight className="ml-2 w-5 h-5" />
        </button>
      </div>
    </section>

    {/* 3. Service Highlights */}
    <section className="bg-[#141C25] py-32 rounded-[5rem] mx-6 mb-32 border border-[#1F2933]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">Expert Services</h2>
          <p className="text-[#8B949E] max-w-xl mx-auto font-medium">Professional solutions for professional investors.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-10">
          {[
            { title: 'Project Marketing', icon: <Briefcase />, desc: 'Transforming developments into brands with high-velocity sales strategies.' },
            { title: 'Asset Management', icon: <Building2 />, desc: 'Full-cycle management of your residential and commercial properties.' },
            { title: 'Consultancy', icon: <TrendingUp />, desc: 'Market intelligence and data-backed investment advisory.' }
          ].map((s, i) => (
            <div key={i} className="bg-[#0E141B] p-12 rounded-[3rem] border border-[#1F2933] hover:border-[#C9A24D]/40 transition-premium group">
              <div className="w-14 h-14 bg-[#141C25] rounded-2xl flex items-center justify-center text-[#C9A24D] mb-8 group-hover:bg-[#C9A24D] group-hover:text-[#0E141B] transition-premium">
                {s.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{s.title}</h3>
              <p className="text-[#8B949E] leading-relaxed font-light text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* 4. Featured Locations */}
    <section className="max-w-7xl mx-auto px-6 mb-32">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div>
          <h2 className="text-4xl md:text-6xl font-bold mb-4">Elite Areas</h2>
          <p className="text-[#8B949E] font-medium uppercase tracking-widest text-xs">Prime investment zones across the north.</p>
        </div>
        <button onClick={() => setPage('LOCATIONS')} className="px-10 py-4 border border-[#1F2933] rounded-full font-black text-[#F5F7FA] hover:bg-[#C9A24D] hover:text-[#0E141B] transition-premium uppercase tracking-widest text-[10px]">
          View Locations
        </button>
      </div>
      <div className="grid md:grid-cols-2 gap-10">
        <div onClick={() => setPage('LOCATIONS')} className="group relative h-[600px] rounded-[3rem] overflow-hidden cursor-pointer shadow-2xl border border-[#1F2933]">
          <img src="https://plus.unsplash.com/premium_photo-1661908377130-772731de98f6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGhvdXNlfGVufDB8fDB8fHww" className="w-full h-full object-cover opacity-80 transition-transform duration-[2s] group-hover:scale-110" alt="Murree" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E141B] via-transparent to-transparent" />
          <div className="absolute bottom-12 left-12">
            <h3 className="text-4xl font-bold text-[#F5F7FA] mb-4">Murree Hills</h3>
            <p className="text-[#C9A24D] flex items-center font-black uppercase tracking-[0.2em] text-xs">
              <Trees className="w-5 h-5 mr-3" /> Resort Living & High Yields
            </p>
          </div>
        </div>
        <div onClick={() => setPage('LOCATIONS')} className="group relative h-[600px] rounded-[3rem] overflow-hidden cursor-pointer shadow-2xl border border-[#1F2933]">
          <img src="https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aG91c2V8ZW58MHx8MHx8fDA%3D" className="w-full h-full object-cover opacity-80 transition-transform duration-[2s] group-hover:scale-110" alt="Islamabad" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E141B] via-transparent to-transparent" />
          <div className="absolute bottom-12 left-12">
            <h3 className="text-4xl font-bold text-[#F5F7FA] mb-4">Islamabad City</h3>
            <p className="text-[#C9A24D] flex items-center font-black uppercase tracking-[0.2em] text-xs">
              <Landmark className="w-5 h-5 mr-3" /> Modern Capital Infrastructure
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* 5. Featured Properties Grid */}
    <section className="bg-[#0E141B] py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">Top Listings</h2>
          <p className="text-[#8B949E] font-medium uppercase tracking-widest text-[10px]">Verified Investor-Ready Assets</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {PROPERTIES.map(p => (
            <PropertyCard 
              key={p.id} 
              property={p} 
              onClick={() => { setSelectedProperty(p); setPage('DETAILS'); }} 
            />
          ))}
        </div>
      </div>
    </section>

    {/* 6. Why Choose Us */}
    <section className="bg-[#141C25] py-32 rounded-[5rem] mx-6 border border-[#1F2933]">
      <div className="max-w-7xl mx-auto px-10 grid lg:grid-cols-2 gap-24 items-center">
        <div>
          <h2 className="text-4xl md:text-6xl font-bold mb-12 leading-tight">The Trust Standard in Pakistan Real Estate</h2>
          <div className="space-y-10">
            {[
              { title: 'Global Network', icon: <Users />, desc: 'Connected with international and local high-net-worth investors.' },
              { title: 'Data Driven', icon: <BarChart3 />, desc: 'We don’t guess. We use real-time market data to guide your entry and exit.' },
              { title: 'Legal Security', icon: <ShieldCheck />, desc: 'Absolute transparency in title deeds, transfers, and registry.' }
            ].map((item, i) => (
              <div key={i} className="flex gap-8">
                <div className="w-16 h-16 bg-[#0E141B] border border-[#1F2933] rounded-2xl flex items-center justify-center text-[#C9A24D] shrink-0">
                  {React.cloneElement(item.icon as any, { size: 28 })}
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                  <p className="text-[#8B949E] text-sm leading-relaxed font-light">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[4rem] overflow-hidden border border-[#1F2933] aspect-square">
          <img src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8cmVhbCUyMGVzdGF0ZXxlbnwwfHwwfHx8MA%3D%3D" className="w-full h-full object-cover " alt="Expertise" />
        </div>
      </div>
    </section>

    {/* 7. Client Trust / Review Snapshot */}
    <section className="py-40 text-center max-w-4xl mx-auto px-6">
      <Quote size={48} className="text-[#C9A24D]/20 mx-auto mb-10" />
      <h2 className="text-2xl md:text-4xl font-serif text-[#F5F7FA] leading-relaxed mb-12 italic">
        "Insignia Marketing MAC handled my property purchase in Murree with total transparency. Their data-driven approach to ROI helped me secure an asset that appreciated by 35% in 18 months."
      </h2>
      <div className="flex flex-col items-center">
        <div className="w-16 h-16 bg-[#C9A24D] rounded-full flex items-center justify-center text-[#0E141B] font-black mb-4">HA</div>
        <p className="text-xl font-bold text-[#F5F7FA]">Hamza Ahmed</p>
        <p className="text-[#C9A24D] text-[10px] font-black uppercase tracking-widest mt-1">Overseas Property Investor</p>
      </div>
    </section>

    {/* 8. Strong Call-to-Action */}
    <section className="max-w-7xl mx-auto px-6 pb-40">
      <div className="bg-[#C9A24D] p-16 md:p-24 rounded-[4rem] text-center text-[#0E141B] relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <h2 className="text-4xl md:text-7xl font-bold mb-10 leading-tight">Secure Your Portfolio Legacy Today</h2>
        <p className="text-xl md:text-2xl mb-14 max-w-3xl mx-auto font-medium opacity-80">Book a strategy session with Islamabad’s top real estate advisors.</p>
        <button onClick={() => setPage('CONTACT')} className="px-16 py-6 bg-[#0E141B] text-[#C9A24D] font-black rounded-full text-lg hover:scale-105 transition-transform shadow-2xl uppercase tracking-widest">
          Schedule Meeting
        </button>
      </div>
    </section>
  </div>
);

const AboutPage = () => (
  <div className="pt-32 animate-fade-in">
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="mb-32">
        <span className="text-[#C9A24D] font-black uppercase tracking-widest text-xs mb-6 block">Company Story</span>
        <h1 className="text-5xl md:text-8xl font-bold mb-12 text-[#F5F7FA]">Architecture of Trust.</h1>
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <p className="text-[#C9D1D9] text-2xl font-light leading-relaxed">
            Insignia Marketing MAC was founded with a vision to professionalize the real estate sector in Pakistan. Moving away from traditional brokerage towards a consultancy-first model.
          </p>
          <div className="space-y-8 text-[#8B949E] text-lg leading-relaxed">
            <p>Our journey began as MAC Estate & Builders, focusing on infrastructure. As the market evolved, we identified a critical need for transparent marketing for mega-projects in Islamabad and Murree.</p>
            <p>Today, we represent the elite developers, ensuring their projects are marketed to the right demographic while protecting our buyers from market volatility.</p>
          </div>
        </div>
      </div>
      
      <div className="grid md:grid-cols-3 gap-12 mb-40">
        {[
          { title: 'Mission', icon: <Search />, desc: 'To provide a transparent, data-driven property acquisition experience for every investor.' },
          { title: 'Vision', icon: <Landmark />, desc: 'To be the most trusted high-end property consultancy in South Asia by 2030.' },
          { title: 'Team', icon: <Users />, desc: 'A collective of legal experts, market analysts, and strategic marketers.' }
        ].map((v, i) => (
          <div key={i} className="bg-[#141C25] p-12 rounded-[3rem] border border-[#1F2933] text-center">
            <div className="w-16 h-16 bg-[#C9A24D] rounded-full flex items-center justify-center text-[#0E141B] mx-auto mb-8 shadow-2xl">{v.icon}</div>
            <h3 className="text-2xl font-bold text-[#F5F7FA] mb-4">{v.title}</h3>
            <p className="text-[#8B949E] text-sm leading-relaxed font-light">{v.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const ServicesPage = () => (
  <div className="pt-32 animate-fade-in">
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="text-center mb-32">
        <h1 className="text-5xl md:text-8xl font-bold text-[#F5F7FA] mb-6">Strategic Solutions</h1>
        <p className="text-[#C9A24D] uppercase tracking-widest font-black text-xs">Premium End-to-End Property Advisory</p>
      </div>

      <div className="space-y-16">
        {[
          { 
            title: 'Project Marketing', 
            icon: <Briefcase size={40} />, 
            desc: 'We transform construction sites into household brands. Our marketing covers digital saturation, event management, and elite buyer networking.',
            points: ['Targeted Digital Campaigns', 'International Roadshows', 'CRM Sales Management']
          },
          { 
            title: 'Investment Advisory', 
            icon: <BarChart3 size={40} />, 
            desc: 'Strategic entry and exit timing is crucial. We analyze CDA development schedules and tourism trends in Murree to guide your capital.',
            points: ['Capital Gain Forecasts', 'Rental Yield Strategy', 'Portfolio Diversification']
          },
          { 
            title: 'Buyer Support', 
            icon: <ShieldCheck size={40} />, 
            desc: 'From verification of title deeds to the final transfer at the registry, we handle every legal hurdle.',
            points: ['Title Deed Audit', 'Legal Documentation', 'Registry Support']
          }
        ].map((s, i) => (
          <div key={i} className="group bg-[#141C25] p-12 lg:p-20 rounded-[4rem] border border-[#1F2933] flex flex-col lg:flex-row gap-16 items-center hover:bg-[#141C25]/80 transition-premium">
            <div className="w-24 h-24 bg-[#0E141B] rounded-[2rem] border border-[#1F2933] flex items-center justify-center text-[#C9A24D] group-hover:scale-110 transition-transform">
              {s.icon}
            </div>
            <div className="flex-grow">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">{s.title}</h2>
              <p className="text-[#8B949E] text-lg font-light leading-relaxed mb-10 max-w-2xl">{s.desc}</p>
              <div className="flex flex-wrap gap-4">
                {s.points.map(p => (
                  <span key={p} className="bg-[#0E141B] border border-[#1F2933] px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-widest text-[#C9A24D]">{p}</span>
                ))}
              </div>
            </div>
            <button className="bg-[#C9A24D] text-[#0E141B] px-10 py-5 rounded-full text-xs font-black uppercase tracking-widest hover:scale-105 transition-transform">Enquire</button>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const ProjectsPage = ({ setSelectedProperty, setPage }: { setSelectedProperty: (p: Property) => void, setPage: (p: Page) => void }) => {
  const ongoing = PROPERTIES.filter(p => p.status === 'Ongoing');
  const completed = PROPERTIES.filter(p => p.status === 'Completed');
  const upcoming = PROPERTIES.filter(p => p.status === 'Upcoming');

  return (
    <div className="pt-32 animate-fade-in">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <h1 className="text-5xl md:text-8xl font-bold text-[#F5F7FA] mb-24 text-center">Development Portfolio</h1>
        
        {/* Ongoing */}
        <div className="mb-32">
          <div className="flex items-center gap-6 mb-12">
            <div className="w-4 h-4 rounded-full bg-yellow-500 animate-pulse" />
            <h2 className="text-3xl font-bold">Ongoing Developments</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {ongoing.map(p => <PropertyCard key={p.id} property={p} onClick={() => { setSelectedProperty(p); setPage('DETAILS'); }} />)}
          </div>
        </div>

        {/* Completed */}
        <div className="mb-32">
          <div className="flex items-center gap-6 mb-12">
            <div className="w-4 h-4 rounded-full bg-[#2F6B4F]" />
            <h2 className="text-3xl font-bold">Completed Masterpieces</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {completed.map(p => <PropertyCard key={p.id} property={p} onClick={() => { setSelectedProperty(p); setPage('DETAILS'); }} />)}
          </div>
        </div>

        {/* Upcoming */}
        <div>
          <div className="flex items-center gap-6 mb-12">
            <div className="w-4 h-4 rounded-full bg-[#C9A24D]" />
            <h2 className="text-3xl font-bold">Upcoming Landmarks</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 opacity-60 hover:opacity-100 transition-opacity">
            {upcoming.map(p => <PropertyCard key={p.id} property={p} onClick={() => { setSelectedProperty(p); setPage('DETAILS'); }} />)}
          </div>
        </div>
      </div>
    </div>
  );
};

const LocationsPage = () => (
  <div className="pt-32 animate-fade-in">
    <div className="max-w-7xl mx-auto px-6 py-20">
      <h1 className="text-5xl md:text-8xl font-bold text-[#F5F7FA] mb-24 text-center">Service Map</h1>
      
      <div className="grid lg:grid-cols-2 gap-20 mb-32">
        <div className="bg-[#141C25] rounded-[4rem] overflow-hidden border border-[#1F2933] p-10">
          <div className="aspect-video rounded-[3rem] overflow-hidden mb-12">
            <img src="https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover grayscale opacity-70" alt="Murree" />
          </div>
          <h2 className="text-4xl font-bold mb-6">Murree & Galiyat</h2>
          <p className="text-[#8B949E] text-lg font-light leading-relaxed mb-10">Focusing on high-yield tourism real estate. Murree projects offer 12-15% annual appreciation and seasonal high-rental demand.</p>
          <div className="flex flex-wrap gap-3">
            {['Bhurban', 'New Murree', 'Mall Road', 'Ayubia'].map(loc => (
              <span key={loc} className="bg-[#0E141B] border border-[#1F2933] px-6 py-3 rounded-full text-xs font-black uppercase tracking-widest text-[#C9A24D]">{loc}</span>
            ))}
          </div>
        </div>
        
        <div className="bg-[#141C25] rounded-[4rem] overflow-hidden border border-[#1F2933] p-10">
          <div className="aspect-video rounded-[3rem] overflow-hidden mb-12">
            <img src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover grayscale opacity-70" alt="Islamabad" />
          </div>
          <h2 className="text-4xl font-bold mb-6">Islamabad Capital</h2>
          <p className="text-[#8B949E] text-lg font-light leading-relaxed mb-10">Strategic urban development in CDA sectors. We specialize in Blue Area commercial zones and high-end residential sectors like E-7 and F-6.</p>
          <div className="flex flex-wrap gap-3">
            {['Blue Area', 'E-7', 'Gulberg Greens', 'DHA Islamabad'].map(loc => (
              <span key={loc} className="bg-[#0E141B] border border-[#1F2933] px-6 py-3 rounded-full text-xs font-black uppercase tracking-widest text-[#C9A24D]">{loc}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
);

const ListingsPage = ({ setPage, setSelectedProperty }: { setPage: (p: Page) => void, setSelectedProperty: (p: Property) => void }) => {
  const [filter, setFilter] = useState('All');
  const filtered = filter === 'All' ? PROPERTIES : PROPERTIES.filter(p => p.area === filter);

  return (
    <div className="pt-32 animate-fade-in">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row justify-between items-center mb-24 gap-12">
          <h1 className="text-5xl md:text-8xl font-bold text-[#F5F7FA]">Asset Portfolio.</h1>
          <div className="flex bg-[#141C25] p-2 rounded-full border border-[#1F2933]">
            {['All', 'Islamabad', 'Murree'].map(f => (
              <button 
                key={f}
                onClick={() => setFilter(f)}
                className={`px-10 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${filter === f ? 'bg-[#C9A24D] text-[#0E141B]' : 'text-[#8B949E] hover:text-[#F5F7FA]'}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {filtered.map(p => (
            <PropertyCard 
              key={p.id} 
              property={p} 
              onClick={() => { setSelectedProperty(p); setPage('DETAILS'); }} 
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const PropertyDetailsPage = ({ property }: { property: Property }) => (
  <div className="pt-32 animate-fade-in pb-40">
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="grid lg:grid-cols-3 gap-24">
        <div className="lg:col-span-2">
          <div className="rounded-[4rem] overflow-hidden aspect-video shadow-2xl border border-[#1F2933] mb-12">
            <img src={property.image} className="w-full h-full object-cover grayscale-0 group-hover:grayscale-0" alt={property.title} />
          </div>
          <div className="flex flex-col md:flex-row justify-between items-start mb-12 gap-8">
            <div>
              <div className="flex items-center text-[#C9A24D] mb-4">
                <MapPin size={20} className="mr-3" />
                <span className="text-xs font-black uppercase tracking-[0.3em]">{property.location}</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-[#F5F7FA] mb-6">{property.title}</h1>
            </div>
            <div className="bg-[#141C25] p-8 rounded-[2.5rem] border border-[#1F2933] min-w-[280px]">
              <div className="text-3xl font-black text-[#C9A24D] mb-1">{property.price}</div>
              <div className="text-[#8B949E] text-xs font-black uppercase tracking-widest">Premium Valuation</div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {[
              { label: 'Type', value: property.type },
              { label: 'Beds', value: property.beds || 'N/A' },
              { label: 'Baths', value: property.baths || 'N/A' },
              { label: 'Status', value: property.status },
            ].map((spec, i) => (
              <div key={i} className="bg-[#141C25] p-10 rounded-[2rem] border border-[#1F2933] text-center">
                <div className="text-[10px] text-[#C9A24D] uppercase font-black mb-2 tracking-widest">{spec.label}</div>
                <div className="font-bold text-[#F5F7FA] text-xl">{spec.value}</div>
              </div>
            ))}
          </div>

          <div className="prose prose-invert max-w-none">
            <h2 className="text-3xl font-bold mb-8">Asset Description</h2>
            <p className="text-[#C9D1D9] text-xl font-light leading-relaxed mb-12">{property.description}</p>
            <h2 className="text-3xl font-bold mb-8">Core Features</h2>
            <div className="grid grid-cols-2 gap-6">
              {property.features.map(f => (
                <div key={f} className="flex items-center gap-4 bg-[#141C25] p-6 rounded-2xl border border-[#1F2933]">
                  <CheckCircle2 size={24} className="text-[#2F6B4F]" />
                  <span className="text-[#F5F7FA] font-bold text-sm tracking-wide">{f}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-[#141C25] border border-[#1F2933] p-12 rounded-[4rem] sticky top-32 shadow-2xl">
            <h3 className="text-2xl font-bold text-[#F5F7FA] mb-10 text-center">Secure Inspection</h3>
            <div className="space-y-6">
              <input type="text" placeholder="Full Name" className="w-full bg-[#0E141B] border border-[#1F2933] rounded-2xl px-6 py-5 text-[#F5F7FA] focus:ring-2 focus:ring-[#C9A24D] outline-none" />
              <input type="email" placeholder="Email Address" className="w-full bg-[#0E141B] border border-[#1F2933] rounded-2xl px-6 py-5 text-[#F5F7FA] focus:ring-2 focus:ring-[#C9A24D] outline-none" />
              <textarea placeholder="Investment Requirements" rows={4} className="w-full bg-[#0E141B] border border-[#1F2933] rounded-2xl px-6 py-5 text-[#F5F7FA] focus:ring-2 focus:ring-[#C9A24D] outline-none" />
              <button className="w-full bg-[#C9A24D] text-[#0E141B] font-black py-6 rounded-2xl shadow-2xl hover:scale-105 transition-transform uppercase tracking-widest">
                Submit Inquiry
              </button>
              <p className="text-center text-[#8B949E] text-xs font-bold pt-4">Estimated Response: &lt; 2 Hours</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const InvestmentGuidePage = () => (
  <div className="pt-32 animate-fade-in">
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="text-center mb-32">
        <h1 className="text-5xl md:text-8xl font-bold text-[#F5F7FA] mb-6 uppercase">ROI Roadmap</h1>
        <p className="text-[#C9A24D] uppercase tracking-widest font-black text-xs">The Murree-Islamabad corridor mechanics.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-24 items-center mb-40">
        <div className="rounded-[4rem] overflow-hidden border border-[#1F2933] shadow-2xl aspect-video">
          <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover grayscale opacity-50" alt="Finance" />
        </div>
        <div className="space-y-12">
          <h2 className="text-4xl font-bold">The ROI Paradigm</h2>
          <p className="text-[#C9D1D9] text-xl font-light leading-relaxed">Pakistan’s real estate corridor from the capital to the northern peaks is currently undervalued relative to global benchmarks. This presents a high-alpha opportunity for the mid-term.</p>
          <ul className="space-y-8">
            {[
              { title: '15-22% Annual Appreciation', desc: 'Verified data from Islamabad CDA Sectors.' },
              { title: 'Tourism Rental Demand', desc: 'Summer & Winter influx in Murree ensures high Airbnb occupancy.' },
              { title: 'Institutional Flow', desc: 'Increased foreign direct investment in luxury high-rises.' }
            ].map((item, i) => (
              <li key={i} className="flex gap-6 items-start">
                <div className="w-10 h-10 bg-[#C9A24D]/10 rounded-xl flex items-center justify-center text-[#C9A24D] shrink-0">
                  <TrendingUp size={20} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                  <p className="text-[#8B949E] text-sm font-light">{item.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </div>
);

const ReviewsPage = () => (
  <div className="pt-32 animate-fade-in">
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="text-center mb-24">
        <h1 className="text-5xl md:text-8xl font-bold text-[#F5F7FA] mb-6">Client Circle</h1>
        <p className="text-[#C9A24D] uppercase tracking-widest font-black text-xs">Words from our global partners.</p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {[
          { name: 'Dr. Sarah Khan', role: 'UK Based Investor', quote: 'Insignia MAC simplified the overseas buying process. Their legal audit gave me the confidence to invest in Blue Area.' },
          { name: 'Ali Raza', role: 'Developer', quote: 'The most strategic marketing team in Islamabad. They sold out our project inventory months ahead of schedule.' },
          { name: 'Engr. Bilal', role: 'Homeowner', quote: 'Verified titles, smooth registry, and elite service. They found us exactly what we needed in Sector E-7.' },
          { name: 'Mrs. Fatima', role: 'Commercial Client', quote: 'Their data-driven approach to retail investment in Islamabad is second to none. Truly professional advisors.' },
          { name: 'Capt. Zaid', role: 'Investor', quote: 'Three deals completed. Each has appreciated significantly. They are the only firm I trust with my family capital.' },
          { name: 'Dr. Usman', role: 'Murree Owner', quote: 'Their Bhurban vacation home portfolio is stunning. The rental income management they provide is a major plus.' },
        ].map((r, i) => (
          <div key={i} className="bg-[#141C25] p-12 rounded-[3rem] border border-[#1F2933] shadow-sm hover:border-[#C9A24D]/40 transition-premium">
            <Quote className="text-[#C9A24D]/20 mb-8" size={32} />
            <p className="text-[#C9D1D9] text-lg mb-12 italic font-light leading-relaxed">"{r.quote}"</p>
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 bg-[#0E141B] rounded-full border border-[#1F2933] flex items-center justify-center text-[#C9A24D] font-black">
                {r.name.charAt(0)}{r.name.split(' ')[1].charAt(0)}
              </div>
              <div>
                <div className="font-bold text-[#F5F7FA]">{r.name}</div>
                <div className="text-[10px] text-[#C9A24D] font-black uppercase tracking-widest">{r.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const ContactPage = () => (
  <div className="pt-32 animate-fade-in">
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="grid lg:grid-cols-2 gap-24">
        <div>
          <h1 className="text-5xl md:text-8xl font-bold text-[#F5F7FA] mb-10 uppercase tracking-tighter">Insignia Connect.</h1>
          <p className="text-[#8B949E] text-xl font-light mb-20 max-w-lg">Our global advisors are available 24/7 for high-priority property consultation.</p>
          
          <div className="space-y-12">
            {[
              { title: 'Capital Office', icon: <MapPin />, val: 'Suite 405, Executive Plaza, Blue Area, Islamabad' },
              { title: 'Mail Network', icon: <Mail />, val: 'info@insigniamac.com' },
              { title: 'Global Hotline', icon: <Phone />, val: '051-123-4567 | 0300-123-4567' }
            ].map((item, i) => (
              <div key={i} className="flex gap-10 items-start">
                <div className="w-16 h-16 bg-[#C9A24D]/5 border border-[#C9A24D]/20 rounded-[1.5rem] flex items-center justify-center text-[#C9A24D] shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-bold text-2xl text-[#F5F7FA] mb-2">{item.title}</h3>
                  <p className="text-[#8B949E] text-lg font-light">{item.val}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#141C25] p-12 md:p-16 rounded-[4rem] border border-[#1F2933] shadow-2xl self-start">
          <h3 className="text-3xl font-bold text-[#F5F7FA] mb-10 text-center">Protocol Inquiry</h3>
          <div className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <input type="text" placeholder="Full Name" className="w-full bg-[#0E141B] border border-[#1F2933] rounded-2xl px-8 py-5 text-[#F5F7FA] outline-none focus:ring-2 focus:ring-[#C9A24D]" />
              <input type="email" placeholder="Email Address" className="w-full bg-[#0E141B] border border-[#1F2933] rounded-2xl px-8 py-5 text-[#F5F7FA] outline-none focus:ring-2 focus:ring-[#C9A24D]" />
            </div>
            <textarea placeholder="Portfolio Requirements" rows={6} className="w-full bg-[#0E141B] border border-[#1F2933] rounded-2xl px-8 py-5 text-[#F5F7FA] outline-none focus:ring-2 focus:ring-[#C9A24D] resize-none" />
            <button className="w-full bg-[#C9A24D] text-[#0E141B] font-black py-6 rounded-2xl shadow-2xl hover:scale-105 transition-transform uppercase tracking-[0.2em]">
              Dispatch Inquiry
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// --- Root Application ---

const App = () => {
  const [page, setPage] = useState<Page>('HOME');
  const [selectedProperty, setSelectedProperty] = useState<Property>(PROPERTIES[0]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [page]);

  const renderPage = () => {
    switch(page) {
      case 'HOME': return <HomePage setPage={setPage} setSelectedProperty={setSelectedProperty} />;
      case 'ABOUT': return <AboutPage />;
      case 'SERVICES': return <ServicesPage />;
      case 'PROJECTS': return <ProjectsPage setSelectedProperty={setSelectedProperty} setPage={setPage} />;
      case 'LOCATIONS': return <LocationsPage />;
      case 'LISTINGS': return <ListingsPage setPage={setPage} setSelectedProperty={setSelectedProperty} />;
      case 'DETAILS': return <PropertyDetailsPage property={selectedProperty} />;
      case 'INVESTMENT': return <InvestmentGuidePage />;
      case 'REVIEWS': return <ReviewsPage />;
      case 'CONTACT': return <ContactPage />;
      default: return <HomePage setPage={setPage} setSelectedProperty={setSelectedProperty} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0E141B]">
      <Navbar currentPage={page} setPage={setPage} />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
};

const rootElement = document.getElementById('root');
if (rootElement) {
  createRoot(rootElement).render(<App />);
}
