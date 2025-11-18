import type { FormData } from "../page";
import { Mail, Phone, Globe } from "lucide-react";

interface ResumeTemplateProps {
  data: FormData;
}

export function ResumeTemplate({ data }: ResumeTemplateProps) {
  return (
    <div className="p-8 bg-white font-sans text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold" style={{ color: data.accentColor }}>{data.resumeName}</h1>
        <div className="flex justify-center items-center gap-6 mt-2 text-muted-foreground">
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4" />
            <span>{data.resumeEmail}</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4" />
            <span>{data.resumePhone}</span>
          </div>
        </div>
      </header>

      <section className="mb-6">
        <h2 className="text-xl font-bold border-b-2 pb-2 mb-3" style={{ borderColor: data.accentColor, color: data.accentColor }}>Professional Experience</h2>
        {data.experiences.map((exp, index) => (
          <div key={index} className="mb-4">
            <h3 className="text-lg font-semibold">{exp.title}</h3>
            <div className="flex justify-between text-muted-foreground">
              <p className="font-medium">{exp.company}</p>
              <p>{exp.date}</p>
            </div>
            <p className="mt-1 text-sm whitespace-pre-line">{exp.description}</p>
          </div>
        ))}
      </section>
      
      <section className="mb-6">
        <h2 className="text-xl font-bold border-b-2 pb-2 mb-3" style={{ borderColor: data.accentColor, color: data.accentColor }}>Education</h2>
        {data.educations.map((edu, index) => (
          <div key={index} className="mb-3">
             <h3 className="text-lg font-semibold">{edu.degree}</h3>
            <div className="flex justify-between text-muted-foreground">
              <p className="font-medium">{edu.school}</p>
              <p>{edu.date}</p>
            </div>
          </div>
        ))}
      </section>

      <section>
        <h2 className="text-xl font-bold border-b-2 pb-2 mb-3" style={{ borderColor: data.accentColor, color: data.accentColor }}>Skills</h2>
        <p>{data.skills}</p>
      </section>

    </div>
  );
}
