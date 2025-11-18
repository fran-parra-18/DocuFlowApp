"use client";

import { useState } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, Download, Palette, FileText, CheckCircle, FileSignature, FileBadge, Trash2, PlusCircle, Loader2 } from "lucide-react";
import { WizardStepper } from "./components/wizard-stepper";
import { DocumentPreview } from "./components/document-preview";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const templates = [
  { id: "invoice", name: "Invoice", icon: <FileSignature className="h-8 w-8 text-accent" /> },
  { id: "letter", name: "Business Letter", icon: <FileText className="h-8 w-8 text-accent" /> },
  { id: "resume", name: "Resume", icon: <FileBadge className="h-8 w-8 text-accent" /> },
];

export type FormData = {
  template: 'invoice' | 'letter' | 'resume' | null;
  accentColor: string;
  fromName: string;
  fromAddress: string;
  toName: string;
  toAddress: string;
  invoiceNumber: string;
  items: { description: string; quantity: number; price: number }[];
  letterContent: string;
  resumeName: string;
  resumeEmail: string;
  resumePhone: string;
  experiences: { title: string; company: string; date: string; description: string }[];
  educations: { school: string; degree: string; date: string; }[];
  skills: string;
};

const initialFormData: FormData = {
  template: null,
  accentColor: '#7EC4CF',
  fromName: '',
  fromAddress: '',
  toName: '',
  toAddress: '',
  invoiceNumber: 'INV-001',
  items: [{ description: 'Web Design Services', quantity: 1, price: 2400 }],
  letterContent: 'Dear Sir or Madam,\n\n...',
  resumeName: 'Your Name',
  resumeEmail: 'your.email@example.com',
  resumePhone: '(123) 456-7890',
  experiences: [
    { title: 'Software Engineer', company: 'Tech Corp', date: '2020 - Present', description: 'Developed and maintained web applications.' }
  ],
  educations: [
    { school: 'University of Example', degree: 'B.S. in Computer Science', date: '2016 - 2020' }
  ],
  skills: 'JavaScript, React, Node.js, TypeScript'
};

export default function CreatePage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownloadPdf = async () => {
    const content = document.querySelector<HTMLElement>('.printable-area');
    if (!content) return;

    setIsDownloading(true);

    try {
        const canvas = await html2canvas(content, { 
          scale: 2, // Higher scale for better quality
          useCORS: true, 
          logging: false 
        });
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        const canvasWidth = canvas.width;
        const canvasHeight = canvas.height;
        const ratio = canvasWidth / canvasHeight;
        const width = pdfWidth;
        const height = width / ratio;

        // Check if content exceeds one page, if so, split it
        if (height > pdfHeight) {
            console.warn("Content is too long for one page. Splitting may be required, which is not yet implemented.");
        }

        pdf.addImage(imgData, 'PNG', 0, 0, width, height > pdfHeight ? pdfHeight : height);
        pdf.save(`${formData.template || 'document'}.pdf`);
    } catch (error) {
        console.error("Error generating PDF:", error);
    } finally {
        setIsDownloading(false);
    }
};

  const updateFormData = (field: keyof FormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleItemChange = (index: number, field: 'description' | 'quantity' | 'price', value: string | number) => {
    const newItems = [...formData.items];
    (newItems[index] as any)[field] = value;
    updateFormData('items', newItems);
  };

  const addItem = () => {
    updateFormData('items', [...formData.items, { description: '', quantity: 1, price: 0 }]);
  };

  const removeItem = (index: number) => {
    const newItems = formData.items.filter((_, i) => i !== index);
    updateFormData('items', newItems);
  };

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Select a Template</CardTitle>
              <CardDescription>Choose a document type to start with.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 lg:grid-cols-3 gap-4">
              {templates.map(t => (
                <Card key={t.id} onClick={() => updateFormData('template', t.id as any)}
                  className={`cursor-pointer hover:shadow-lg transition-shadow ${formData.template === t.id ? 'border-accent ring-2 ring-accent' : ''}`}>
                  <CardContent className="flex flex-col items-center justify-center p-6">
                    <div className="p-3 bg-primary/10 rounded-full mb-3">{t.icon}</div>
                    <p className="font-semibold text-center">{t.name}</p>
                  </CardContent>
                </Card>
              ))}
            </CardContent>
          </Card>
        );
      case 2:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Enter Details</CardTitle>
              <CardDescription>Fill in the content for your document.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
               {formData.template === 'invoice' && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="fromName">From</Label>
                      <Input id="fromName" value={formData.fromName} onChange={(e) => updateFormData('fromName', e.target.value)} placeholder="Your Name/Company"/>
                    </div>
                     <div className="space-y-2">
                      <Label htmlFor="toName">To</Label>
                      <Input id="toName" value={formData.toName} onChange={(e) => updateFormData('toName', e.target.value)} placeholder="Client's Name/Company"/>
                    </div>
                  </div>
                  <div className="space-y-2">
                      <Label htmlFor="invoiceNumber">Invoice Number</Label>
                      <Input id="invoiceNumber" value={formData.invoiceNumber} onChange={(e) => updateFormData('invoiceNumber', e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label>Invoice Items</Label>
                    <div className="space-y-2">
                      {formData.items.map((item, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <Input value={item.description} onChange={(e) => handleItemChange(index, 'description', e.target.value)} placeholder="Description" className="flex-grow"/>
                          <Input value={item.quantity} onChange={(e) => handleItemChange(index, 'quantity', parseInt(e.target.value) || 0)} type="number" placeholder="Qty" className="w-16"/>
                          <Input value={item.price} onChange={(e) => handleItemChange(index, 'price', parseFloat(e.target.value) || 0)} type="number" placeholder="Price" className="w-24"/>
                          <Button variant="ghost" size="icon" onClick={() => removeItem(index)}>
                            <Trash2 className="h-4 w-4 text-destructive"/>
                          </Button>
                        </div>
                      ))}
                    </div>
                    <Button variant="outline" size="sm" onClick={addItem}>
                      <PlusCircle className="mr-2 h-4 w-4"/> Add Item
                    </Button>
                  </div>
                </>
              )}
               {formData.template === 'letter' && (
                  <div className="space-y-2">
                    <Label htmlFor="letterContent">Body</Label>
                    <Textarea id="letterContent" value={formData.letterContent} onChange={(e) => updateFormData('letterContent', e.target.value)} rows={10} />
                  </div>
               )}
               {formData.template === 'resume' && (
                  <div className="space-y-4">
                     <div className="space-y-2">
                        <Label htmlFor="resumeName">Full Name</Label>
                        <Input id="resumeName" value={formData.resumeName} onChange={(e) => updateFormData('resumeName', e.target.value)} placeholder="Your Full Name"/>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="resumeEmail">Email</Label>
                          <Input id="resumeEmail" type="email" value={formData.resumeEmail} onChange={(e) => updateFormData('resumeEmail', e.target.value)} placeholder="your.email@example.com"/>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="resumePhone">Phone</Label>
                          <Input id="resumePhone" value={formData.resumePhone} onChange={(e) => updateFormData('resumePhone', e.target.value)} placeholder="(123) 456-7890"/>
                        </div>
                      </div>
                       <div className="space-y-2">
                          <Label>Skills</Label>
                          <Textarea id="skills" value={formData.skills} onChange={(e) => updateFormData('skills', e.target.value)} placeholder="JavaScript, React, ..." />
                       </div>
                  </div>
               )}
            </CardContent>
          </Card>
        );
      case 3:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Customize Style</CardTitle>
              <CardDescription>Personalize the look of your document.</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center gap-4">
                <Label htmlFor="accentColor">Accent Color</Label>
                <Input id="accentColor" type="color" value={formData.accentColor} onChange={(e) => updateFormData('accentColor', e.target.value)} className="w-16 h-10 p-1"/>
            </CardContent>
          </Card>
        );
      case 4:
        return (
          <Card className="text-center">
            <CardHeader>
              <CardTitle className="font-headline">Finish & Download</CardTitle>
              <CardDescription>Your document is ready. Preview it one last time and download it as a PDF.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={handleDownloadPdf} size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90" disabled={isDownloading}>
                {isDownloading ? (
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                ) : (
                  <Download className="mr-2 h-5 w-5" />
                )}
                 {isDownloading ? 'Downloading...' : 'Download PDF'}
              </Button>
            </CardContent>
          </Card>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />
      <main className="flex-grow py-12">
        <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-8">
            <WizardStepper currentStep={step} />
            {renderStepContent()}
            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setStep(s => Math.max(1, s - 1))} disabled={step === 1}>
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
              </Button>
              <Button onClick={() => setStep(s => Math.min(4, s + 1))} disabled={step === 4 || (step === 1 && !formData.template)}>
                Next <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
          <div className="sticky top-24 no-print">
            <h3 className="text-lg font-semibold mb-4 font-headline">Real-time Preview</h3>
            <Card className="shadow-lg">
              <CardContent className="p-0 aspect-[1/1.414] overflow-auto">
                 <div className="transform scale-[0.8] origin-top h-[125%] overflow-y-scroll">
                  <DocumentPreview data={formData} />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        {/* Hidden element for high-quality PDF generation */}
        <div className="fixed -left-[9999px] top-0 printable-area" style={{ width: '210mm' }}>
          <DocumentPreview data={formData} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
