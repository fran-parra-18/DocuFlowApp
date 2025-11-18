"use client";

import { cn } from "@/lib/utils";
import { FileSignature, Palette, CheckCircle, FileText } from "lucide-react";

const steps = [
  { number: 1, title: "Template", icon: <FileSignature /> },
  { number: 2, title: "Details", icon: <FileText /> },
  { number: 3, title: "Customize", icon: <Palette /> },
  { number: 4, title: "Finish", icon: <CheckCircle /> },
];

interface WizardStepperProps {
  currentStep: number;
}

export function WizardStepper({ currentStep }: WizardStepperProps) {
  return (
    <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
      {steps.map((step, index) => (
        <div key={step.number} className="flex items-center flex-col md:flex-row text-center">
          <div
            className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors duration-300",
              currentStep > step.number ? "bg-accent border-accent text-accent-foreground" :
              currentStep === step.number ? "bg-primary border-primary text-primary-foreground" :
              "bg-background border-border text-muted-foreground"
            )}
          >
            {step.icon}
          </div>
          <div className="mt-2 md:mt-0 md:ml-3">
            <h4 className={cn(
                "font-semibold text-sm",
                currentStep >= step.number ? "text-foreground" : "text-muted-foreground"
            )}>{step.title}</h4>
          </div>
          {index < steps.length - 1 && (
            <div className="hidden md:block h-px bg-border w-full flex-1 mx-4"></div>
          )}
        </div>
      ))}
    </div>
  );
}
