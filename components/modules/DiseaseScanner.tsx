'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertCircle, Upload, CheckCircle2, AlertTriangle, Zap } from 'lucide-react';
import { detectDisease, generateRecoveryPlan } from '@/lib/services/diseaseService';

interface DiseaseResult {
  disease: string;
  confidence: number;
  treatment: string[];
  preventiveMeasures: string[];
  recovery: string[];
}

export default function DiseaseScanner() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<DiseaseResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        setError('Please select an image file');
        return;
      }

      setSelectedFile(file);
      setError(null);

      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.currentTarget.classList.add('border-primary', 'bg-primary/5');
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.currentTarget.classList.remove('border-primary', 'bg-primary/5');
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.currentTarget.classList.remove('border-primary', 'bg-primary/5');

    const file = e.dataTransfer.files?.[0];
    if (file) {
      const input = document.createElement('input');
      input.type = 'file';
      input.files = e.dataTransfer.files;
      const event = new Event('change', { bubbles: true });
      Object.defineProperty(event, 'target', { value: input, enumerable: true });
      handleFileSelect(event as any);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedFile) {
      setError('Please select an image first');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Simulate disease detection
      const diseaseResult = detectDisease(selectedFile.name);
      setResult(diseaseResult);
    } catch (err) {
      setError('Failed to analyze image. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setSelectedFile(null);
    setPreview(null);
    setResult(null);
    setError(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">Disease Scanner</h2>
        <p className="text-muted-foreground">
          Upload a leaf image to detect diseases and get treatment recommendations
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upload Area */}
        <Card className="lg:col-span-2 p-8">
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className="border-2 border-dashed border-border rounded-lg p-12 transition-colors cursor-pointer hover:border-primary/50"
          >
            {!preview ? (
              <div className="flex flex-col items-center justify-center">
                <Upload className="w-12 h-12 text-muted-foreground mb-4" />
                <p className="text-lg font-semibold text-foreground mb-2">
                  Drag and drop your image here
                </p>
                <p className="text-sm text-muted-foreground mb-6">or</p>
                <label className="cursor-pointer">
                  <Button type="button" variant="outline">
                    Browse Files
                  </Button>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleFileSelect}
                  />
                </label>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="relative">
                  <img
                    src={preview}
                    alt="Selected leaf"
                    className="w-full h-96 object-cover rounded-lg"
                  />
                </div>
                <div className="flex gap-3">
                  <Button
                    onClick={handleAnalyze}
                    disabled={loading}
                    className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    {loading ? 'Analyzing...' : 'Analyze Image'}
                  </Button>
                  <Button
                    onClick={handleClear}
                    variant="outline"
                    className="flex-1"
                  >
                    Clear
                  </Button>
                </div>
              </div>
            )}
          </div>

          {error && (
            <div className="mt-6 p-4 bg-destructive/5 border border-destructive/20 rounded-lg flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-destructive mt-0.5 flex-shrink-0" />
              <p className="text-sm text-destructive">{error}</p>
            </div>
          )}
        </Card>

        {/* Results Summary */}
        {result && (
          <Card className="p-6 border-primary/50 bg-gradient-to-br from-primary/5 to-accent/5">
            <div className="space-y-4">
              <div>
                <p className="text-xs text-muted-foreground font-semibold mb-1">DETECTED DISEASE</p>
                <h3 className="text-2xl font-bold text-foreground">{result.disease}</h3>
              </div>

              <div>
                <p className="text-xs text-muted-foreground font-semibold mb-2">CONFIDENCE SCORE</p>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-3 bg-background rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-red-500 to-orange-500"
                      style={{ width: `${result.confidence}%` }}
                    />
                  </div>
                  <span className="font-bold text-lg text-foreground">{result.confidence}%</span>
                </div>
              </div>

              <Button className="w-full" variant="outline">
                View 7-Day Recovery Plan
              </Button>
            </div>
          </Card>
        )}
      </div>

      {/* Treatment Details */}
      {result && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <Zap className="w-5 h-5 text-accent" />
              <h4 className="font-semibold text-foreground">Recommended Treatment</h4>
            </div>
            <ul className="space-y-3">
              {result.treatment.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="w-5 h-5 text-yellow-600" />
              <h4 className="font-semibold text-foreground">Preventive Measures</h4>
            </div>
            <ul className="space-y-3">
              {result.preventiveMeasures.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      )}

      {/* Recovery Plan */}
      {result && (
        <Card className="p-6">
          <h4 className="font-semibold text-foreground mb-4">7-Day Recovery Roadmap</h4>
          <div className="space-y-3">
            {result.recovery.map((day, idx) => (
              <div key={idx} className="flex gap-4 p-4 bg-background rounded-lg border border-border hover:border-primary/50 transition-colors">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-sm">
                  {idx + 1}
                </div>
                <p className="text-sm text-foreground leading-relaxed">{day}</p>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
