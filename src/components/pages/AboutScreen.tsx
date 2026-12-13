import './AboutScreen.css';
import developerImage from '../../assets/jaganMohan.png';
export const Aboutscreen = () => {
  return (
    <section id="aboutScreen">
      {/* Decorative Background */}
         {/* <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-[#f5f6ff] via-[#f0f1ff] to-[#e8edff] text-[#171936]">

      
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-20 top-20 h-96 w-96 rounded-full bg-purple-200/30 blur-3xl" />
        <div className="absolute -left-20 bottom-10 h-96 w-96 rounded-full bg-blue-200/30 blur-3xl" />

        <div className="absolute right-16 top-36 h-32 w-32 opacity-40 [background-image:radial-gradient(#9ca3c7_1px,transparent_1px)] [background-size:14px_14px]" />

        <div className="absolute bottom-20 left-10 h-32 w-32 opacity-40 [background-image:radial-gradient(#9ca3c7_1px,transparent_1px)] [background-size:14px_14px]" />
      </div> */}
      
       {/* Main Content */}
      <main className="relative z-10 mx-auto w-full max-w-[1200px] px-5 py-12 sm:px-8 lg:px-10">

        {/* Heading */}
        <div className="mb-12 text-center">

          <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-indigo-100 px-5 py-2 text-xs font-bold tracking-wider text-indigo-700">
            ✨ ABOUT ME
          </span>

          <h1 className="mb-4 text-3xl font-extrabold leading-tight tracking-tight text-[#171936] sm:text-4xl lg:text-[40px]">
            Senior React Native & Full-Stack Developer
          </h1>

          <p className="text-sm text-slate-600 sm:text-base">
            6+ Years of Production Experience Across Healthcare,
            Logistics & EdTech
          </p>

        </div>
          {/* About Content */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[280px_1fr]">

          {/* Profile Card */}
          <div className="flex flex-col items-center rounded-2xl border border-white/80 bg-white/90 p-6 shadow-lg shadow-indigo-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

            {/* Profile Image */}
           <div className="mb-5 h-48 w-48 overflow-hidden rounded-2xl bg-indigo-100 shadow-md">
  <img
    src={developerImage}
    alt="Jagan Mohan Polasi"
    className="h-full w-full object-cover object-top"
  />
</div>

            <h2 className="text-center text-lg font-extrabold text-slate-900">
              Jagan Mohan Polasi
            </h2>

            <span className="mt-2 rounded-full bg-slate-100 px-4 py-1 text-xs font-medium text-slate-600">
              Senior Engineer
            </span>
  {/* Profile Details */}
            <div className="mt-6 w-full space-y-4">

              <p className="flex items-start gap-2 text-xs leading-relaxed text-slate-600">
                <span>📍</span>
                Vijayawada, Andhra Pradesh, India
              </p>

              <p className="flex items-start gap-2 break-all text-xs leading-relaxed text-slate-600">
                <span>✉️</span>
                polasi.jaganmohan143@gmail.com
              </p>

              <p className="flex items-start gap-2 text-xs leading-relaxed text-slate-600">
                <span>🟢</span>
                Immediate Joiner / Open to Opportunities
              </p>

            </div>

            {/* Connect Button */}
            <button className="mt-7 w-full rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3 text-sm font-bold text-white shadow-md shadow-indigo-500/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              Let's Connect →
            </button>

          </div>

          {/* About Information */}
          <div className="flex flex-col justify-center">

            {/* Description */}
            <p className="text-[15px] font-medium leading-9 text-[#172554]">
  I am a Senior React Native & Web Developer with 6+ years
  of experience building cross-platform iOS, Android, and
  web applications. From offline-first logistics apps for
  Pilot Travel Centers (Fuelwise) to Apollo's URLife wellness
  platform and Sri Chaitanya's EdTech app, I specialize in
  dynamic UIs, SSO authentication, real-time notifications,
  and AWS cloud integrations.
</p>

            {/* Information Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

              {/* Experience */}
              <div className="group flex gap-4 rounded-xl border border-slate-200/80 bg-white/90 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg">

                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-xl text-indigo-600">
                  ♙
                </span>

                <div>
                  <h3 className="mb-2 text-sm font-extrabold text-slate-900">
                    6+ Years Experience
                  </h3>

                  <p className="text-xs leading-relaxed text-slate-500">
                    React Native, React.js, Redux & AWS cloud engineering.
                  </p>
                </div>

              </div>

    
              {/* Education */}
              <div className="group flex gap-4 rounded-xl border border-slate-200/80 bg-white/90 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg">

                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-xl text-indigo-600">
                  🎓
                </span>

                <div>
                  <h3 className="mb-2 text-sm font-extrabold text-slate-900">
                    Education: MCA
                  </h3>

                  <p className="text-xs leading-relaxed text-slate-500">
                    Master of Computer Applications,
                    Krishna University (2019).
                  </p>
                </div>

              </div>

              {/* Open Source */}
              <div className="group flex gap-4 rounded-xl border border-slate-200/80 bg-white/90 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg">

                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-xl text-indigo-600">
                  📦
                </span>

                <div>
                  <h3 className="mb-2 text-sm font-extrabold text-slate-900">
                    Open-Source Author
                  </h3>

                  <p className="text-xs leading-relaxed text-slate-500">
                    Published NPM package dynamic-floating-number-calculator v2.0.2.
                  </p>
                </div>

              </div>

              {/* Domains */}
              <div className="group flex gap-4 rounded-xl border border-slate-200/80 bg-white/90 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg">

                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-xl text-indigo-600">
                  🌐
                </span>

                <div>
                  <h3 className="mb-2 text-sm font-extrabold text-slate-900">
                    Enterprise Domains
                  </h3>

                  <p className="text-xs leading-relaxed text-slate-500">
                    Logistics, Healthcare, EdTech & Herbal E-Commerce.
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>

      </main>
{/* </div> */}

       
    </section>
  );
};