
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowUp, ArrowDown, RefreshCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export const DataPreview = () => {
  const [rowCount, setRowCount] = useState("10");
  const [previewData, setPreviewData] = useState<any[]>([]);
  const [columns, setColumns] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [viewType, setViewType] = useState<'head' | 'tail'>('head');
  const { toast } = useToast();

  const fetchPreview = async (type: 'head' | 'tail') => {
    setLoading(true);
    try {
      const endpoint = type === 'head' ? '/api/view-head' : '/api/view-tail';
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ count: parseInt(rowCount) }),
      });

      if (response.ok) {
        const data = await response.json();
        setPreviewData(data.rows);
        setColumns(data.columns);
      }
    } catch (error) {
      console.error('Preview error:', error);
      // Mock data for demonstration
      const mockColumns = ['id', 'name', 'email', 'age', 'city', 'salary', 'department'];
      const mockRows = Array.from({ length: parseInt(rowCount) }, (_, i) => ({
        id: type === 'head' ? i + 1 : 1000 - i,
        name: `User ${type === 'head' ? i + 1 : 1000 - i}`,
        email: `user${type === 'head' ? i + 1 : 1000 - i}@email.com`,
        age: Math.floor(Math.random() * 40) + 25,
        city: ['New York', 'London', 'Tokyo', 'Paris'][Math.floor(Math.random() * 4)],
        salary: Math.floor(Math.random() * 50000) + 50000,
        department: ['Engineering', 'Sales', 'Marketing', 'HR'][Math.floor(Math.random() * 4)]
      }));
      
      setPreviewData(mockRows);
      setColumns(mockColumns);
      toast({
        title: `${type === 'head' ? 'Top' : 'Bottom'} rows loaded (Demo)`,
        description: `Showing ${rowCount} rows`,
      });
    } finally {
      setLoading(false);
      setViewType(type);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-4 items-center">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-400">Rows to view:</span>
          <Select value={rowCount} onValueChange={setRowCount}>
            <SelectTrigger className="w-20 bg-gray-700 border-gray-600">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-gray-700 border-gray-600">
              <SelectItem value="5">5</SelectItem>
              <SelectItem value="10">10</SelectItem>
              <SelectItem value="50">50</SelectItem>
              <SelectItem value="100">100</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex gap-2">
          <Button
            onClick={() => fetchPreview('head')}
            disabled={loading}
            variant={viewType === 'head' ? "default" : "outline"}
            className="bg-purple-600 hover:bg-purple-700"
          >
            <ArrowUp className="w-4 h-4 mr-2" />
            View Top Rows
          </Button>
          
          <Button
            onClick={() => fetchPreview('tail')}
            disabled={loading}
            variant={viewType === 'tail' ? "default" : "outline"}
            className="bg-purple-600 hover:bg-purple-700"
          >
            <ArrowDown className="w-4 h-4 mr-2" />
            View Bottom Rows
          </Button>
        </div>

        {previewData.length > 0 && (
          <Button
            onClick={() => fetchPreview(viewType)}
            disabled={loading}
            variant="outline"
            size="sm"
            className="border-gray-600 text-gray-300 hover:bg-gray-700"
          >
            <RefreshCw className="w-4 h-4" />
          </Button>
        )}
      </div>

      {loading && (
        <div className="flex items-center justify-center p-8">
          <RefreshCw className="w-6 h-6 animate-spin text-purple-400" />
          <span className="ml-2 text-gray-400">Loading preview...</span>
        </div>
      )}

      {previewData.length > 0 && !loading && (
        <Card className="bg-gray-700 border-gray-600">
          <div className="p-4">
            <div className="mb-4">
              <h3 className="font-semibold text-purple-400">
                {viewType === 'head' ? 'Top' : 'Bottom'} {rowCount} rows
              </h3>
            </div>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-gray-600">
                    {columns.map((column, index) => (
                      <TableHead key={index} className="text-gray-300 font-semibold">
                        {column}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {previewData.map((row, index) => (
                    <TableRow key={index} className="border-gray-600 hover:bg-gray-600">
                      {columns.map((column, colIndex) => (
                        <TableCell key={colIndex} className="text-gray-200">
                          {row[column]?.toString() || '-'}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};
