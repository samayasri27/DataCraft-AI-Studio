
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Brain, TrendingUp, Sparkles, FileText, Lightbulb } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export const DataAnalytics = () => {
  const [loading, setLoading] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<{ [key: string]: string }>({});
  const { toast } = useToast();

  const handleAnalysisRequest = async (type: string, title: string) => {
    setLoading(type);
    try {
      // Simulate analysis processing
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Demo analysis results
      const analysisResults = {
        insights: "Dataset Analysis Results:\n• Salary correlates strongly with age (r=0.73)\n• Engineering department has the highest average salary\n• 15% of records have missing values in the 'city' column\n• Age distribution is slightly skewed right",
        graph: "Recommended visualizations:\n• Bar chart: Average salary by department\n• Scatter plot: Age vs Salary with department colors\n• Histogram: Age distribution\n• Pie chart: Department representation",
        clean: "Data cleaning recommendations:\n1. Handle missing values in 'city' column (use mode or 'Unknown')\n2. Remove 3 duplicate entries based on email\n3. Standardize department names (some inconsistent capitalization)\n4. Consider outlier detection for salary values above $150k",
        summary: "Dataset Summary:\n• 1,000 employee records across 4 departments\n• Key metrics: Avg age 34.2, Avg salary $67,500\n• Data quality: 85% complete, 0.3% duplicates\n• Geographic spread: 12 cities represented\n• Analysis potential: High - suitable for salary and demographic analysis"
      };
      
      setSuggestions(prev => ({ ...prev, [type]: analysisResults[type as keyof typeof analysisResults] }));
      toast({
        title: title,
        description: "Analysis completed successfully",
      });
    } catch (error) {
      console.error(`Analysis ${type} error:`, error);
      toast({
        title: "Analysis failed",
        description: "Please try again",
        variant: "destructive"
      });
    } finally {
      setLoading(null);
    }
  };

  const analysisButtons = [
    {
      key: 'insights',
      title: 'Generate Insights',
      icon: Lightbulb,
      color: 'bg-yellow-600 hover:bg-yellow-700'
    },
    {
      key: 'graph',
      title: 'Chart Recommendations',
      icon: TrendingUp,
      color: 'bg-blue-600 hover:bg-blue-700'
    },
    {
      key: 'clean',
      title: 'Cleaning Suggestions',
      icon: Sparkles,
      color: 'bg-green-600 hover:bg-green-700'
    },
    {
      key: 'summary',
      title: 'Dataset Summary',
      icon: FileText,
      color: 'bg-purple-600 hover:bg-purple-700'
    }
  ];

  return (
    <div className="space-y-6">
      <Card className="bg-gray-700 border-gray-600">
        <div className="p-4">
          <div className="flex items-center gap-3 mb-4">
            <Brain className="w-5 h-5 text-cyan-400" />
            <h3 className="font-semibold text-cyan-400">Data Analytics</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {analysisButtons.map(({ key, title, icon: Icon, color }) => (
              <Button
                key={key}
                onClick={() => handleAnalysisRequest(key, title)}
                disabled={loading === key}
                className={`${color} text-white`}
              >
                <Icon className="w-4 h-4 mr-2" />
                {loading === key ? 'Processing...' : title}
              </Button>
            ))}
          </div>
        </div>
      </Card>

      {Object.entries(suggestions).map(([type, suggestion]) => (
        <Card key={type} className="bg-gray-700 border-gray-600">
          <div className="p-4">
            <h4 className="font-semibold text-cyan-400 mb-3 capitalize">
              {type} Analysis
            </h4>
            <div className="bg-gray-800 rounded p-3 text-gray-300 whitespace-pre-line text-sm">
              {suggestion}
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};
