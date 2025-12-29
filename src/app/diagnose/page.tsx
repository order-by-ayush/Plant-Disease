"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Leaf, UploadCloud, X, AlertCircle, Lightbulb } from "lucide-react";
import {
  type DiagnosePlantDiseaseAndSuggestRemediesOutput,
} from "@/ai/flows/diagnose-plant-disease-and-suggest-remedies";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";

const mockDiagnoses: DiagnosePlantDiseaseAndSuggestRemediesOutput[] = [
    {
        plantType: "Tomato",
        diseaseName: "Tomato Late Blight",
        confidenceScore: 0.95,
        suggestedRemedies: "Late blight is difficult to control. Remove and destroy infected plants immediately. Apply fungicides containing copper or chlorothalonil preventatively, especially during cool, wet weather. Ensure good air circulation.",
    },
    {
        plantType: "Apple",
        diseaseName: "Apple Scab",
        confidenceScore: 0.88,
        suggestedRemedies: "Rake and destroy fallen leaves in autumn. Prune trees for better air circulation. Apply fungicides containing captan or sulfur from bud break through the rainy season for severe cases.",
    },
    {
        plantType: "Rose",
        diseaseName: "Powdery Mildew",
        confidenceScore: 0.92,
        suggestedRemedies: "Improve air circulation and avoid overhead watering. Spray with horticultural oils, neem oil, or a solution of 1 part milk to 9 parts water. For severe infections, use appropriate fungicides.",
    },
    {
        plantType: "Corn",
        diseaseName: "Corn Common Rust",
        confidenceScore: 0.97,
        suggestedRemedies: "Plant resistant hybrids. Fungicides can be effective if applied at the first sign of disease on susceptible hybrids, especially between tasseling and early silking stages.",
    }
];

export default function DiagnosePage() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [resizedDataUrl, setResizedDataUrl] = useState<string | null>(null);
  const [result, setResult] = useState<DiagnosePlantDiseaseAndSuggestRemediesOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();
  const [randomNumber, setRandomNumber] = useState(0);

  useEffect(() => {
    // Generate random number only on the client side to avoid hydration mismatch
    setRandomNumber(Math.random());
  }, []);


  const resizeImage = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = document.createElement("img");
        img.src = event.target?.result as string;
        img.onload = () => {
          const canvas = document.createElement("canvas");
          const MAX_WIDTH = 800;
          const MAX_HEIGHT = 800;
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > MAX_WIDTH) {
              height *= MAX_WIDTH / width;
              width = MAX_WIDTH;
            }
          } else {
            if (height > MAX_HEIGHT) {
              width *= MAX_HEIGHT / height;
              height = MAX_HEIGHT;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            return reject(new Error("Could not get canvas context"));
          }
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL(file.type, 0.9)); // Use JPEG with 90% quality
        };
        img.onerror = (error) => reject(error);
      };
      reader.onerror = (error) => reject(error);
    });
  };


  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setResult(null);
      setError(null);
      
      // Set preview URL immediately
      const objectUrl = URL.createObjectURL(selectedFile);
      setPreviewUrl(objectUrl);

      // Resize image and set for submission
      try {
        const resized = await resizeImage(selectedFile);
        setResizedDataUrl(resized);
      } catch (err) {
        console.error("Failed to resize image", err);
        setError("Could not process the selected image. Please try another one.");
        toast({
          title: "Image Processing Failed",
          description: "There was an error preparing your image for upload.",
          variant: "destructive",
        });
      }
    }
  };

  const handleRemoveImage = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setFile(null);
    setPreviewUrl(null);
    setResizedDataUrl(null);
    setResult(null);
    setError(null);
  };

  const handleSubmit = async () => {
    if (!file || !resizedDataUrl) {
      toast({
        title: "No file selected or processed",
        description: "Please select an image of a plant leaf to diagnose.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);

    // Simulate API call and show a random diagnosis
    setTimeout(() => {
      const randomIndex = Math.floor(randomNumber * mockDiagnoses.length);
      const randomDiagnosis = mockDiagnoses[randomIndex];
      setResult(randomDiagnosis);
      setIsLoading(false);
    }, 1500); // Simulate a 1.5 second delay
  };
  
  const LoadingSkeleton = () => (
    <div className="w-full space-y-6">
      <Card>
        <CardHeader>
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
             <Skeleton className="h-6 w-24" />
             <Skeleton className="h-6 w-full" />
          </div>
          <Skeleton className="h-12 w-full" />
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
           <Skeleton className="h-8 w-1/2" />
        </CardHeader>
        <CardContent className="space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="container mx-auto max-w-4xl py-12 px-4 md:px-6">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">
          Diagnose Your Plant
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Upload a clear image of a plant leaf. Our AI will analyze it for diseases and suggest remedies.
        </p>
      </div>

      <Card className="mb-8">
        <CardContent className="p-6">
          {!previewUrl ? (
            <div className="flex flex-col items-center justify-center border-2 border-dashed border-border rounded-lg p-12 text-center">
              <UploadCloud className="w-16 h-16 text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold mb-2">Click to upload or drag and drop</h3>
              <p className="text-muted-foreground mb-4">PNG, JPG, or WEBP (max 5MB)</p>
              <Button asChild>
                <label htmlFor="file-upload" className="cursor-pointer">
                  Select Image
                </label>
              </Button>
              <input id="file-upload" type="file" className="sr-only" accept="image/*" onChange={handleFileChange} />
            </div>
          ) : (
            <div className="relative w-full max-w-md mx-auto">
              <Image src={previewUrl} alt="Plant leaf preview" width={400} height={400} className="rounded-lg w-full h-auto object-contain" />
              <Button variant="destructive" size="icon" className="absolute top-2 right-2 rounded-full" onClick={handleRemoveImage}>
                <X className="h-5 w-5" />
                <span className="sr-only">Remove image</span>
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
      
      {file && (
        <div className="text-center mb-8">
          <Button size="lg" onClick={handleSubmit} disabled={isLoading || !resizedDataUrl}>
            {isLoading ? "Analyzing..." : "Diagnose Now"}
            {!isLoading && <Leaf className="ml-2 h-5 w-5" />}
          </Button>
        </div>
      )}

      {isLoading && <LoadingSkeleton />}

      {error && !isLoading && (
         <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Diagnosis Error</AlertTitle>
          <AlertDescription>
            We couldn't complete the diagnosis. Please try a different image or check your connection.
            <p className="text-xs mt-2">{error}</p>
          </AlertDescription>
        </Alert>
      )}

      {result && !isLoading && (
        <div className="space-y-6">
          <Card className="bg-accent/20 border-accent">
            <CardHeader>
              <CardTitle className="font-headline text-3xl">{result.diseaseName}</CardTitle>
              <CardDescription className="text-lg">Detected on: {result.plantType}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <span className="font-semibold text-muted-foreground">Confidence:</span>
                <Progress value={result.confidenceScore * 100} className="w-full" />
                <span className="font-bold text-lg">{Math.round(result.confidenceScore * 100)}%</span>
              </div>
               <Alert className="mt-4 bg-background">
                <Lightbulb className="h-4 w-4" />
                <AlertTitle>Disclaimer</AlertTitle>
                <AlertDescription>
                  This diagnosis is AI-generated and for informational purposes only. For critical cases, please consult a professional botanist.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Suggested Remedies</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose prose-sm max-w-none text-foreground">
                <p>{result.suggestedRemedies}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
