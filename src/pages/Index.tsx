
import { useState, useEffect } from "react";
import { LandingPage } from "@/components/LandingPage";
import { DataPreview } from "@/components/DataPreview";
import { DataInfo } from "@/components/DataInfo";
import { CleaningTools } from "@/components/CleaningTools";
import { ExportSection } from "@/components/ExportSection";
import { FeatureEngineering } from "@/components/FeatureEngineering";
import { DataOperations } from "@/components/DataOperations";
import { Visualizations } from "@/components/Visualizations";
import { DataAnalytics } from "@/components/AIAssistant";
import { MLStudio } from "@/components/MLStudio";
import { StatsPanel } from "@/components/StatsPanel";
import { StepTracker } from "@/components/StepTracker";
import { DataValidation } from "@/components/DataValidation";
import { ResponsiveNavigation } from "@/components/ResponsiveNavigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TabsContent } from "@/components/ui/tabs";
import { Database, Undo, Eye } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const [datasetUploaded, setDatasetUploaded] = useState(false);
  const [activeSection, setActiveSection] = useState('engineer');
  const [uploadedFileName, setUploadedFileName] = useState<string>("");
  const [datasetInfo, setDatasetInfo] = useState<{
    shape: [number, number];
    columns: string[];
    dtypes: Record<string, string>;
  }>({
    shape: [0, 0],
    columns: [],
    dtypes: {}
  });

  // Stats for the stats panel
  const [datasetStats, setDatasetStats] = useState({
    rows: 0,
    columns: 0,
    missingValues: 0,
    missingPercentage: 0,
    duplicateRows: 0,
    memoryUsage: "0 MB"
  });

  // Pipeline steps tracking
  const [pipelineSteps, setPipelineSteps] = useState<Array<{
    id: string;
    stepNumber: number;
    action: string;
    timestamp: string;
    details?: string;
  }>>([]);

  // Data validation issues
  const [validationIssues, setValidationIssues] = useState<Array<{
    id: string;
    type: 'warning' | 'error';
    column?: string;
    message: string;
    severity: 'low' | 'medium' | 'high';
    autoFixable: boolean;
  }>>([]);

  const { toast } = useToast();

  const handleFileUpload = (file: File) => {
    setUploadedFileName(file.name);
    setDatasetUploaded(true);
    fetchDatasetInfo(file.name);
    addPipelineStep(`Dataset uploaded: ${file.name}`);
  };

  const handleSampleDataLoad = (datasetId: string) => {
    const datasetNames = {
      'titanic': 'Titanic Passenger Data',
      'stocks': 'Stock Market Prices',
      'hr': 'HR Analytics Dataset'
    };
    
    const fileName = datasetNames[datasetId as keyof typeof datasetNames] || 'Sample Dataset';
    setUploadedFileName(fileName);
    setDatasetUploaded(true);
    fetchDatasetInfo(fileName, datasetId);
    addPipelineStep(`Sample dataset loaded: ${fileName}`);
  };

  const fetchDatasetInfo = async (fileName: string, sampleId?: string) => {
    try {
      // Mock different data based on sample type
      const mockData = {
        titanic: {
          shape: [891, 12] as [number, number],
          columns: ['PassengerId', 'Survived', 'Pclass', 'Name', 'Sex', 'Age', 'SibSp', 'Parch', 'Ticket', 'Fare', 'Cabin', 'Embarked'],
          dtypes: {
            'PassengerId': 'int64',
            'Survived': 'int64',
            'Pclass': 'int64',
            'Name': 'object',
            'Sex': 'object',
            'Age': 'float64',
            'SibSp': 'int64',
            'Parch': 'int64',
            'Ticket': 'object',
            'Fare': 'float64',
            'Cabin': 'object',
            'Embarked': 'object'
          },
          stats: { rows: 891, columns: 12, missingValues: 177, missingPercentage: 16.6, duplicateRows: 0, memoryUsage: "84.5 KB" }
        },
        default: {
          shape: [1000, 15] as [number, number],
          columns: ['id', 'name', 'email', 'age', 'city', 'salary', 'department', 'experience', 'education', 'skills', 'rating', 'projects', 'bonus', 'active', 'join_date'],
          dtypes: {
            'id': 'int64',
            'name': 'object',
            'email': 'object',
            'age': 'float64',
            'city': 'object',
            'salary': 'float64',
            'department': 'object',
            'experience': 'int64',
            'education': 'object',
            'skills': 'object',
            'rating': 'float64',
            'projects': 'int64',
            'bonus': 'float64',
            'active': 'bool',
            'join_date': 'datetime64'
          },
          stats: { rows: 1000, columns: 15, missingValues: 45, missingPercentage: 3.0, duplicateRows: 12, memoryUsage: "2.3 MB" }
        }
      };

      const data = sampleId === 'titanic' ? mockData.titanic : mockData.default;
      setDatasetInfo(data);
      setDatasetStats(data.stats);

      // Mock validation issues
      setValidationIssues([
        {
          id: '1',
          type: 'warning',
          column: sampleId === 'titanic' ? 'Age' : 'age',
          message: `Column has ${data.stats.missingValues} missing values (${data.stats.missingPercentage}%)`,
          severity: 'low',
          autoFixable: true
        },
        ...(data.stats.duplicateRows > 0 ? [{
          id: '2',
          type: 'warning' as const,
          message: `${data.stats.duplicateRows} duplicate rows detected`,
          severity: 'medium' as const,
          autoFixable: true
        }] : [])
      ]);
    } catch (error) {
      console.error('Error fetching dataset info:', error);
    }
  };

  const addPipelineStep = (action: string, details?: string) => {
    const newStep = {
      id: Date.now().toString(),
      stepNumber: pipelineSteps.length + 1,
      action,
      timestamp: new Date().toLocaleTimeString(),
      details
    };
    setPipelineSteps(prev => [...prev, newStep]);
  };

  const handleUndoStep = (stepId: string) => {
    setPipelineSteps(prev => prev.filter(step => step.id !== stepId));
    toast({
      title: "Step removed",
      description: "Pipeline step has been removed from history",
    });
  };

  const handleClearHistory = () => {
    setPipelineSteps([]);
    toast({
      title: "History cleared",
      description: "All pipeline steps have been cleared",
    });
  };

  const handleUndo = async () => {
    try {
      toast({
        title: "Operation undone (Demo)",
        description: "Previous state restored",
      });
      addPipelineStep("Undid last operation (demo)");
    } catch (error) {
      console.error('Undo error:', error);
    }
  };

  const handleFixIssue = (issueId: string) => {
    setValidationIssues(prev => prev.filter(issue => issue.id !== issueId));
    addPipelineStep("Fixed data quality issue");
    toast({
      title: "Issue fixed",
      description: "Data quality issue has been resolved",
    });
  };

  const handleFixAllIssues = () => {
    const fixableCount = validationIssues.filter(issue => issue.autoFixable).length;
    setValidationIssues(prev => prev.filter(issue => !issue.autoFixable));
    addPipelineStep(`Fixed ${fixableCount} data quality issues`);
    toast({
      title: "All issues fixed",
      description: `${fixableCount} data quality issues have been resolved`,
    });
  };

  const handleDismissIssue = (issueId: string) => {
    // Issue is handled in the DataValidation component
  };

  const handleOperationComplete = () => {
    fetchDatasetInfo(uploadedFileName);
    addPipelineStep("Applied data transformation");
  };

  // Show landing page if no dataset is uploaded
  if (!datasetUploaded) {
    return (
      <LandingPage 
        onFileUpload={handleFileUpload}
        onSampleDataLoad={handleSampleDataLoad}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <div className="border-b border-gray-800 bg-gray-950">
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Database className="w-8 h-8 text-blue-400" />
              <div>
                <h1 className="text-xl sm:text-2xl font-bold">DataCraft Studio</h1>
                <span className="text-sm text-gray-400">
                  {uploadedFileName} • {datasetStats.rows.toLocaleString()} rows × {datasetStats.columns} columns
                </span>
              </div>
            </div>
            <Button
              onClick={handleUndo}
              variant="outline"
              size="sm"
              className="border-gray-600 text-gray-300 hover:bg-gray-700"
            >
              <Undo className="w-4 h-4 mr-2" />
              Undo Last
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 py-8">
        <div className="grid gap-8">
          {/* Data Validation Alerts */}
          {validationIssues.length > 0 && (
            <DataValidation
              issues={validationIssues}
              onFixIssue={handleFixIssue}
              onFixAll={handleFixAllIssues}
              onDismiss={handleDismissIssue}
            />
          )}

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Main Content Area */}
            <div className="lg:col-span-3 space-y-8">
              {/* Data Preview Section */}
              <Card className="bg-gray-800 border-gray-700">
                <div className="p-4 sm:p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Eye className="w-5 h-5 text-purple-400" />
                    <h2 className="text-lg sm:text-xl font-semibold">Data Preview</h2>
                  </div>
                  <DataPreview />
                </div>
              </Card>

              {/* Tabbed Interface */}
              <Card className="bg-gray-800 border-gray-700">
                <div className="p-4 sm:p-6">
                  <ResponsiveNavigation 
                    activeSection={activeSection}
                    onSectionChange={setActiveSection}
                  />

                  <div className="space-y-6">
                    {activeSection === 'engineer' && (
                      <>
                        <h3 className="text-lg font-semibold text-blue-400">Feature Engineering</h3>
                        <FeatureEngineering 
                          columns={datasetInfo.columns} 
                          onOperationComplete={handleOperationComplete} 
                        />
                      </>
                    )}

                    {activeSection === 'transform' && (
                      <>
                        <h3 className="text-lg font-semibold text-orange-400">Data Transformation</h3>
                        <div className="space-y-6">
                          <CleaningTools 
                            columns={datasetInfo.columns} 
                            onCleaningComplete={handleOperationComplete} 
                          />
                          <DataOperations 
                            columns={datasetInfo.columns} 
                            onOperationComplete={handleOperationComplete} 
                          />
                        </div>
                      </>
                    )}

                    {activeSection === 'visualize' && (
                      <>
                        <h3 className="text-lg font-semibold text-purple-400">Data Visualization</h3>
                        <Visualizations columns={datasetInfo.columns} />
                      </>
                    )}

                    {activeSection === 'ai' && (
                      <>
                        <h3 className="text-lg font-semibold text-cyan-400">Data Analytics</h3>
                        <DataAnalytics />
                      </>
                    )}

                    {activeSection === 'ml' && (
                      <>
                        <h3 className="text-lg font-semibold text-green-400">ML Studio</h3>
                        <MLStudio 
                          columns={datasetInfo.columns}
                          onOperationComplete={handleOperationComplete}
                        />
                      </>
                    )}

                    {activeSection === 'export' && (
                      <>
                        <h3 className="text-lg font-semibold text-pink-400">Export Dataset</h3>
                        <ExportSection />
                      </>
                    )}
                  </div>
                </div>
              </Card>
            </div>

            {/* Sidebar with Stats and Step Tracker */}
            <div className="lg:col-span-1 space-y-6">
              <StatsPanel stats={datasetStats} />
              <StepTracker 
                steps={pipelineSteps}
                onUndoStep={handleUndoStep}
                onClearHistory={handleClearHistory}
              />
              
              {/* Quick Dataset Info */}
              <Card className="bg-gray-800 border-gray-700">
                <div className="p-4">
                  <h3 className="font-semibold text-gray-300 text-sm mb-3">Dataset Info</h3>
                  <DataInfo info={datasetInfo} />
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
