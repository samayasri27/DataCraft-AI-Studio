import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, ScatterChart, Scatter, PieChart, Pie, Cell } from "recharts";
import { BarChart3, TrendingUp, Zap, PieChart as PieIcon, Grid, Activity } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface VisualizationsProps {
  columns: string[];
}

export const Visualizations = ({ columns }: VisualizationsProps) => {
  const [chartType, setChartType] = useState<string>("");
  const [selectedColumns, setSelectedColumns] = useState<{ x?: string; y?: string; agg?: string }>({});
  const [chartData, setChartData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const generateChart = async () => {
    if (!chartType) {
      toast({
        title: "No chart type selected",
        description: "Please select a chart type",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      const endpoint = `/api/plot-${chartType}`;
      const payload = {
        ...selectedColumns
      };

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        // Mock chart data for demonstration
        const mockData = generateMockData(chartType);
        setChartData(mockData);
        toast({
          title: "Chart generated",
          description: `Created ${chartType} visualization`,
        });
      }
    } catch (error) {
      console.error('Chart generation error:', error);
      // Generate mock data for demo
      const mockData = generateMockData(chartType);
      setChartData(mockData);
      toast({
        title: "Chart generated (Demo)",
        description: `Created ${chartType} visualization`,
      });
    } finally {
      setLoading(false);
    }
  };

  const generateMockData = (type: string) => {
    switch (type) {
      case 'bar':
        return [
          { name: 'Engineering', value: 75000 },
          { name: 'Sales', value: 65000 },
          { name: 'Marketing', value: 60000 },
          { name: 'HR', value: 55000 }
        ];
      case 'line':
        return [
          { x: 1, y: 20 },
          { x: 2, y: 35 },
          { x: 3, y: 25 },
          { x: 4, y: 45 },
          { x: 5, y: 55 }
        ];
      case 'scatter':
        return [
          { x: 25, y: 50000 },
          { x: 30, y: 60000 },
          { x: 35, y: 70000 },
          { x: 40, y: 80000 },
          { x: 45, y: 90000 }
        ];
      case 'pie':
        return [
          { name: 'Engineering', value: 40 },
          { name: 'Sales', value: 30 },
          { name: 'Marketing', value: 20 },
          { name: 'HR', value: 10 }
        ];
      default:
        return [];
    }
  };

  const renderChart = () => {
    if (!chartData.length) return null;

    const colors = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

    switch (chartType) {
      case 'bar':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#374151', 
                  border: '1px solid #4B5563',
                  color: '#F3F4F6'
                }} 
              />
              <Bar dataKey="value" fill="#3B82F6" />
            </BarChart>
          </ResponsiveContainer>
        );
      case 'line':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="x" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#374151', 
                  border: '1px solid #4B5563',
                  color: '#F3F4F6'
                }} 
              />
              <Line type="monotone" dataKey="y" stroke="#10B981" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        );
      case 'scatter':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <ScatterChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="x" stroke="#9CA3AF" />
              <YAxis dataKey="y" stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#374151', 
                  border: '1px solid #4B5563',
                  color: '#F3F4F6'
                }} 
              />
              <Scatter data={chartData} fill="#F59E0B" />
            </ScatterChart>
          </ResponsiveContainer>
        );
      case 'pie':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#374151', 
                  border: '1px solid #4B5563',
                  color: '#F3F4F6'
                }} 
              />
            </PieChart>
          </ResponsiveContainer>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <Card className="bg-gray-700 border-gray-600">
        <div className="p-4">
          <h3 className="font-semibold text-purple-400 mb-4">Chart Configuration</h3>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label className="text-gray-300">Chart Type</Label>
              <Select value={chartType} onValueChange={setChartType}>
                <SelectTrigger className="bg-gray-600 border-gray-500 mt-2">
                  <SelectValue placeholder="Select chart type" />
                </SelectTrigger>
                <SelectContent className="bg-gray-600 border-gray-500">
                  <SelectItem value="bar">
                    <div className="flex items-center">
                      <BarChart3 className="w-4 h-4 mr-2" />
                      Bar Chart
                    </div>
                  </SelectItem>
                  <SelectItem value="line">
                    <div className="flex items-center">
                      <TrendingUp className="w-4 h-4 mr-2" />
                      Line Chart
                    </div>
                  </SelectItem>
                  <SelectItem value="scatter">
                    <div className="flex items-center">
                      <Zap className="w-4 h-4 mr-2" />
                      Scatter Plot
                    </div>
                  </SelectItem>
                  <SelectItem value="pie">
                    <div className="flex items-center">
                      <PieIcon className="w-4 h-4 mr-2" />
                      Pie Chart
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {chartType && (
              <>
                <div>
                  <Label className="text-gray-300">X-Axis / Category</Label>
                  <Select 
                    value={selectedColumns.x} 
                    onValueChange={(value) => setSelectedColumns(prev => ({ ...prev, x: value }))}
                  >
                    <SelectTrigger className="bg-gray-600 border-gray-500 mt-2">
                      <SelectValue placeholder="Select column" />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-600 border-gray-500">
                      {columns.map(col => (
                        <SelectItem key={col} value={col}>{col}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {chartType !== 'pie' && (
                  <div>
                    <Label className="text-gray-300">Y-Axis / Value</Label>
                    <Select 
                      value={selectedColumns.y} 
                      onValueChange={(value) => setSelectedColumns(prev => ({ ...prev, y: value }))}
                    >
                      <SelectTrigger className="bg-gray-600 border-gray-500 mt-2">
                        <SelectValue placeholder="Select column" />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-600 border-gray-500">
                        {columns.map(col => (
                          <SelectItem key={col} value={col}>{col}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {chartType === 'bar' && (
                  <div>
                    <Label className="text-gray-300">Aggregation</Label>
                    <Select 
                      value={selectedColumns.agg} 
                      onValueChange={(value) => setSelectedColumns(prev => ({ ...prev, agg: value }))}
                    >
                      <SelectTrigger className="bg-gray-600 border-gray-500 mt-2">
                        <SelectValue placeholder="Select aggregation" />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-600 border-gray-500">
                        <SelectItem value="mean">Mean</SelectItem>
                        <SelectItem value="sum">Sum</SelectItem>
                        <SelectItem value="count">Count</SelectItem>
                        <SelectItem value="max">Maximum</SelectItem>
                        <SelectItem value="min">Minimum</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}
              </>
            )}
          </div>

          <Button
            onClick={generateChart}
            disabled={loading || !chartType}
            className="bg-purple-600 hover:bg-purple-700 w-full mt-4"
          >
            <Activity className="w-4 h-4 mr-2" />
            Generate Chart
          </Button>
        </div>
      </Card>

      {chartData.length > 0 && (
        <Card className="bg-gray-700 border-gray-600">
          <div className="p-4">
            <h3 className="font-semibold text-purple-400 mb-4">
              {chartType.charAt(0).toUpperCase() + chartType.slice(1)} Chart
            </h3>
            {renderChart()}
          </div>
        </Card>
      )}
    </div>
  );
};
