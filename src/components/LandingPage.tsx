
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Database, Upload, Play, FileText, TrendingUp, Users } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface LandingPageProps {
  onFileUpload: (file: File) => void;
  onSampleDataLoad: (dataset: string) => void;
}

export const LandingPage = ({ onFileUpload, onSampleDataLoad }: LandingPageProps) => {
  const [uploading, setUploading] = useState(false);
  const { toast } = useToast();

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const fileType = file.type;
    const fileName = file.name;
    
    if (fileType.includes('csv') || fileType.includes('excel') || fileName.endsWith('.xlsx') || fileName.endsWith('.csv')) {
      setUploading(true);
      try {
        await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate upload
        onFileUpload(file);
        toast({
          title: "Upload successful",
          description: `${file.name} has been uploaded successfully`,
        });
      } catch (error) {
        console.error('Upload error:', error);
      } finally {
        setUploading(false);
      }
    } else {
      toast({
        title: "Invalid file type",
        description: "Please select a CSV or Excel file",
        variant: "destructive"
      });
    }
  };

  const sampleDatasets = [
    { id: 'titanic', name: 'Titanic Dataset', description: 'Passenger survival data', icon: Users },
    { id: 'stocks', name: 'Stock Prices', description: 'Historical stock market data', icon: TrendingUp },
    { id: 'hr', name: 'HR Analytics', description: 'Employee data and metrics', icon: FileText }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      <div className="container mx-auto px-6 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Database className="w-12 h-12 text-blue-400" />
            <h1 className="text-4xl sm:text-5xl font-bold text-white">
              DataCraft Studio
            </h1>
          </div>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
            No-code data science platform to clean, explore, and model datasets with intelligent insights
          </p>
        </div>

        {/* Main Upload Section */}
        <div className="max-w-4xl mx-auto mb-16">
          <Card className="bg-gray-800/50 border-gray-700 backdrop-blur-sm">
            <div className="p-8">
              <h2 className="text-2xl font-semibold text-white mb-6 text-center">
                Get started with your data
              </h2>
              
              <div className="grid md:grid-cols-2 gap-8">
                {/* File Upload */}
                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-gray-200 flex items-center gap-2">
                    <Upload className="w-5 h-5" />
                    Upload Your Dataset
                  </h3>
                  <div className="border-2 border-dashed border-gray-600 rounded-lg p-6 text-center">
                    <Upload className="w-8 h-8 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-300 mb-4">Drop your CSV or Excel file here</p>
                    <input
                      type="file"
                      accept=".csv,.xlsx,.xls"
                      onChange={handleFileSelect}
                      className="hidden"
                      id="file-upload"
                      disabled={uploading}
                    />
                    <Button
                      asChild
                      disabled={uploading}
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      <label htmlFor="file-upload" className="cursor-pointer">
                        {uploading ? "Uploading..." : "Choose File"}
                      </label>
                    </Button>
                  </div>
                </div>

                {/* Sample Datasets */}
                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-gray-200 flex items-center gap-2">
                    <Play className="w-5 h-5" />
                    Try Sample Datasets
                  </h3>
                  <div className="space-y-3">
                    {sampleDatasets.map((dataset) => (
                      <Button
                        key={dataset.id}
                        variant="outline"
                        onClick={() => onSampleDataLoad(dataset.id)}
                        className="w-full justify-start border-gray-600 text-gray-300 hover:bg-gray-700"
                      >
                        <dataset.icon className="w-4 h-4 mr-3" />
                        <div className="text-left">
                          <div className="font-medium">{dataset.name}</div>
                          <div className="text-sm text-gray-400">{dataset.description}</div>
                        </div>
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Features Preview */}
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-semibold text-white mb-8 text-center">
            What you can do with DataCraft Studio
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-gray-800/30 border-gray-700 backdrop-blur-sm">
              <div className="p-6 text-center">
                <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Database className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Clean & Transform</h3>
                <p className="text-gray-300 text-sm">Handle missing values, remove duplicates, and transform your data with ease</p>
              </div>
            </Card>

            <Card className="bg-gray-800/30 border-gray-700 backdrop-blur-sm">
              <div className="p-6 text-center">
                <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Visualize & Explore</h3>
                <p className="text-gray-300 text-sm">Create interactive charts and gain insights from your data instantly</p>
              </div>
            </Card>

            <Card className="bg-gray-800/30 border-gray-700 backdrop-blur-sm">
              <div className="p-6 text-center">
                <div className="w-12 h-12 bg-cyan-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Smart ML Studio</h3>
                <p className="text-gray-300 text-sm">Train machine learning models without coding and get instant predictions</p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};
