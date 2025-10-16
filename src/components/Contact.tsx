import { useRef, useState } from "react";
import { Github, Linkedin, Mail } from 'lucide-react';
import emailjs from "emailjs-com";

export default function Contact() {
  const form = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.current) return;

    setLoading(true);

    emailjs
      .sendForm(
        "service_wf0m9bb",
        "template_ylj593l",
        form.current,
        "g4Pk-G8DE0AY0rc5H"
      )
      .then(
        () => {
          alert("✅ Message sent successfully!");
          form.current?.reset();
          setLoading(false);
        },
        (error) => {
          console.error(error);
          alert("❌ Failed to send message. Please try again later.");
          setLoading(false);
        }
      );
  };

  return (
    <div className="mx-auto max-w-7xl px-4">
      <h2 className="text-2xl font-semibold mb-6">Contact</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {/* Contact Form */}
        <form ref={form} onSubmit={onSubmit} className="glass rounded-2xl p-6 space-y-4">
          <div>
            <label className="block text-sm mb-1">Name</label>
            <input
              type="text"
              name="name"
              className="w-full glass rounded-lg px-3 py-2 outline-none"
              placeholder="Your Name"
              required
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Email</label>
            <input
              type="email"
              name="email"
              className="w-full glass rounded-lg px-3 py-2 outline-none"
              placeholder="you@email.com"
              required
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Message</label>
            <textarea
              name="message"
              className="w-full glass rounded-lg px-3 py-2 outline-none min-h-32"
              placeholder="How can I help?"
              required
            />
          </div>

          {/* Send Button with Neon Spinner */}
          <button
            type="submit"
            className="btn-primary w-full flex items-center justify-center gap-2 transition-all duration-300"
            disabled={loading}
          >
            {loading && (
              <svg
                className="animate-spin h-5 w-5 text-neon-purple animate-pulse"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                ></path>
              </svg>
            )}
            <span className={`transition-opacity duration-300 ${loading ? "opacity-70" : "opacity-100"}`}>
              {loading ? "Sending..." : "Send Message"}
            </span>
          </button>
        </form>

        {/* Contact Info */}
        <div className="glass rounded-2xl p-6 space-y-4">
          <p className="text-white/70">
            Prefer email for opportunities and collaborations. I’m open to frontend roles and data-driven products.
          </p>
          <div className="flex gap-3">
            <a href="https://github.com/Udit2820" className="btn-primary"><Github size={18} /> GitHub</a>
            <a href="https://www.linkedin.com/in/udit2820/" className="btn-primary"><Linkedin size={18} /> LinkedIn</a>
            <a href="mailto:udit2962@gmail.com" className="btn-primary"><Mail size={18} /> Email</a>
          </div>
        </div>
      </div>
    </div>
  );
}
