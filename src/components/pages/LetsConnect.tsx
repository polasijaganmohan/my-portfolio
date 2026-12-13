import {
  FaEnvelope,
  FaPhone,
  FaLinkedin,
  FaGithub,
  FaPaperPlane,
  FaLocationDot,
} from 'react-icons/fa6';

const LetsConnect = () => {
  return (
    <section
      id="contact"
      className="relative w-full overflow-hidden from-indigo-50 via-white to-blue-50 pt-6 pb-16  sm:px-8 lg:px-16"
    >
              {/* <main className="relative z-10 mx-auto w-full max-w-[1200px] px-5 py-12 sm:px-8 lg:px-10"> */}

      {/* Background decoration */}
      {/* <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-indigo-300/20 blur-3xl" />
      <div className="absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-blue-300/20 blur-3xl" /> */}

      {/* <div className="relative mx-auto max-w-7xl"> */}

        {/* Heading */}
        <div className="mx-auto mb-14 flex max-w-3xl flex-col items-center justify-center text-center">
  <span className="inline-block rounded-full bg-indigo-100 px-5 py-2 text-xs font-bold uppercase tracking-widest text-indigo-700">
    Get In Touch
  </span>

  <h2 className="mt-6 text-3xl font-extrabold text-slate-900 sm:text-5xl">
    Let&apos;s <span className="text-indigo-600">Connect</span>
  </h2>

  <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
    Have an exciting project, an opportunity, or just want to say hello?
    I&apos;d love to hear from you. Let&apos;s build something amazing together!
  </p>
</div>

        {/* Main Content */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">

          {/* Contact Information */}
          <div className="rounded-3xl bg-gradient-to-br from-indigo-700 to-blue-800 p-8 text-white shadow-xl sm:p-10">

            <h3 className="text-2xl font-bold sm:text-3xl">
              Let's Talk!
            </h3>

            <p className="mt-4 leading-7 text-indigo-100">
              I'm always open to discussing new projects, creative ideas,
              or opportunities to be part of your vision.
            </p>

            {/* Contact Details */}
            <div className="mt-10 space-y-7">

              <a
                href="mailto:jaganmohanpolasi79@gmail.c"
                className="group flex items-center gap-4"
              > 
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15 transition group-hover:bg-white/25">
                  <FaEnvelope size={20} />
                </div>

                <div>
                  <p className="text-sm text-indigo-200">Email Me</p>
                  <p className="break-all font-semibold">
                    jaganmohanpolasi79@gmail.com
                  </p>
                </div>
              </a>

              <a
                href="tel:+916302243623"
                className="group flex items-center gap-4"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15 transition group-hover:bg-white/25">
                  <FaPhone size={20} />
                </div>

                <div>
                  <p className="text-sm text-indigo-200">Call Me</p>
                  <p className="font-semibold">+91 63022 43623</p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15">
                  <FaLocationDot size={20} />
                </div>

                <div>
                  <p className="text-sm text-indigo-200">Location</p>
                  <p className="font-semibold">Hyderabad, India</p>
                </div>
              </div>

            </div>

            {/* Social Links */}
            <div className="mt-12 border-t border-white/20 pt-7">
              <p className="mb-5 font-semibold">Follow Me</p>

              <div className="flex gap-4">
                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 transition hover:-translate-y-1 hover:bg-white hover:text-indigo-700"
                >
                  <FaLinkedin size={22} />
                </a>

                <a
                  href="https://github.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 transition hover:-translate-y-1 hover:bg-white hover:text-indigo-700"
                >
                  <FaGithub size={22} />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-3xl border border-slate-100 bg-white p-8 shadow-xl sm:p-10">

            <h3 className="text-2xl font-bold text-slate-900">
              Send Me a Message
            </h3>

            <p className="mt-2 text-slate-500">
              Fill out the form below and I'll get back to you.
            </p>

            <form
              action="https://formsubmit.co/your-email@example.com"
              method="POST"
              className="mt-8 space-y-5"
            >
              <input
                type="hidden"
                name="_subject"
                value="New Portfolio Contact Message"
              />

              <input
                type="hidden"
                name="_captcha"
                value="true"
              />

              <div>
                <label className="mb-2 block text-left text-sm font-semibold text-slate-700">
                  Your Name:-
                </label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-left text-sm font-semibold text-slate-700">
                  Email Address:-
                </label>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-left text-sm font-semibold text-slate-700">
                  Subject:-
                </label>

                <input
                  type="text"
                  name="subject"
                  placeholder="What is this regarding?"
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-left text-sm font-semibold text-slate-700">
                  Message:-
                </label>

                <textarea
                  name="message"
                  rows={4}
                  placeholder="Write your message..."
                  required
                  className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-6 py-4 font-bold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-1 hover:shadow-xl"
              >
                Send Message
                <FaPaperPlane />
              </button>

            </form>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-14 border-t border-indigo-100 pt-7 text-center">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Jagan Mohan Polasi. All rights reserved.
          </p>
          <p className="mt-2 text-sm font-medium text-indigo-600">
            Designed & Developed with ❤️
          </p>
        </div>

      {/* </div> */}
    </section>
  );
};

export default LetsConnect;