import { useEffect, useRef, useState } from 'react';
import { GraduationCap, Menu, X, Star, MapPin, Clock, Instagram, Mail, Send, CheckCircle2, Loader2, ChevronDown, Users, ClipboardCheck, FileText, IndianRupee, Trophy, BookOpen, Calculator, FlaskConical, Target, Languages, Presentation, Moon, Sun } from 'lucide-react';
import { SITE, STATS, COURSES, FEATURES, TESTIMONIALS, FAQS, type Course, type Feature } from '@/data/site';
import { supabase } from '@/lib/supabase';

const NAV_LINKS = [
  { label: 'Courses', href: '#courses' },
  { label: 'Why us', href: '#why-us' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

const FEATURE_ICONS: Record<Feature['icon'], typeof Users> = {
  users: Users,
  test: ClipboardCheck,
  report: FileText,
  clock: Clock,
  rupee: IndianRupee,
  trophy: Trophy,
};

const COURSE_ICONS: Record<Course['icon'], typeof Users> = {
  book: BookOpen,
  calc: Calculator,
  flask: FlaskConical,
  target: Target,
  lang: Languages,
  board: Presentation,
};

function Stars({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`${className} fill-amber-400 text-amber-400`} />
      ))}
    </div>
  );
}

function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${className}`}
    >
      {children}
    </div>
  );
}

function Header({ isDark, onToggleTheme }: { isDark: boolean; onToggleTheme: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur shadow-md shadow-blue-900/5' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-700 text-white shadow-lg shadow-blue-700/30">
              <GraduationCap className="h-6 w-6" />
            </span>
            <span className={`font-bold leading-tight transition-colors ${scrolled ? 'text-gray-900' : 'text-white'}`}>
              <span className="block text-sm sm:text-base">Gyan Sagar Coaching</span>
              <span className={`block text-[11px] font-medium ${scrolled ? 'text-blue-700' : 'text-blue-100'}`}>
                Muzaffarpur, Bihar
              </span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  scrolled ? 'text-gray-700 hover:text-blue-700 hover:bg-blue-50' : 'text-white/90 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="ml-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500 hover:-translate-y-0.5"
            >
              Book a demo
            </a>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
              aria-pressed={isDark}
              title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
              className={`ml-1 rounded-lg p-2 transition-colors ${
                scrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white hover:bg-white/10'
              }`}
            >
              {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
          </nav>

          <div className="md:hidden flex items-center gap-1">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
              aria-pressed={isDark}
              title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
              className={`p-2 rounded-lg transition-colors ${scrolled ? 'text-gray-900 hover:bg-gray-100' : 'text-white hover:bg-white/10'}`}
            >
              {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={open}
              className={`p-2 rounded-lg transition-colors ${scrolled ? 'text-gray-900 hover:bg-gray-100' : 'text-white hover:bg-white/10'}`}
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
          <nav className="px-4 py-3 flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="px-3 py-3 rounded-lg text-sm font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-700"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-lg bg-blue-600 px-4 py-3 text-center text-sm font-semibold text-white"
            >
              Book a demo
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden bg-blue-950">
      <img
        src="https://images.pexels.com/photos/5212342/pexels-photo-5212342.jpeg?auto=compress&cs=tinysrgb&w=1920"
        alt="Students in a classroom raising hands"
        className="hero-background-image absolute inset-0 h-full w-full object-cover opacity-25"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950/95 via-blue-900/85 to-blue-950/95" />
      <div className="hero-glow hero-glow--blue absolute -top-24 -right-24 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />
      <div className="hero-glow hero-glow--amber absolute bottom-0 -left-24 h-96 w-96 rounded-full bg-amber-400/10 blur-3xl" />
      <div aria-hidden="true" className="hero-motion-art pointer-events-none absolute right-8 top-1/2 hidden xl:block">
        <div className="hero-motion-ring" />
        <div className="hero-motion-book">
          <BookOpen className="h-10 w-10" />
        </div>
        <span className="hero-motion-dot hero-motion-dot--one" />
        <span className="hero-motion-dot hero-motion-dot--two" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 w-full">
        <div className="max-w-3xl">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-1.5 backdrop-blur">
              <Stars className="h-3.5 w-3.5" />
              <span className="text-sm font-medium text-amber-50">5.0 rated on Google · Malighat, Muzaffarpur</span>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.15] tracking-tight">
              Where Muzaffarpur's students
              <span className="hero-title-highlight block bg-gradient-to-r from-amber-300 to-amber-400 bg-clip-text text-transparent">
                build their tomorrow.
              </span>
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-6 text-lg sm:text-xl text-blue-50/90 leading-relaxed max-w-2xl">
              Gyan Sagar Coaching offers focused batches for Class 6–12, board-exam excellence, and
              competitive foundation — with small classes, weekly tests, and teachers who know every
              student by name.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-7 py-3.5 text-base font-bold text-blue-950 shadow-xl shadow-amber-400/25 transition hover:bg-amber-300 hover:-translate-y-0.5"
              >
                Book a free demo class
              </a>
              <a
                href="#courses"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-7 py-3.5 text-base font-semibold text-white backdrop-blur transition hover:bg-white/15"
              >
                Explore courses
              </a>
            </div>
          </Reveal>

          <Reveal delay={400}>
            <dl className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-3xl font-extrabold text-amber-300">
                    {stat.value}
                    <span className="text-xl">{stat.suffix}</span>
                  </dt>
                  <dd className="mt-1 text-sm text-blue-100/80">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce">
        <a href="#courses" aria-label="Scroll down" className="text-blue-200/70 hover:text-blue-100">
          <ChevronDown className="h-7 w-7" />
        </a>
      </div>
    </section>
  );
}

function Courses() {
  return (
    <section id="courses" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-700">Our programs</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            A batch for every stage of school
          </h2>
          <p className="mt-4 text-lg text-gray-600 leading-relaxed">
            From Class 6 foundations to board-exam year and competitive preparation — every batch is
            built around regular testing, personal attention, and clear concepts.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {COURSES.map((course, i) => {
            const Icon = COURSE_ICONS[course.icon];
            return (
              <Reveal key={course.name} delay={(i % 3) * 100}>
                <div
                  className={`group relative h-full rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${
                    course.featured
                      ? 'border-blue-600 bg-blue-900 text-white shadow-lg shadow-blue-900/20'
                      : 'border-gray-200 bg-white shadow-sm hover:shadow-blue-900/10'
                  }`}
                >
                  {course.featured && (
                    <span className="absolute -top-3 right-6 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-blue-950 shadow">
                      Most popular
                    </span>
                  )}
                  <span
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-xl transition-transform group-hover:scale-110 ${
                      course.featured ? 'bg-blue-700 text-amber-300' : 'bg-blue-50 text-blue-700'
                    }`}
                  >
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className={`mt-5 text-lg font-bold ${course.featured ? 'text-white' : 'text-gray-900'}`}>
                    {course.name}
                  </h3>
                  <p className={`mt-1 text-sm font-medium ${course.featured ? 'text-amber-300' : 'text-blue-700'}`}>
                    {course.grades}
                  </p>
                  <p className={`mt-3 text-sm leading-relaxed ${course.featured ? 'text-blue-100/90' : 'text-gray-600'}`}>
                    {course.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {course.subjects.map((s) => (
                      <span
                        key={s}
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          course.featured ? 'bg-white/10 text-blue-50' : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section id="why-us" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3231358/pexels-photo-3231358.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Students attentively listening in class"
                className="rounded-2xl shadow-2xl shadow-blue-900/20 w-full object-cover aspect-[4/3]"
              />
              <div className="absolute -bottom-6 -right-4 sm:right-8 rounded-2xl bg-blue-700 px-6 py-5 shadow-xl shadow-blue-900/30">
                <div className="flex items-center gap-3">
                  <Trophy className="h-9 w-9 text-amber-300" />
                  <div>
                    <p className="text-2xl font-extrabold text-white leading-none">5.0 ★</p>
                    <p className="mt-1 text-xs font-medium text-blue-100">Perfect Google rating</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="text-sm font-bold uppercase tracking-widest text-blue-700">Why Gyan Sagar</p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
                Teaching that puts every student first
              </h2>
            </Reveal>
            <div className="mt-10 space-y-7">
              {FEATURES.map((feature, i) => {
                const Icon = FEATURE_ICONS[feature.icon];
                return (
                  <Reveal key={feature.title} delay={i * 80}>
                    <div className="flex gap-4">
                      <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                        <Icon className="h-5.5 w-5.5" />
                      </span>
                      <div>
                        <h3 className="font-bold text-gray-900">{feature.title}</h3>
                        <p className="mt-1 text-gray-600 leading-relaxed">{feature.description}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-blue-950 relative overflow-hidden">
      <div className="absolute -top-32 right-0 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-widest text-amber-300">What families say</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            A perfect 5.0, earned one student at a time
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 100}>
              <figure className="flex h-full flex-col rounded-2xl bg-white/5 border border-white/10 p-6 backdrop-blur transition hover:bg-white/10 hover:-translate-y-1 duration-300">
                <Stars />
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-blue-50/90">
                  “{t.text}”
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-400/90 text-sm font-bold text-blue-950">
                    {t.name.charAt(0)}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">{t.name}</p>
                    <p className="text-xs text-blue-200/70">{t.meta}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 text-center">
          <a
            href={SITE.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-amber-300 hover:text-amber-200 transition"
          >
            Read all reviews on Google →
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-700">FAQ</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Questions parents ask us
          </h2>
        </Reveal>

        <div className="mt-12 space-y-4">
          {FAQS.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <Reveal key={faq.q} delay={i * 60}>
                <div className={`rounded-2xl border bg-white transition-shadow ${isOpen ? 'border-blue-300 shadow-lg shadow-blue-900/5' : 'border-gray-200'}`}>
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-semibold text-gray-900">{faq.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-blue-700 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-5 text-gray-600 leading-relaxed">{faq.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

type FormState = 'idle' | 'submitting' | 'success' | 'notification_error' | 'error';

function EnquiryForm() {
  const [form, setForm] = useState({ name: '', phone: '', course: '', message: '' });
  const [state, setState] = useState<FormState>('idle');

  const update = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) {
      setState('error');
      return;
    }
    setState('submitting');
    const { data, error } = await supabase.functions.invoke<{
      saved: boolean;
      notificationSent: boolean;
    }>('send-enquiry', {
      body: {
        name: form.name.trim(),
        phone: form.phone.trim(),
        course: form.course || null,
        message: form.message.trim() || null,
      },
    });
    if (error || !data?.saved) {
      setState('error');
      return;
    }
    setState(data.notificationSent ? 'success' : 'notification_error');
    setForm({ name: '', phone: '', course: '', message: '' });
  };

  const inputClass =
    'w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder-gray-400 transition focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20';

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-2">
          <Reveal>
            <p className="text-sm font-bold uppercase tracking-widest text-blue-700">Visit us</p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
              Book a free demo class
            </h2>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">
              Fill in the form and we will call you back to schedule a demo and answer your questions
              about batches and fees. Or drop by the centre any morning.
            </p>

            <div className="mt-10 space-y-5">
              <a href={SITE.mapsUrl} target="_blank" rel="noreferrer" className="flex gap-4 group">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition group-hover:bg-blue-100">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold text-gray-900">Address</p>
                  <p className="mt-0.5 text-gray-600 leading-relaxed group-hover:text-blue-700 transition">{SITE.address}</p>
                </div>
              </a>

              <div className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold text-gray-900">Hours</p>
                  {SITE.hours.map((h) => (
                    <p key={h.day} className="mt-0.5 text-gray-600">
                      {h.day}: {h.time}
                    </p>
                  ))}
                </div>
              </div>

              <a
                href={`mailto:${SITE.email}`}
                className="flex gap-4 group"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition group-hover:bg-blue-100">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold text-gray-900">Email</p>
                  <p className="mt-0.5 text-gray-600 group-hover:text-blue-700 transition">{SITE.email}</p>
                </div>
              </a>

              <a
                href={SITE.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex gap-4 group"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition group-hover:bg-blue-100">
                  <Instagram className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold text-gray-900">Instagram</p>
                  <p className="mt-0.5 text-gray-600 group-hover:text-blue-700 transition">{SITE.instagramHandle}</p>
                </div>
              </a>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-3xl border border-gray-200 bg-gray-50 p-7 sm:p-9 shadow-xl shadow-blue-900/5">
              {state === 'success' || state === 'notification_error' ? (
                <div className="flex h-full min-h-[420px] flex-col items-center justify-center text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
                    {state === 'success' ? (
                      <CheckCircle2 className="h-9 w-9 text-blue-700" />
                    ) : (
                      <Mail className="h-8 w-8 text-amber-600" />
                    )}
                  </span>
                  <h3 className="mt-6 text-2xl font-bold text-gray-900">
                    {state === 'success' ? 'Enquiry received!' : 'Enquiry saved'}
                  </h3>
                  <p className="mt-3 max-w-sm text-gray-600 leading-relaxed">
                    {state === 'success'
                      ? 'Thank you for reaching out. Our team will call you shortly to schedule your demo class.'
                      : 'Your enquiry was saved, but we could not send the email alert. Please contact us directly so we can follow up.'}
                  </p>
                  <button
                    onClick={() => setState('idle')}
                    className="mt-8 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
                  >
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-gray-900">
                      Student / parent name
                    </label>
                    <input
                      id="name"
                      required
                      value={form.name}
                      onChange={update('name')}
                      placeholder="e.g. Rahul Kumar"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-gray-900">
                      Phone number
                    </label>
                    <input
                      id="phone"
                      required
                      type="tel"
                      pattern="[0-9+ \-]{8,15}"
                      value={form.phone}
                      onChange={update('phone')}
                      placeholder="e.g. 98765 43210"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="course" className="mb-1.5 block text-sm font-semibold text-gray-900">
                      Course of interest
                    </label>
                    <select id="course" value={form.course} onChange={update('course')} className={inputClass}>
                      <option value="">Select a course…</option>
                      {COURSES.map((c) => (
                        <option key={c.name} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-gray-900">
                      Message <span className="font-normal text-gray-500">(optional)</span>
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={form.message}
                      onChange={update('message')}
                      placeholder="Ask about fees, timings, or anything else…"
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  {state === 'error' && (
                    <p className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                      Something went wrong while sending your enquiry. Please try again, or visit us directly.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={state === 'submitting'}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-500 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {state === 'submitting' ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" /> Sending…
                      </>
                    ) : (
                      <>
                        <Send className="h-5 w-5" /> Send enquiry
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-blue-950 text-blue-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-700 text-white">
                <GraduationCap className="h-6 w-6" />
              </span>
              <p className="font-bold text-white leading-tight">
                Gyan Sagar
                <span className="block text-sm font-medium text-blue-300">Coaching</span>
              </p>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-blue-200/80">
              The best coaching in the city — trusted by students and families across Muzaffarpur.
            </p>
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-amber-300">Explore</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-blue-200/80 hover:text-white transition">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-amber-300">Visit</p>
            <p className="mt-4 text-sm leading-relaxed text-blue-200/80">{SITE.address}</p>
            <p className="mt-3 text-sm text-blue-200/80">Opens 7:00 AM, Mon–Sat</p>
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-amber-300">Connect</p>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/15"
            >
              <Mail className="h-4 w-4" /> {SITE.email}
            </a>
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noreferrer"
              className="mt-2.5 inline-flex items-center gap-2 rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/15"
            >
              <Instagram className="h-4 w-4" /> {SITE.instagramHandle}
            </a>
            <div className="mt-4 flex items-center gap-2">
              <Stars className="h-3.5 w-3.5" />
              <span className="text-xs text-blue-200/80">5.0 on Google</span>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-blue-200/60">
          <p>© {new Date().getFullYear()} Gyan Sagar Coaching, Muzaffarpur. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" /> Kalibari Rd, Malighat, Muzaffarpur, Bihar
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    const savedTheme = localStorage.getItem('gyansagar-theme');
    return savedTheme ? savedTheme === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('gyansagar-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  return (
    <div className="font-sans antialiased bg-white">
      <Header isDark={isDark} onToggleTheme={() => setIsDark((current) => !current)} />
      <main>
        <Hero />
        <Courses />
        <WhyUs />
        <Reviews />
        <Faq />
        <EnquiryForm />
      </main>
      <Footer />
    </div>
  );
}

