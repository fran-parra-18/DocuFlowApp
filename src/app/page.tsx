import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, FileText, MousePointerClick, Printer } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const features = [
  {
    icon: <FileText className="w-8 h-8 text-accent" />,
    title: "Step-by-Step Wizard",
    description: "Our intuitive wizard guides you through every step of document creation, making it simple and fast.",
  },
  {
    icon: <MousePointerClick className="w-8 h-8 text-accent" />,
    title: "Real-Time Preview",
    description: "See your changes instantly with a live preview of your document as you type and customize.",
  },
  {
    icon: <Printer className="w-8 h-8 text-accent" />,
    title: "PDF Generation",
    description: "Download your finalized documents as professional, high-quality PDFs with a single click.",
  },
];

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-image');

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <section className="py-20 md:py-32">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold font-headline mb-4 text-gray-800">
              Create Professional Documents in Minutes
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              DocuFlow simplifies document creation with a powerful wizard, real-time previews, and instant PDF downloads.
            </p>
            <Link href="/create">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                Start Creating Now
                <CheckCircle className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </section>

        <section className="container mx-auto px-4 pb-20 md:pb-32">
            {heroImage && (
              <div className="relative aspect-video max-w-5xl mx-auto rounded-xl shadow-2xl overflow-hidden">
                <Image 
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  fill
                  className="object-cover"
                />
              </div>
            )}
        </section>

        <section className="bg-white py-20 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold font-headline text-gray-800">Why DocuFlow?</h2>
              <p className="text-lg text-muted-foreground mt-2">Everything you need for seamless document generation.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <Card key={index} className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <CardHeader>
                    <div className="mx-auto bg-primary/10 rounded-full p-4 w-fit mb-4">
                      {feature.icon}
                    </div>
                    <CardTitle className="font-headline text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
        
        <section className="py-20 md:py-32">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-gray-800 mb-4">Ready to Get Started?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Transform your workflow and create stunning documents today.
            </p>
            <Link href="/pricing">
              <Button size="lg" variant="outline" className="border-accent text-accent hover:bg-accent/10">
                View Pricing Plans
              </Button>
            </Link>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
