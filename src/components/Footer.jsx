import { Github, Linkedin, Mail, Heart } from 'lucide-react'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-white/10 mt-10">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-20 py-10 flex flex-col md:flex-row gap-6 items-center justify-between">
        <div className="text-center md:text-left">
          <p className="font-semibold text-white">Rafly Ramadhan</p>
          <p className="text-sm text-gray-500 mt-1 flex items-center gap-1 justify-center md:justify-start">
            Built with React, JavaScript, and Tailwind CSS
            {/* <Heart className="w-3.5 h-3.5 text-accent fill-accent" /> */}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="mailto:raflyraflyramadhan7477@gmail.com"
            className="p-2 rounded-lg border border-white/10 text-gray-400 hover:text-accent hover:border-accent/40 transition"
            aria-label="Email"
          >
            <Mail className="w-4 h-4" />
          </a>
          <a
            href="https://github.com/RAFLY404"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg border border-white/10 text-gray-400 hover:text-accent hover:border-accent/40 transition"
            aria-label="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/rafly-ramadhan-32a85628a/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg border border-white/10 text-gray-400 hover:text-accent hover:border-accent/40 transition"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
        </div>

        <p className="text-xs text-gray-500">
          © {year} Rafly Ramadhan. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
