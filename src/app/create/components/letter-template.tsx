import type { FormData } from "../page";

interface LetterTemplateProps {
  data: FormData;
}

export function LetterTemplate({ data }: LetterTemplateProps) {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="p-12 font-serif text-base bg-white leading-relaxed" style={{ fontFamily: "'Times New Roman', serif" }}>
      <div className="mb-8 text-right">
        <h2 className="text-xl font-bold" style={{ color: data.accentColor }}>{data.fromName || "Your Name"}</h2>
        <p className="text-muted-foreground">{data.fromAddress || "123 Main St, Anytown, USA 12345"}</p>
      </div>

      <p className="mb-8">{currentDate}</p>

      <div className="mb-8">
        <p>{data.toName || "Recipient Name"}</p>
        <p>{data.toAddress || "456 Oak Ave, Clientville, USA 67890"}</p>
      </div>
      
      <div className="whitespace-pre-line">
        {data.letterContent}
      </div>

      <div className="mt-12">
        <p>Sincerely,</p>
        <div className="mt-12 h-12 border-b w-64" style={{ borderColor: data.accentColor }}></div>
        <p className="font-semibold" style={{ color: data.accentColor }}>{data.fromName || "Your Name"}</p>
      </div>
    </div>
  );
}
