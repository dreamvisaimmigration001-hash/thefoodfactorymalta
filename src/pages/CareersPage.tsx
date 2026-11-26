import React, { useState } from 'react';
import { PageId } from '../types';
import {
  Briefcase,
  MapPin,
  Clock,
  CheckCircle2,
  Users,
  Award,
  ShieldCheck,
  ChevronRight,
  Search,
  Filter,
  Send,
  HeartHandshake,
  GraduationCap,
  UtensilsCrossed,
  Sparkles,
  ArrowRight,
  FileCheck,
  Building,
  Check,
  X
} from 'lucide-react';

interface CareersPageProps {
  onNavigate: (page: PageId) => void;
}

interface JobOpening {
  id: string;
  title: string;
  department: 'Culinary' | 'QA & Lab' | 'Engineering' | 'Logistics' | 'Operations' | 'Management';
  location: string;
  type: string;
  experience: string;
  badge?: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
}

const JOB_OPENINGS: JobOpening[] = [
  {
    id: 'job-1',
    title: 'Senior Culinary R&D Chef (New Product Development)',
    department: 'Culinary',
    location: 'Bulebel Industrial Estate, Żejtun, Malta',
    type: 'Full-Time · Permanent',
    experience: '5+ Years in High-Volume Manufacturing / Fine Dining',
    badge: 'Urgent Hire',
    summary: 'Lead formulation and sensory scaling of Mediterranean ready-meals, sous-vide proteins, and clean-label retail lines in our advanced culinary lab.',
    responsibilities: [
      'Formulate innovative recipe prototypes and translate them to automated batch kettles and steam cookers.',
      'Conduct sensory evaluation panels and shelf-life stability tests in collaboration with QA microbiologists.',
      'Optimize nutritional profiles for healthcare and commercial retail client tender specifications.',
      'Train line leaders on culinary execution, portion control, and flavor consistency.',
    ],
    requirements: [
      'Culinary Arts Degree or equivalent Master Chef certification.',
      'Proven background in industrial food manufacturing, cook-chill, or high-volume banqueting.',
      'Deep understanding of HACCP, allergen segregation, and clean-label shelf-life extension.',
    ],
  },
  {
    id: 'job-2',
    title: 'Food Safety & Quality Assurance (QA) Specialist',
    department: 'QA & Lab',
    location: 'Bulebel Industrial Estate, Żejtun, Malta',
    type: 'Full-Time · Shift Based',
    experience: '3+ Years in BRC / IFS / ISO 22000 Environments',
    badge: 'High Priority',
    summary: 'Monitor critical control points across our 35,000 SQM complex, oversee micro-testing protocols, and maintain Grade A BRC Food Safety audit readiness.',
    responsibilities: [
      'Conduct daily organoleptic and microbiological sampling of raw inputs, WIP, and finished goods.',
      'Supervise clean-room hygiene sanitation cycles and swab validations.',
      'Manage non-conformance logs and conduct root-cause analysis with production management.',
      'Liaise with external audit inspectors and veterinary healthcare authorities.',
    ],
    requirements: [
      'B.Sc. in Food Science, Microbiology, Chemistry, or Food Safety Management.',
      'Certified internal auditor for BRC Food v9, IFS Food, or ISO 22000.',
      'Fluency in technical English; knowledge of Maltese or Italian is advantageous.',
    ],
  },
  {
    id: 'job-3',
    title: 'Industrial Automation & Maintenance Engineer',
    department: 'Engineering',
    location: 'Bulebel Industrial Estate, Żejtun, Malta',
    type: 'Full-Time · Permanent',
    experience: '4+ Years in Mechatronics or Food Packaging Lines',
    badge: 'Key Technical Role',
    summary: 'Ensure 99.8% uptime across automated tray-sealers, spiral freezers, steam retorts, and robotic packaging cells at our modern manufacturing plant.',
    responsibilities: [
      'Execute preventative and predictive maintenance on high-speed MAP packaging equipment.',
      'Troubleshoot Siemens / Allen-Bradley PLCs, pneumatics, and variable frequency drives.',
      'Optimize thermal heat-recovery systems and monitor central ammonia refrigeration chillers.',
      'Champion safety lockout-tagout (LOTO) protocols across technical maintenance shifts.',
    ],
    requirements: [
      'Degree or Higher National Diploma in Mechatronics, Electrical, or Mechanical Engineering.',
      'Wireman’s License (A & B) or international equivalent electrical accreditation.',
      'Hands-on experience with steam systems, vacuum skin packagers, and automated conveyance.',
    ],
  },
  {
    id: 'job-4',
    title: 'Cold-Chain Warehouse & Logistics Supervisor',
    department: 'Logistics',
    location: 'Bulebel Industrial Estate, Żejtun, Malta',
    type: 'Full-Time · Shift Based',
    experience: '3+ Years in Temperature-Controlled Supply Chain',
    summary: 'Direct outbound distribution of 34,500 daily meals to hospitals, airlines, and supermarkets while maintaining strict -18°C and +4°C temperature integrity.',
    responsibilities: [
      'Coordinate dispatch schedules for refrigerated fleet across Malta, Gozo, and maritime ports.',
      'Manage computerized barcode WMS inventory, lot-tracking, and FIFO rotation.',
      'Oversee safe material handling in multi-tier deep-freeze storage bays.',
      'Audit vehicle temperature telematics and GPS dispatch route efficiency.',
    ],
    requirements: [
      'Demonstrated leadership in FMCG or temperature-controlled logistics warehousing.',
      'Proficiency with Warehouse Management Systems (WMS) and ERP software.',
      'Valid driver license and forklift / reach-truck operator certification.',
    ],
  },
  {
    id: 'job-5',
    title: 'Head Artisan Baker & Viennoiserie Specialist',
    department: 'Culinary',
    location: 'Bulebel Industrial Estate, Żejtun, Malta',
    type: 'Full-Time · Early Morning / Day Shift',
    experience: '5+ Years Artisan Baking',
    badge: 'Craft & Scale',
    summary: 'Lead our dedicated stone-deck bakery producing traditional Maltese crusty bread, European sourdoughs, and butter viennoiserie for luxury hotels and retail.',
    responsibilities: [
      'Master natural levain starters and long-fermentation dough management.',
      'Oversee computerized spiral mixers, deck ovens, and automatic laminating equipment.',
      'Develop seasonal artisan pastry lines for corporate events and hospitality brands.',
      'Maintain strict weight tolerances and baking color standards.',
    ],
    requirements: [
      'Master Baker qualification with proven expertise in laminated doughs and artisan breads.',
      'Ability to balance artisanal craftsmanship with scalable industrial batch production.',
      'Passion for quality ingredients, heritage Maltese grains, and French butter techniques.',
    ],
  },
  {
    id: 'job-6',
    title: 'Healthcare Dietary Catering Manager',
    department: 'Operations',
    location: 'Bulebel Industrial Estate, Żejtun, Malta',
    type: 'Full-Time · Permanent',
    experience: '4+ Years Healthcare or Institutional Catering',
    summary: 'Supervise customized clinical dietary production (texture-modified, low-sodium, renal, and pediatric meals) for state hospitals and senior residences.',
    responsibilities: [
      'Ensure 100% adherence to hospital dietitian meal plans and nutritional standards.',
      'Supervise tray-line automated portioning and blast-chilling validation.',
      'Conduct daily audit rounds to verify patient allergy safety and dietary cards.',
      'Lead a team of 40+ culinary plating specialists and assembly technicians.',
    ],
    requirements: [
      'Diploma in Dietetics, Nutrition, or Hospitality Management.',
      'Prior background in hospital catering, nursing home dietary systems, or airline food.',
      'Exceptional attention to precision and patient food safety protocols.',
    ],
  },
];

const PERKS = [
  {
    icon: UtensilsCrossed,
    title: 'Freshly Prepared Meals',
    description: 'Complimentary wholesome hot meals, fresh salads, and barista coffee provided daily in our employee culinary canteen.',
  },
  {
    icon: GraduationCap,
    title: 'Culinary Academy Training',
    description: 'Fully sponsored accredited certifications in Food Safety, HACCP, Mechatronics, and language proficiency.',
  },
  {
    icon: HeartHandshake,
    title: 'Relocation & Visa Support',
    description: 'Comprehensive relocation support, work permit processing, and initial accommodation assistance for specialized international recruits.',
  },
  {
    icon: ShieldCheck,
    title: 'Health & Wellbeing Scheme',
    description: 'Full health insurance cover, annual medical screenings, ergonomic safety apparel, and employee wellness initiatives.',
  },
  {
    icon: Award,
    title: 'Career Advancement',
    description: 'Fast-track promotion pathways across our 12 group brands, from culinary kitchen staff to executive plant leadership.',
  },
  {
    icon: Users,
    title: 'Diverse & Inclusive Culture',
    description: 'Join a collaborative family of over 600 culinary professionals representing more than 40 different nations.',
  },
];

export const CareersPage: React.FC<CareersPageProps> = ({ onNavigate }) => {
  const [selectedDept, setSelectedDept] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeJobModal, setActiveJobModal] = useState<JobOpening | null>(null);
  const [appliedRole, setAppliedRole] = useState<JobOpening | null>(null);

  // Application form state
  const [appForm, setAppForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    location: '',
    experience: '',
    resumeName: '',
    coverNote: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedAppId, setSubmittedAppId] = useState<string | null>(null);

  const departments = ['All', 'Culinary', 'QA & Lab', 'Engineering', 'Logistics', 'Operations'];

  const filteredJobs = JOB_OPENINGS.filter((job) => {
    const matchesDept = selectedDept === 'All' || job.department === selectedDept;
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.department.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDept && matchesSearch;
  });

  const handleApplyClick = (job: JobOpening) => {
    setActiveJobModal(null);
    setAppliedRole(job);
    setSubmittedAppId(null);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!appForm.fullName || !appForm.email || !appForm.phone) {
      alert('Please fill in required fields: Full Name, Email, and Phone.');
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      const generatedId = `TFF-APP-${Math.floor(100000 + Math.random() * 900000)}`;
      setSubmittedAppId(generatedId);
    }, 1200);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAppForm((prev) => ({ ...prev, resumeName: file.name }));
    }
  };

  return (
    <div className="w-full bg-[#FBF9F5] text-[#1A1A1A] pt-24 pb-24 font-sans-ui">
      {/* 1. Hero Section */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto mb-16 md:mb-20">
        <div className="border-b border-black/8 pb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C13B2B]/10 text-[#C13B2B] text-xs font-mono font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>CAREERS AT THE FOOD FACTORY MALTA</span>
          </div>

          <h1 className="font-display font-black text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-[#111111] uppercase leading-[0.9]">
            CRAFT TASTE.<br />
            <span className="text-[#C13B2B]">BUILD YOUR CAREER.</span>
          </h1>

          <p className="font-editorial italic text-2xl md:text-3xl text-[#444444] mt-6 max-w-3xl leading-snug">
            Join Europe's foremost food manufacturing ecosystem. From artisan bakery and high-tech culinary R&D to automated packaging, explore how your passion feeds thousands every day.
          </p>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10 pt-8 border-t border-black/8">
            <div className="bg-white p-4 rounded-2xl border border-black/5 shadow-2xs">
              <span className="font-display font-black text-3xl sm:text-4xl text-[#111111] block">600+</span>
              <span className="font-mono text-xs text-black/60 uppercase">Team Members</span>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-black/5 shadow-2xs">
              <span className="font-display font-black text-3xl sm:text-4xl text-[#C13B2B] block">35K SQM</span>
              <span className="font-mono text-xs text-black/60 uppercase">High-Tech Complex</span>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-black/5 shadow-2xs">
              <span className="font-display font-black text-3xl sm:text-4xl text-[#111111] block">40+</span>
              <span className="font-mono text-xs text-black/60 uppercase">Nations Represented</span>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-black/5 shadow-2xs">
              <span className="font-display font-black text-3xl sm:text-4xl text-emerald-700 block">34,500</span>
              <span className="font-mono text-xs text-black/60 uppercase">Daily Meals Crafted</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Candidate Offer Letter Verification Banner (Special Integration) */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto mb-16">
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-700 relative overflow-hidden">
          <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-mono font-bold tracking-wide uppercase border border-emerald-500/30">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>OFFICIAL VERIFICATION PORTAL</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Received an Employment Offer Letter?
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Candidates, recruitment agencies, and institutional partners can verify official offer letters and examine cryptographically stamped documents instantly via our lookup portal.
              </p>
            </div>

            <button
              onClick={() => onNavigate('verification')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm uppercase tracking-wider rounded-xl shadow-lg transition-transform transform active:scale-95 shrink-0"
            >
              <span>Verify Reference Number</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 3. Job Openings Search & Directory */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto mb-20" id="openings">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <span className="text-xs font-mono text-[#C13B2B] uppercase font-bold tracking-widest block mb-1">
              CURRENT OPPORTUNITIES
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-[#111111] uppercase">
              EXPLORE OPEN ROLES ({filteredJobs.length})
            </h2>
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-black/40" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by role or keyword..."
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-black/10 rounded-xl text-sm font-sans focus:outline-none focus:ring-2 focus:ring-[#C13B2B] transition"
            />
          </div>
        </div>

        {/* Department Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 border-b border-black/8 scrollbar-none">
          <span className="text-xs font-mono text-black/40 uppercase mr-2 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> Filter:
          </span>
          {departments.map((dept) => (
            <button
              key={dept}
              onClick={() => setSelectedDept(dept)}
              className={`px-4 py-2 rounded-xl text-xs font-display font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                selectedDept === dept
                  ? 'bg-[#C13B2B] text-white shadow-sm'
                  : 'bg-white hover:bg-[#F4EFE6] text-[#333333] border border-black/5'
              }`}
            >
              {dept}
            </button>
          ))}
        </div>

        {/* Job Listings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job) => (
              <div
                key={job.id}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-black/8 shadow-sm hover:shadow-md transition flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <span className="px-3 py-1 rounded-full bg-[#F4EFE6] text-[#111111] text-[11px] font-mono font-bold uppercase tracking-wider">
                      {job.department}
                    </span>
                    {job.badge && (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#C13B2B]/10 text-[#C13B2B] border border-[#C13B2B]/20 text-[10px] font-bold uppercase font-mono">
                        {job.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display font-bold text-xl sm:text-2xl text-[#111111] group-hover:text-[#C13B2B] transition-colors leading-snug mb-2">
                    {job.title}
                  </h3>

                  <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-black/60 mb-4 font-mono">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#C13B2B]" />
                      {job.location.split(',')[0]}, Malta
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-black/40" />
                      {job.type}
                    </span>
                  </div>

                  <p className="text-sm text-black/70 leading-relaxed mb-6 font-sans">
                    {job.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-black/5 flex items-center justify-between gap-3">
                  <button
                    onClick={() => setActiveJobModal(job)}
                    className="text-xs font-mono font-bold uppercase tracking-wider text-black/70 hover:text-[#C13B2B] transition inline-flex items-center gap-1"
                  >
                    <span>View Role Details</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => handleApplyClick(job)}
                    className="px-5 py-2.5 bg-[#121212] hover:bg-[#C13B2B] text-white text-xs font-display font-bold uppercase tracking-wider rounded-xl transition shadow-xs"
                  >
                    Apply Now
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full bg-white rounded-3xl p-12 text-center border border-black/8">
              <Briefcase className="w-12 h-12 text-black/20 mx-auto mb-3" />
              <h4 className="font-display font-bold text-xl text-[#111111] uppercase mb-1">
                No matching opportunities found
              </h4>
              <p className="text-sm text-black/60 max-w-md mx-auto mb-6">
                We are always seeking exceptional culinary chefs, engineers, and QA talent. Feel free to submit an open speculative application.
              </p>
              <button
                onClick={() =>
                  handleApplyClick({
                    id: 'speculative',
                    title: 'General Speculative Culinary & Operations Application',
                    department: 'Operations',
                    location: 'Malta',
                    type: 'Full-Time',
                    experience: 'Any',
                    summary: 'Direct submission to our talent pool.',
                    responsibilities: [],
                    requirements: [],
                  })
                }
                className="px-6 py-2.5 bg-[#C13B2B] text-white font-display text-xs font-bold uppercase tracking-wider rounded-xl shadow"
              >
                Submit Speculative Application
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 4. Perks & Why Join The Food Factory Malta */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto mb-20">
        <div className="bg-[#121212] text-white rounded-3xl p-8 sm:p-14">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-mono text-[#C13B2B] uppercase font-bold tracking-widest block mb-2">
              WHY BUILD YOUR FUTURE WITH US
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl uppercase leading-tight">
              WORLD-CLASS FACILITY.<br />FAMILY-DRIVEN CULTURE.
            </h2>
            <p className="font-editorial italic text-lg sm:text-xl text-white/70 mt-3">
              Founded in 1989, we have grown into one of the Mediterranean's most technologically advanced food complexes while retaining our core values of care, respect, and craft.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PERKS.map((perk, idx) => {
              const IconComp = perk.icon;
              return (
                <div
                  key={idx}
                  className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#C13B2B]/20 text-[#C13B2B] flex items-center justify-center mb-4">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-lg uppercase tracking-wide mb-2">
                    {perk.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans">
                    {perk.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Job Details Modal */}
      {activeJobModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 border border-black/10 shadow-2xl relative my-8 max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95">
            <button
              onClick={() => setActiveJobModal(null)}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-black/5 text-black/60 hover:text-black transition"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="px-3 py-1 rounded-full bg-[#F4EFE6] text-[#111111] text-xs font-mono font-bold uppercase tracking-wider inline-block mb-3">
              {activeJobModal.department}
            </span>

            <h3 className="font-display font-black text-2xl sm:text-3xl text-[#111111] uppercase leading-tight mb-2">
              {activeJobModal.title}
            </h3>

            <div className="flex flex-wrap gap-4 text-xs font-mono text-black/60 mb-6 pb-4 border-b border-black/8">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#C13B2B]" />
                {activeJobModal.location}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {activeJobModal.type}
              </span>
              <span className="flex items-center gap-1">
                <Briefcase className="w-3.5 h-3.5" />
                {activeJobModal.experience}
              </span>
            </div>

            <div className="space-y-6 text-sm text-black/80 font-sans">
              <div>
                <h4 className="font-display font-bold text-base text-[#111111] uppercase mb-2">
                  Role Overview
                </h4>
                <p className="leading-relaxed">{activeJobModal.summary}</p>
              </div>

              {activeJobModal.responsibilities.length > 0 && (
                <div>
                  <h4 className="font-display font-bold text-base text-[#111111] uppercase mb-2">
                    Key Responsibilities
                  </h4>
                  <ul className="space-y-2">
                    {activeJobModal.responsibilities.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#C13B2B] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeJobModal.requirements.length > 0 && (
                <div>
                  <h4 className="font-display font-bold text-base text-[#111111] uppercase mb-2">
                    Qualifications & Experience
                  </h4>
                  <ul className="space-y-2">
                    {activeJobModal.requirements.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="mt-8 pt-6 border-t border-black/8 flex items-center justify-end gap-3">
              <button
                onClick={() => setActiveJobModal(null)}
                className="px-5 py-2.5 rounded-xl border border-black/10 text-xs font-display font-bold uppercase hover:bg-black/5 transition"
              >
                Close
              </button>
              <button
                onClick={() => handleApplyClick(activeJobModal)}
                className="px-6 py-2.5 bg-[#C13B2B] hover:bg-[#A02B1D] text-white text-xs font-display font-bold uppercase tracking-wider rounded-xl shadow transition"
              >
                Apply for this Position
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 6. Application Submission Drawer / Modal */}
      {appliedRole && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 border border-black/10 shadow-2xl relative my-8 max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95">
            <button
              onClick={() => {
                setAppliedRole(null);
                setSubmittedAppId(null);
              }}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-black/5 text-black/60 hover:text-black transition"
            >
              <X className="w-5 h-5" />
            </button>

            {submittedAppId ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto text-2xl font-bold">
                  ✓
                </div>
                <h3 className="font-display font-black text-2xl uppercase text-[#111111]">
                  APPLICATION RECEIVED
                </h3>
                <p className="text-sm text-black/70 max-w-md mx-auto">
                  Thank you, <span className="font-bold">{appForm.fullName}</span>. Your application for <span className="font-bold">{appliedRole.title}</span> has been logged with our People & Culture department.
                </p>
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl max-w-xs mx-auto">
                  <span className="text-xs font-mono text-slate-500 uppercase block mb-1">
                    Application Reference ID
                  </span>
                  <span className="font-mono font-bold text-indigo-700 text-base">
                    {submittedAppId}
                  </span>
                </div>
                <div className="pt-4">
                  <button
                    onClick={() => {
                      setAppliedRole(null);
                      setSubmittedAppId(null);
                      setAppForm({
                        fullName: '',
                        email: '',
                        phone: '',
                        location: '',
                        experience: '',
                        resumeName: '',
                        coverNote: '',
                      });
                    }}
                    className="px-6 py-2.5 bg-[#121212] text-white font-display text-xs font-bold uppercase rounded-xl"
                  >
                    Done / Return to Careers
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div>
                  <span className="text-xs font-mono text-[#C13B2B] uppercase font-bold tracking-wider block mb-1">
                    APPLYING FOR:
                  </span>
                  <h3 className="font-display font-bold text-xl text-[#111111] uppercase leading-snug">
                    {appliedRole.title}
                  </h3>
                  <p className="text-xs font-mono text-black/50 mt-0.5">
                    {appliedRole.location}
                  </p>
                </div>

                <div className="pt-2 space-y-3">
                  <div>
                    <label className="block text-xs font-mono font-bold uppercase text-black/70 mb-1">
                      Full Legal Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={appForm.fullName}
                      onChange={(e) =>
                        setAppForm({ ...appForm, fullName: e.target.value })
                      }
                      placeholder="e.g. Johnathan Borg"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-black/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#C13B2B]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-mono font-bold uppercase text-black/70 mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={appForm.email}
                        onChange={(e) =>
                          setAppForm({ ...appForm, email: e.target.value })
                        }
                        placeholder="john@example.com"
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-black/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#C13B2B]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono font-bold uppercase text-black/70 mb-1">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={appForm.phone}
                        onChange={(e) =>
                          setAppForm({ ...appForm, phone: e.target.value })
                        }
                        placeholder="+356 9900 1234"
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-black/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#C13B2B]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-mono font-bold uppercase text-black/70 mb-1">
                        Current Residence / Country
                      </label>
                      <input
                        type="text"
                        value={appForm.location}
                        onChange={(e) =>
                          setAppForm({ ...appForm, location: e.target.value })
                        }
                        placeholder="e.g. Malta, Italy, UK"
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-black/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#C13B2B]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono font-bold uppercase text-black/70 mb-1">
                        Years of Industry Experience
                      </label>
                      <input
                        type="text"
                        value={appForm.experience}
                        onChange={(e) =>
                          setAppForm({ ...appForm, experience: e.target.value })
                        }
                        placeholder="e.g. 5 Years"
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-black/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#C13B2B]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-bold uppercase text-black/70 mb-1">
                      Upload CV / Resume (PDF / DOCX)
                    </label>
                    <div className="relative border-2 border-dashed border-black/15 rounded-xl p-4 text-center hover:bg-slate-50 transition cursor-pointer">
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileUpload}
                        className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                      />
                      <FileCheck className="w-6 h-6 text-black/40 mx-auto mb-1" />
                      <span className="text-xs font-mono text-black/70 block">
                        {appForm.resumeName ? (
                          <span className="text-emerald-700 font-bold">
                            Selected: {appForm.resumeName}
                          </span>
                        ) : (
                          'Click to select or drag & drop your resume file'
                        )}
                      </span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-bold uppercase text-black/70 mb-1">
                      Brief Introduction / Note
                    </label>
                    <textarea
                      rows={3}
                      value={appForm.coverNote}
                      onChange={(e) =>
                        setAppForm({ ...appForm, coverNote: e.target.value })
                      }
                      placeholder="Tell us briefly about your culinary or manufacturing background..."
                      className="w-full px-3.5 py-2 bg-slate-50 border border-black/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#C13B2B]"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-black/8 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setAppliedRole(null)}
                    className="px-4 py-2 rounded-xl text-xs font-display font-bold uppercase border border-black/10 hover:bg-black/5"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-6 py-2.5 bg-[#C13B2B] hover:bg-[#A02B1D] text-white font-display text-xs font-bold uppercase tracking-wider rounded-xl shadow transition flex items-center gap-2"
                  >
                    {isSubmitting ? (
                      <span>Transmitting...</span>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>Submit Application</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CareersPage;
