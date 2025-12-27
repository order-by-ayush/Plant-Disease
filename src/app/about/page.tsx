import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Bot, BookOpen, Leaf } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function AboutPage() {
  const aboutImage = PlaceHolderImages.find((p) => p.id === "benefit-ai");

  return (
    <div className="bg-background text-foreground">
      <div className="container mx-auto px-4 py-12 md:px-6 lg:py-24">
        <div className="grid gap-12 md:grid-cols-2">
          <div className="space-y-6">
            <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
              About AyuVan
            </h1>
            <p className="text-lg text-muted-foreground">
              AyuVan is dedicated to revolutionizing plant care through accessible technology. We believe that everyone, from hobbyist gardeners to professional farmers, deserves the tools to cultivate healthier plants and ensure heartier harvests.
            </p>
            <p className="text-muted-foreground">
              Our journey began with a simple idea: what if we could use the power of artificial intelligence to instantly diagnose plant diseases? This question led to the creation of our core feature—an AI-powered diagnosis tool that identifies issues from a single photograph of a leaf.
            </p>
             <p className="text-muted-foreground">
              We are a team of technologists, botanists, and nature enthusiasts committed to building a platform that is not only powerful but also easy to use. We are constantly working to expand our knowledge base and improve our AI to provide you with the most accurate and helpful information possible.
            </p>
          </div>
          <div className="relative h-80 w-full overflow-hidden rounded-lg md:h-full">
            {aboutImage && (
              <Image
                src={aboutImage.imageUrl}
                alt="AI technology in agriculture"
                fill
                className="object-cover"
                data-ai-hint={aboutImage.imageHint}
              />
            )}
          </div>
        </div>
        
        <div className="mt-16 text-center md:mt-24">
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Our Mission</h2>
            <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
                To empower growers with intelligent, data-driven insights that promote sustainable agriculture and protect plant life.
            </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3 md:mt-24">
            <Card className="text-center">
                <CardHeader>
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent/20">
                        <Bot className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="font-headline text-xl mt-4">AI-Powered Insights</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">We leverage cutting-edge AI to provide instant, accurate plant disease diagnoses.</p>
                </CardContent>
            </Card>
             <Card className="text-center">
                <CardHeader>
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent/20">
                        <BookOpen className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="font-headline text-xl mt-4">Comprehensive Knowledge</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">Our extensive library offers in-depth information on diseases and treatments.</p>
                </CardContent>
            </Card>
             <Card className="text-center">
                <CardHeader>
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent/20">
                        <Leaf className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="font-headline text-xl mt-4">Sustainable Growth</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">We promote eco-friendly practices for a healthier planet and a better harvest.</p>
                </CardContent>
            </Card>
        </div>

      </div>
    </div>
  );
}
