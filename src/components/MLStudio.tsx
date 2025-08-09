
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Brain, Play, Target, BarChart3, TrendingUp, CheckCircle, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

interface MLStudioProps {
  columns: string[];
  onOperationComplete: () => void;
}

export const MLStudio = ({ columns, onOperationComplete }: MLStudioProps) => {
  const [targetColumn, setTargetColumn] = useState<string>("");
  const [modelType, setModelType] = useState<string>("");
  const [isTraining, setIsTraining] = useState(false);
  const [trainingProgress, setTrainingProgress] = useState(0);
  const [results, setResults] = useState<any>(null);
  const { toast } = useToast();

  // Mock data for demonstration
  const mockResults = {
    classification: {
      accuracy: 0.85,
      precision: 0.82,
      recall: 0.88,
      f1Score: 0.85,
      confusionMatrix: [[45, 5], [8, 42]],
      featureImportance: [
        { feature: 'age', importance: 0.35 },
        { feature: 'income', importance: 0.28 },
        { feature: 'education', importance: 0.22 },
        { feature: 'experience', importance: 0.15 }
      ]
    },
    regression: {
      r2Score: 0.78,
      mae: 12.5,
      mse: 245.3,
      rmse: 15.66,
      featureImportance: [
        { feature: 'area', importance: 0.42 },
        { feature: 'bedrooms', importance: 0.25 },
        { feature: 'location', importance: 0.20 },
        { feature: 'age', importance: 0.13 }
      ]
    }
  };

  const handleTrainModel = async () => {
    if (!targetColumn || !modelType) {
      toast({
        title: "Missing parameters",
        description: "Please select both target column and model type",
        variant: "destructive"
      });
      return;
    }

    setIsTraining(true);
    setTrainingProgress(0);

    // Simulate training progress
    const progressInterval = setInterval(() => {
      setTrainingProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 10;
      });
    }, 200);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2500));
      
      const mockResult = modelType === 'classification' 
        ? mockResults.classification 
        : mockResults.regression;
      
      setResults({ ...mockResult, modelType, targetColumn });
      onOperationComplete();
      
      toast({
        title: "Model trained successfully",
        description: `${modelType} model trained on ${targetColumn}`,
      });

      // Scroll to results
      setTimeout(() => {
        document.getElementById('ml-results')?.scrollIntoView({ behavior: 'smooth' });
      }, 500);

    } catch (error) {
      console.error('Training error:', error);
      toast({
        title: "Training failed",
        description: "Please try again with different parameters",
        variant: "destructive"
      });
    } finally {
      setIsTraining(false);
      clearInterval(progressInterval);
    }
  };

  const numericColumns = columns.filter(col => 
    !['id', 'name', 'email', 'description'].includes(col.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Step 1: Model Configuration */}
      <Card className="bg-gray-800 border-gray-700">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <Target className="w-5 h-5 text-blue-400" />
            <h3 className="text-lg font-semibold text-blue-400">Step 1: Configure Model</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">Target Column</label>
              <Select value={targetColumn} onValueChange={setTargetColumn}>
                <SelectTrigger className="bg-gray-700 border-gray-600">
                  <SelectValue placeholder="Select column to predict" />
                </SelectTrigger>
                <SelectContent className="bg-gray-700 border-gray-600">
                  {numericColumns.map(column => (
                    <SelectItem key={column} value={column} className="text-gray-200">
                      {column}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">Model Type</label>
              <Select value={modelType} onValueChange={setModelType}>
                <SelectTrigger className="bg-gray-700 border-gray-600">
                  <SelectValue placeholder="Select model type" />
                </SelectTrigger>
                <SelectContent className="bg-gray-700 border-gray-600">
                  <SelectItem value="classification" className="text-gray-200">
                    Classification (Predict categories)
                  </SelectItem>
                  <SelectItem value="regression" className="text-gray-200">
                    Regression (Predict numbers)
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {targetColumn && modelType && (
            <div className="mt-4 p-3 bg-green-900/20 border border-green-700 rounded">
              <div className="flex items-center gap-2 text-green-400 text-sm">
                <CheckCircle className="w-4 h-4" />
                Ready to train {modelType} model to predict <strong>{targetColumn}</strong>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Step 2: Train Model */}
      <Card className="bg-gray-800 border-gray-700">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <Brain className="w-5 h-5 text-purple-400" />
            <h3 className="text-lg font-semibold text-purple-400">Step 2: Train Model</h3>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <Button
                onClick={handleTrainModel}
                disabled={!targetColumn || !modelType || isTraining}
                className="bg-purple-600 hover:bg-purple-700"
              >
                <Play className="w-4 h-4 mr-2" />
                {isTraining ? "Training..." : "Train Model"}
              </Button>

              {(targetColumn && modelType) && (
                <div className="text-sm text-gray-400">
                  Using 80/20 train-test split • Auto-selected algorithm
                </div>
              )}
            </div>

            {isTraining && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Training Progress</span>
                  <span className="text-gray-300">{trainingProgress}%</span>
                </div>
                <Progress value={trainingProgress} className="h-2" />
              </div>
            )}
          </div>
        </div>
      </Card>

      {/* Step 3: Results */}
      {results && (
        <div id="ml-results">
          <Card className="bg-gray-800 border-gray-700">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <BarChart3 className="w-5 h-5 text-green-400" />
                <h3 className="text-lg font-semibold text-green-400">Step 3: Model Results</h3>
                <Badge className="bg-green-900/20 border-green-700 text-green-400">
                  {results.modelType} • {results.targetColumn}
                </Badge>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Metrics */}
                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-200">Performance Metrics</h4>
                  
                  {results.modelType === 'classification' ? (
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">Accuracy</span>
                        <Badge variant="outline" className="bg-blue-900/20 border-blue-700 text-blue-400">
                          {(results.accuracy * 100).toFixed(1)}%
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">Precision</span>
                        <Badge variant="outline" className="bg-green-900/20 border-green-700 text-green-400">
                          {(results.precision * 100).toFixed(1)}%
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">Recall</span>
                        <Badge variant="outline" className="bg-yellow-900/20 border-yellow-700 text-yellow-400">
                          {(results.recall * 100).toFixed(1)}%
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">F1-Score</span>
                        <Badge variant="outline" className="bg-purple-900/20 border-purple-700 text-purple-400">
                          {(results.f1Score * 100).toFixed(1)}%
                        </Badge>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">R² Score</span>
                        <Badge variant="outline" className="bg-blue-900/20 border-blue-700 text-blue-400">
                          {results.r2Score.toFixed(3)}
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">MAE</span>
                        <Badge variant="outline" className="bg-green-900/20 border-green-700 text-green-400">
                          {results.mae.toFixed(2)}
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">RMSE</span>
                        <Badge variant="outline" className="bg-yellow-900/20 border-yellow-700 text-yellow-400">
                          {results.rmse.toFixed(2)}
                        </Badge>
                      </div>
                    </div>
                  )}
                </div>

                {/* Feature Importance Chart */}
                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-200">Feature Importance</h4>
                  <div className="h-48">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={results.featureImportance}
                        layout="horizontal"
                        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                        <XAxis type="number" tick={{ fill: '#9CA3AF', fontSize: 12 }} />
                        <YAxis dataKey="feature" type="category" tick={{ fill: '#9CA3AF', fontSize: 12 }} />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: '#1F2937', 
                            border: '1px solid #374151',
                            borderRadius: '6px' 
                          }}
                        />
                        <Bar dataKey="importance" fill="#8B5CF6" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              <Separator className="my-6 bg-gray-700" />

              {/* Export Options */}
              <div className="flex gap-3">
                <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700">
                  Export Model
                </Button>
                <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700">
                  Download Predictions
                </Button>
                <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700">
                  Export Report
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Validation Warnings */}
      {columns.length < 3 && (
        <Card className="bg-red-900/20 border-red-700">
          <div className="p-4">
            <div className="flex items-center gap-2 text-red-400">
              <AlertCircle className="w-4 h-4" />
              <span className="text-sm font-medium">Insufficient data for reliable ML training</span>
            </div>
            <p className="text-sm text-red-300 mt-1">
              Your dataset needs more columns or rows for effective machine learning
            </p>
          </div>
        </Card>
      )}
    </div>
  );
};
