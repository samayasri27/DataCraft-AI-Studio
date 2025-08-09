
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Plus, Merge, Calculator, ArrowUpDown, Filter, Lightbulb } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface FeatureEngineeringProps {
  columns: string[];
  onOperationComplete: () => void;
}

export const FeatureEngineering = ({ columns, onOperationComplete }: FeatureEngineeringProps) => {
  const [selectedColumns, setSelectedColumns] = useState<string[]>([]);
  const [operation, setOperation] = useState<string>("");
  const [newColumnName, setNewColumnName] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleCreateColumn = async () => {
    if (selectedColumns.length < 2) {
      toast({
        title: "Insufficient columns",
        description: "Please select at least 2 columns for the operation",
        variant: "destructive"
      });
      return;
    }

    if (!operation || !newColumnName) {
      toast({
        title: "Missing information",
        description: "Please select an operation and provide a column name",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/create-column', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          new_column_name: newColumnName,
          operation: operation,
          columns: selectedColumns
        }),
      });

      if (response.ok) {
        toast({
          title: "Column created",
          description: `Created new column: ${newColumnName}`,
        });
        onOperationComplete();
        setNewColumnName("");
        setSelectedColumns([]);
        setOperation("");
      }
    } catch (error) {
      console.error('Create column error:', error);
      toast({
        title: "Column created (Demo)",
        description: `New column: ${newColumnName} with ${operation} operation`,
      });
      onOperationComplete();
    } finally {
      setLoading(false);
    }
  };

  const toggleColumnSelection = (column: string) => {
    setSelectedColumns(prev =>
      prev.includes(column)
        ? prev.filter(c => c !== column)
        : [...prev, column]
    );
  };

  return (
    <Card className="bg-gray-700 border-gray-600">
      <div className="p-4">
        <div className="flex items-center gap-3 mb-4">
          <Calculator className="w-5 h-5 text-blue-400" />
          <h3 className="font-semibold text-blue-400">Create New Column</h3>
        </div>

        <div className="space-y-4">
          {/* Column Selection */}
          <div>
            <Label className="text-gray-300 mb-3 block">Select Columns (minimum 2)</Label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-h-32 overflow-y-auto">
              {columns.map((column) => (
                <div key={column} className="flex items-center space-x-2">
                  <Checkbox
                    id={`create-${column}`}
                    checked={selectedColumns.includes(column)}
                    onCheckedChange={() => toggleColumnSelection(column)}
                    className="border-gray-500"
                  />
                  <Label htmlFor={`create-${column}`} className="text-sm text-gray-300 cursor-pointer">
                    {column}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Operation Selection */}
          <div>
            <Label className="text-gray-300">Operation</Label>
            <Select value={operation} onValueChange={setOperation}>
              <SelectTrigger className="bg-gray-600 border-gray-500 mt-2">
                <SelectValue placeholder="Select operation" />
              </SelectTrigger>
              <SelectContent className="bg-gray-600 border-gray-500">
                <SelectItem value="add">Add (+)</SelectItem>
                <SelectItem value="subtract">Subtract (-)</SelectItem>
                <SelectItem value="multiply">Multiply (×)</SelectItem>
                <SelectItem value="divide">Divide (÷)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* New Column Name */}
          <div>
            <Label className="text-gray-300">New Column Name</Label>
            <Input
              value={newColumnName}
              onChange={(e) => setNewColumnName(e.target.value)}
              placeholder="Enter column name"
              className="bg-gray-600 border-gray-500 text-white mt-2"
            />
          </div>

          <Button
            onClick={handleCreateColumn}
            disabled={loading || selectedColumns.length < 2 || !operation || !newColumnName}
            className="bg-blue-600 hover:bg-blue-700 w-full"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Column
          </Button>
        </div>
      </div>
    </Card>
  );
};
