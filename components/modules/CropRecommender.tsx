'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { AlertCircle, CheckCircle2, Leaf } from 'lucide-react';
import { recommendCrop } from '@/lib/services/cropService';

interface RecommendationResult {
  recommendedCrop: string;
  category: string;
  expectedYield: number;
  confidence: number;
  topChoices: Array<{
    name: string;
    category: string;
    score: number;
    expectedYield: number;
  }>;
}

export default function CropRecommender() {
  const [formData, setFormData] = useState({
    nitrogen: 50,
    phosphorus: 25,
    potassium: 30,
    temperature: 25,
    humidity: 65,
    ph: 6.5,
    rainfall: 100,
  });

  const [result, setResult] = useState<RecommendationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: parseFloat(value),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Call the crop recommendation service
      const recommendation = recommendCrop(formData);
      setResult(recommendation as RecommendationResult);
    } catch (err) {
      setError('Failed to get crop recommendation. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">Crop Recommendation</h2>
        <p className="text-muted-foreground">
          Enter your soil parameters and environmental conditions to get personalized crop recommendations
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Form */}
        <Card className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="nitrogen" className="text-sm font-medium">
                  Nitrogen (N) (mg/kg)
                </Label>
                <Input
                  id="nitrogen"
                  name="nitrogen"
                  type="number"
                  value={formData.nitrogen}
                  onChange={handleInputChange}
                  className="mt-2"
                  placeholder="0-200"
                  min={0}
                  max={300}
                />
              </div>
              <div>
                <Label htmlFor="phosphorus" className="text-sm font-medium">
                  Phosphorus (P) (mg/kg)
                </Label>
                <Input
                  id="phosphorus"
                  name="phosphorus"
                  type="number"
                  value={formData.phosphorus}
                  onChange={handleInputChange}
                  className="mt-2"
                  placeholder="0-100"
                  min={0}
                  max={200}
                />
              </div>
              <div>
                <Label htmlFor="potassium" className="text-sm font-medium">
                  Potassium (K) (mg/kg)
                </Label>
                <Input
                  id="potassium"
                  name="potassium"
                  type="number"
                  value={formData.potassium}
                  onChange={handleInputChange}
                  className="mt-2"
                  placeholder="0-100"
                  min={0}
                  max={200}
                />
              </div>
              <div>
                <Label htmlFor="temperature" className="text-sm font-medium">
                  Temperature (°C)
                </Label>
                <Input
                  id="temperature"
                  name="temperature"
                  type="number"
                  value={formData.temperature}
                  onChange={handleInputChange}
                  className="mt-2"
                  placeholder="5-40"
                  min={-10}
                  max={50}
                  step={0.1}
                />
              </div>
              <div>
                <Label htmlFor="humidity" className="text-sm font-medium">
                  Humidity (%)
                </Label>
                <Input
                  id="humidity"
                  name="humidity"
                  type="number"
                  value={formData.humidity}
                  onChange={handleInputChange}
                  className="mt-2"
                  placeholder="0-100"
                  min={0}
                  max={100}
                />
              </div>
              <div>
                <Label htmlFor="ph" className="text-sm font-medium">
                  Soil pH
                </Label>
                <Input
                  id="ph"
                  name="ph"
                  type="number"
                  value={formData.ph}
                  onChange={handleInputChange}
                  className="mt-2"
                  placeholder="4-9"
                  min={3}
                  max={10}
                  step={0.1}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="rainfall" className="text-sm font-medium">
                Annual Rainfall (mm)
              </Label>
              <Input
                id="rainfall"
                name="rainfall"
                type="number"
                value={formData.rainfall}
                onChange={handleInputChange}
                className="mt-2"
                placeholder="0-1000"
                min={0}
                max={2000}
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {loading ? (
                <>
                  <Spinner className="w-4 h-4 mr-2" />
                  Analyzing...
                </>
              ) : (
                'Get Recommendation'
              )}
            </Button>
          </form>
        </Card>

        {/* Results */}
        <div>
          {error && (
            <Card className="p-6 border-destructive/50 bg-destructive/5 mb-6">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-destructive mt-0.5 flex-shrink-0" />
                <p className="text-sm text-destructive">{error}</p>
              </div>
            </Card>
          )}

          {result && (
            <div className="space-y-4">
              <Card className="p-6 border-primary/50 bg-gradient-to-br from-primary/5 to-accent/5">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-emerald-600 flex items-center justify-center flex-shrink-0">
                    <Leaf className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground mb-1">Recommended Crop</p>
                    <h3 className="text-2xl font-bold text-foreground mb-3">
                      {result.recommendedCrop}
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <p className="text-xs text-muted-foreground">Category</p>
                        <p className="font-semibold text-foreground">{result.category}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Expected Yield</p>
                        <p className="font-semibold text-foreground">{result.expectedYield} q/ha</p>
                      </div>
                      <div className="col-span-2">
                        <p className="text-xs text-muted-foreground mb-1">Confidence Score</p>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-2 bg-background rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-primary to-accent"
                              style={{ width: `${result.confidence}%` }}
                            />
                          </div>
                          <span className="font-semibold text-sm text-foreground">
                            {result.confidence}%
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              {result.topChoices.length > 1 && (
                <Card className="p-6">
                  <h4 className="font-semibold text-foreground mb-4">Other Suitable Crops</h4>
                  <div className="space-y-3">
                    {result.topChoices.slice(1).map((crop) => (
                      <div
                        key={crop.name}
                        className="p-3 bg-background rounded-lg border border-border"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-foreground">{crop.name}</p>
                            <p className="text-xs text-muted-foreground">{crop.category}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-semibold text-foreground">
                              {crop.expectedYield} q/ha
                            </p>
                            <p className="text-xs text-muted-foreground">
                              Score: {Math.round(crop.score)}%
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              )}
            </div>
          )}

          {!result && !error && (
            <Card className="p-12 bg-background/50 border border-dashed border-border flex flex-col items-center justify-center text-center">
              <Leaf className="w-12 h-12 text-muted-foreground/30 mb-4" />
              <p className="text-muted-foreground">
                Fill in the form and submit to get crop recommendations
              </p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
