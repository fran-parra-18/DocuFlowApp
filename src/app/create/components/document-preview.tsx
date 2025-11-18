import type { FormData } from "../page";
import { InvoiceTemplate } from "./invoice-template";
import { LetterTemplate } from "./letter-template";
import { ResumeTemplate } from "./resume-template";
import { FileQuestion } from "lucide-react";

interface DocumentPreviewProps {
  data: FormData;
}

export function DocumentPreview({ data }: DocumentPreviewProps) {
  const renderPreview = () => {
    switch (data.template) {
      case "invoice":
        return <InvoiceTemplate data={data} />;
      case "letter":
        return <LetterTemplate data={data} />;
      case "resume":
        return <ResumeTemplate data={data} />;
      default:
        return (
          <div className="h-full flex flex-col items-center justify-center text-muted-foreground bg-gray-50">
            <FileQuestion className="w-16 h-16 mb-4" />
            <p className="font-semibold">Select a template to begin</p>
            <p className="text-sm">Your document preview will appear here.</p>
          </div>
        );
    }
  };

  return (
    <div className="w-full h-full bg-white shadow-md" id="document-preview-content">
      {renderPreview()}
    </div>
  );
}
