import { EXPERIENCES, PROJECTS, SKILLS, CERTIFICATIONS } from '../data/portfolioData';
import { Mail, Code2, Briefcase, MapPin, Gamepad2, ExternalLink } from 'lucide-react';

interface FastModeViewProps {
  onExitFastMode: () => void;
}

export function FastModeView({ onExitFastMode }: FastModeViewProps) {
  return (
    <div className="min-h-screen bg-[#FFF7D6] text-[#1A1A1A] py-8 px-4 sm:px-8">
      <div className="max-w-4xl mx-auto bg-white border-2 border-[#1A1A1A] p-6 sm:p-10 shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-[#1A1A1A] pb-6 mb-6">
          <div className="flex items-center gap-4">
            <img
              src="/photos/kirsten-leather.webp"
              alt="Kirsten Martin"
              className="w-20 h-20 object-cover rounded-lg border-2 border-[#1A1A1A]"
            />
            <div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight">KIRSTEN MARTIN</h1>
              <p className="text-sm sm:text-base font-bold text-[#3B7BE6]">
                BSc (Hons) Software Engineering · Vice President, Stirling Student Council
              </p>
              <p className="text-xs text-gray-600 flex items-center gap-1 mt-1">
                <MapPin className="w-3.5 h-3.5" /> Sharjah, UAE · +971 56 716 1964
              </p>
            </div>
          </div>

          <button
            onClick={onExitFastMode}
            className="px-4 py-2 bg-[#3B7BE6] text-white font-bold text-sm rounded border-2 border-[#1A1A1A] flex items-center gap-2 hover:bg-[#2c66c9] cursor-pointer"
          >
            <Gamepad2 className="w-4 h-4" />
            Switch to Arcade Mode
          </button>
        </div>

        {/* Contact Links */}
        <div className="flex flex-wrap gap-3 mb-8 text-sm font-semibold">
          <a href="mailto:contact.kiramartin@gmail.com" className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 rounded border border-gray-300 hover:bg-gray-200">
            <Mail className="w-4 h-4" /> contact.kiramartin@gmail.com
          </a>
          <a href="https://linkedin.com/in/kirstensaintmartin" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 rounded border border-gray-300 hover:bg-gray-200">
            <Briefcase className="w-4 h-4" /> LinkedIn
          </a>
          <a href="https://github.com/stencilitis" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 rounded border border-gray-300 hover:bg-gray-200">
            <Code2 className="w-4 h-4" /> GitHub
          </a>
        </div>

        {/* Summary */}
        <section className="mb-8">
          <h2 className="text-lg font-black uppercase tracking-wider border-b border-gray-300 pb-1 mb-3">Summary</h2>
          <p className="text-sm leading-relaxed text-gray-800">
            Technical and driven Software Engineering student at the University of Stirling (Ras Al Khaimah) with a 4.0 GPA in her SQA Advanced Diploma and hands-on experience in full-stack development, data science, and computer vision. Elected student leader (Vice President, Stirling Student Council) who thrives in fast-paced team environments.
          </p>
        </section>

        {/* Experience */}
        <section className="mb-8">
          <h2 className="text-lg font-black uppercase tracking-wider border-b border-gray-300 pb-1 mb-3">Experience</h2>
          <div className="space-y-4">
            {EXPERIENCES.map((exp) => (
              <div key={exp.id}>
                <div className="flex flex-wrap justify-between items-baseline">
                  <h3 className="font-bold text-base">{exp.role} — {exp.company}</h3>
                  <span className="text-xs font-semibold text-gray-600">{exp.period} · {exp.location}</span>
                </div>
                <ul className="list-disc list-inside text-sm text-gray-800 mt-1 space-y-0.5">
                  {exp.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="mb-8">
          <h2 className="text-lg font-black uppercase tracking-wider border-b border-gray-300 pb-1 mb-3">Projects</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {PROJECTS.map((p) => (
              <div key={p.id} className="p-3 border border-gray-300 rounded bg-gray-50">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-sm">{p.title}</h3>
                  {(p.liveUrl || p.githubUrl) && (
                    <a href={p.liveUrl || p.githubUrl} target="_blank" rel="noreferrer" className="text-[#3B7BE6] hover:underline flex items-center gap-1 text-xs">
                      Link <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
                <p className="text-xs text-gray-700 mt-1">{p.highlight}</p>
                <p className="text-[11px] font-semibold text-gray-500 mt-2">{p.tech.join(' · ')}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section className="mb-8">
          <h2 className="text-lg font-black uppercase tracking-wider border-b border-gray-300 pb-1 mb-3">Technical Skills</h2>
          <div className="flex flex-wrap gap-2">
            {SKILLS.map((s) => (
              <span key={s.name} className="px-2.5 py-1 bg-gray-100 border border-gray-300 rounded text-xs font-bold">
                {s.name}
              </span>
            ))}
          </div>
        </section>

        {/* Certifications */}
        <section>
          <h2 className="text-lg font-black uppercase tracking-wider border-b border-gray-300 pb-1 mb-3">Awards & Certifications</h2>
          <div className="grid sm:grid-cols-2 gap-2 text-sm">
            {CERTIFICATIONS.map((c) => (
              <div key={c.id} className="p-2 border border-gray-200 rounded">
                <p className="font-bold text-xs">{c.title}</p>
                <p className="text-[11px] text-gray-600">{c.issuer} · {c.date}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
