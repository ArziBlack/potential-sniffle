
const LogofolioSection = () => {
  const logos = [
    // Row 1
    { name: 'Charm', component: () => (
      <svg viewBox="0 0 120 60" className="w-full h-auto max-h-20">
        <text x="10" y="40" fill="white" fontSize="32" fontWeight="300" fontFamily="serif">Charm</text>
      </svg>
    )},
    { name: 'PoePoe', component: () => (
      <svg viewBox="0 0 120 60" className="w-full h-auto max-h-20">
        <text x="10" y="35" fill="white" fontSize="28" fontWeight="700">POEPOE</text>
      </svg>
    )},
    { name: 'Seven', component: () => (
      <svg viewBox="0 0 120 60" className="w-full h-auto max-h-20">
        <circle cx="60" cy="30" r="25" fill="none" stroke="white" strokeWidth="2"/>
        <text x="60" y="35" fill="white" fontSize="14" textAnchor="middle">SEVEN</text>
      </svg>
    )},
    { name: 'Chocolate', component: () => (
      <svg viewBox="0 0 140 60" className="w-full h-auto max-h-20">
        <text x="10" y="35" fill="white" fontSize="32" fontFamily="cursive" fontStyle="italic">Chocolate</text>
      </svg>
    )},
    { name: 'Yolanda', component: () => (
      <svg viewBox="0 0 100 60" className="w-full h-auto max-h-20">
        <circle cx="50" cy="25" r="20" fill="none" stroke="white" strokeWidth="2"/>
        <text x="50" y="50" fill="white" fontSize="14" textAnchor="middle" fontWeight="600">YOLANDA</text>
      </svg>
    )},
    { name: 'Same', component: () => (
      <svg viewBox="0 0 120 60" className="w-full h-auto max-h-20">
        <text x="10" y="35" fill="white" fontSize="32" fontWeight="700">SAME</text>
      </svg>
    )},
    // Row 2
    { name: 'LaSouth', component: () => (
      <svg viewBox="0 0 120 60" className="w-full h-auto max-h-20">
        <polygon points="40,15 60,15 50,35" fill="white"/>
        <text x="10" y="55" fill="white" fontSize="16" fontWeight="600">laSouth</text>
      </svg>
    )},
    { name: 'Kim Hong', component: () => (
      <svg viewBox="0 0 140 60" className="w-full h-auto max-h-20">
        <circle cx="30" cy="30" r="20" fill="none" stroke="white" strokeWidth="2"/>
        <text x="55" y="35" fill="white" fontSize="18" fontWeight="300">Kim Hong</text>
      </svg>
    )},
    { name: 'InsOut', component: () => (
      <svg viewBox="0 0 100 70" className="w-full h-auto max-h-20">
        <rect x="20" y="10" width="60" height="40" fill="none" stroke="white" strokeWidth="2"/>
        <text x="50" y="60" fill="white" fontSize="12" textAnchor="middle" fontWeight="600">INS.OUT</text>
      </svg>
    )},
    { name: 'MAI', component: () => (
      <svg viewBox="0 0 100 70" className="w-full h-auto max-h-20">
        <path d="M 30 20 Q 50 40 70 20" fill="none" stroke="white" strokeWidth="2"/>
        <text x="50" y="60" fill="white" fontSize="14" textAnchor="middle" fontWeight="600">M.A.I</text>
      </svg>
    )},
    { name: 'English Service', component: () => (
      <svg viewBox="0 0 140 60" className="w-full h-auto max-h-20">
        <rect x="20" y="20" width="30" height="20" fill="white"/>
        <text x="55" y="35" fill="white" fontSize="14" fontWeight="700">ENGLISH SERVICE</text>
      </svg>
    )},
    { name: 'Lee Hong Son', component: () => (
      <svg viewBox="0 0 120 60" className="w-full h-auto max-h-20">
        <text x="10" y="30" fill="white" fontSize="24" fontWeight="700">LEE</text>
        <text x="10" y="50" fill="white" fontSize="20" fontWeight="600">HONG SON</text>
      </svg>
    )},
    // Row 3
    { name: 'Thanh Tam', component: () => (
      <svg viewBox="0 0 100 70" className="w-full h-auto max-h-20">
        <rect x="25" y="10" width="15" height="30" fill="white"/>
        <rect x="45" y="10" width="15" height="30" fill="white"/>
        <rect x="65" y="10" width="15" height="30" fill="white"/>
        <text x="50" y="60" fill="white" fontSize="12" textAnchor="middle" fontWeight="600">THANH TAM</text>
      </svg>
    )},
    { name: 'Di Ut', component: () => (
      <svg viewBox="0 0 100 70" className="w-full h-auto max-h-20">
        <rect x="25" y="15" width="50" height="30" rx="15" fill="none" stroke="white" strokeWidth="2"/>
        <text x="50" y="58" fill="white" fontSize="12" textAnchor="middle" fontWeight="600">DI UT</text>
      </svg>
    )},
    { name: 'Minh Thy', component: () => (
      <svg viewBox="0 0 120 60" className="w-full h-auto max-h-20">
        <text x="10" y="35" fill="white" fontSize="28" fontFamily="cursive">minh thy</text>
      </svg>
    )},
    { name: 'Twentees', component: () => (
      <svg viewBox="0 0 140 60" className="w-full h-auto max-h-20">
        <text x="10" y="35" fill="white" fontSize="22" fontWeight="700">twentees</text>
      </svg>
    )},
    { name: 'Mini', component: () => (
      <svg viewBox="0 0 100 60" className="w-full h-auto max-h-20">
        <text x="10" y="35" fill="white" fontSize="28" fontFamily="cursive" fontStyle="italic">Mini</text>
      </svg>
    )},
    { name: 'Mita', component: () => (
      <svg viewBox="0 0 100 60" className="w-full h-auto max-h-20">
        <text x="10" y="35" fill="white" fontSize="26" fontWeight="600">mita</text>
      </svg>
    )},
  ];

  return (
    <section className="min-h-screen flex flex-col bg-gradient-to-b from-blue-50 to-blue-100">
      {/* Header */}
      <div className="px-8 md:px-20 pt-12 md:pt-16 pb-8 md:pb-10 flex flex-col md:flex-row justify-between items-start">
        <div className="mb-8 md:mb-0">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-blue-900 tracking-tight mb-2">
            LOGOFOLIO
          </h1>
          <p className="text-lg text-slate-600 mb-1">selected logos & marks</p>
          <p className="text-base text-slate-500">©2020-2022</p>
        </div>
        
        <nav className="flex gap-8 md:gap-12 flex-wrap md:mt-5">
          <a href="#branding" className="text-blue-900 font-medium hover:opacity-70 transition-opacity">
            branding
          </a>
          <a href="#print-ads" className="text-blue-900 font-medium hover:opacity-70 transition-opacity">
            print ads
          </a>
          <a href="#social-media" className="text-blue-900 font-medium hover:opacity-70 transition-opacity">
            social media
          </a>
          <a href="#artwork" className="text-blue-900 font-medium hover:opacity-70 transition-opacity">
            artwork
          </a>
        </nav>
      </div>

      {/* Logos Container */}
      <div className="flex-1 bg-blue-900 px-8 md:px-20 py-12 md:py-16 flex items-center justify-center">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-8 md:gap-12 lg:gap-14 max-w-7xl w-full">
          {logos.map((logo, index) => (
            <div
              key={index}
              className="flex items-center justify-center p-4 cursor-pointer transition-all duration-300 hover:scale-110 hover:opacity-80"
            >
              <logo.component />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LogofolioSection;