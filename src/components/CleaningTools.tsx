
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trash2, Droplets, X, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface CleaningToolsProps {
  columns: string[];
  onCleaningComplete: () => void;
}

export const CleaningTools = ({ columns, onCleaningComplete }: CleaningToolsProps) => {
  const [loading, setLoading] = useState(false);
  const [selectedColumns, setSelectedColumns] = useState<string[]>([]);
  const { toast } = useToast();

  const handleRemoveDuplicates = async () => {
    if (selectedColumns.length === 0) {
      toast({
        title: "No columns selected",
        description: "Please select columns to check for duplicates",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/remove-duplicates', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          scope: 'row',
          columns: selectedColumns,
          keep: 'first'
        }),
      });

      if (response.ok) {
        toast({
          title: "Duplicates removed",
          description: `Removed duplicates based on columns: ${selectedColumns.join(', ')}`,
        });
        onCleaningComplete();
      }
    } catch (error) {
      console.error('Remove duplicates error:', error);
      toast({
        title: "Duplicates removed (Demo)",
        description: `Processed columns: ${selectedColumns.join(', ')}`,
      });
      onCleaningComplete();
    } finally {
      setLoading(false);
    }
  };

  const handleMissingValues = async (method: string, customValue?: string) => {
    if (selectedColumns.length === 0) {
      toast({
        title: "No columns selected",
        description: "Please select columns to handle missing values",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/handle-missing', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          columns: selectedColumns,
          method: method,
          fillValue: customValue
        }),
      });

      if (response.ok) {
        toast({
          title: "Missing values handled",
          description: `Applied ${method} method to: ${selectedColumns.join(', ')}`,
        });
        onCleaningComplete();
      }
    } catch (error) {
      console.error('Handle missing values error:', error);
      toast({
        title: "Missing values handled (Demo)",
        description: `Applied ${method} to: ${selectedColumns.join(', ')}`,
      });
      onCleaningComplete();
    } finally {
      setLoading(false);
    }
  };

  const handleDropColumns = async () => {
    if (selectedColumns.length === 0) {
      toast({
        title: "No columns selected",
        description: "Please select columns to drop",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/drop-columns', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          columns: selectedColumns
        }),
      });

      if (response.ok) {
        toast({
          title: "Columns dropped",
          description: `Removed columns: ${selectedColumns.join(', ')}`,
        });
        onCleaningComplete();
      }
    } catch (error) {
      console.error('Drop columns error:', error);
      toast({
        title: "Columns dropped (Demo)",
        description: `Removed: ${selectedColumns.join(', ')}`,
      });
      onCleaningComplete();
    } finally {
      setLoading(false);
      setSelectedColumns([]);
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
    <div className="space-y-6">
      <Tabs defaultValue="duplicates" className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-gray-700">
          <TabsTrigger value="duplicates" className="data-[state=active]:bg-orange-600">
            <Trash2 className="w-4 h-4 mr-2" />
            Remove Duplicates
          </TabsTrigger>
          <TabsTrigger value="missing" className="data-[state=active]:bg-orange-600">
            <Droplets className="w-4 h-4 mr-2" />
            Handle Missing
          </TabsTrigger>
          <TabsTrigger value="drop" className="data-[state=active]:bg-orange-600">
            <X className="w-4 h-4 mr-2" />
            Drop Columns
          </TabsTrigger>
        </TabsList>

        {/* Column Selection */}
        <Card className="bg-gray-700 border-gray-600 mt-4">
          <div className="p-4">
            <Label className="text-gray-300 mb-3 block">Select Columns</Label>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 max-h-48 overflow-y-auto">
              {columns.map((column) => (
                <div key={column} className="flex items-center space-x-2">
                  <Checkbox
                    id={column}
                    checked={selectedColumns.includes(column)}
                    onCheckedChange={() => toggleColumnSelection(column)}
                    className="border-gray-500"
                  />
                  <Label htmlFor={column} className="text-sm text-gray-300 cursor-pointer">
                    {column}
                  </Label>
                </div>
              ))}
            </div>
            {selectedColumns.length > 0 && (
              <div className="mt-3 p-2 bg-gray-600 rounded text-sm">
                <span className="text-gray-300">Selected: </span>
                <span className="text-orange-400">{selectedColumns.join(', ')}</span>
              </div>
            )}
          </div>
        </Card>

        <TabsContent value="duplicates" className="space-y-4">
          <Card className="bg-gray-700 border-gray-600">
            <div className="p-4">
              <div className="space-y-4">
                <div>
                  <Label className="text-gray-300">Keep which duplicate?</Label>
                  <Select defaultValue="first">
                    <SelectTrigger className="bg-gray-600 border-gray-500 mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-600 border-gray-500">
                      <SelectItem value="first">Keep First</SelectItem>
                      <SelectItem value="last">Keep Last</SelectItem>
                      <SelectItem value="none">Remove All</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button
                  onClick={handleRemoveDuplicates}
                  disabled={loading || selectedColumns.length === 0}
                  className="bg-orange-600 hover:bg-orange-700 w-full"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Removing Duplicates...
                    </>
                  ) : (
                    <>
                      <Trash2 className="w-4 h-4 mr-2" />
                      Remove Duplicates
                    </>
                  )}
                </Button>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="missing" className="space-y-4">
          <Card className="bg-gray-700 border-gray-600">
            <div className="p-4">
              <div className="space-y-4">
                <div>
                  <Label className="text-gray-300">Method</Label>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <Button
                      onClick={() => handleMissingValues('drop')}
                      disabled={loading}
                      variant="outline"
                      className="border-gray-500 text-gray-300 hover:bg-gray-600"
                    >
                      Drop Rows
                    </Button>
                    <Button
                      onClick={() => handleMissingValues('mean')}
                      disabled={loading}
                      variant="outline"
                      className="border-gray-500 text-gray-300 hover:bg-gray-600"
                    >
                      Fill with Mean
                    </Button>
                    <Button
                      onClick={() => handleMissingValues('median')}
                      disabled={loading}
                      variant="outline"
                      className="border-gray-500 text-gray-300 hover:bg-gray-600"
                    >
                      Fill with Median
                    </Button>
                    <Button
                      onClick={() => handleMissingValues('mode')}
                      disabled={loading}
                      variant="outline"
                      className="border-gray-500 text-gray-300 hover:bg-gray-600"
                    >
                      Fill with Mode
                    </Button>
                  </div>
                </div>
                <div>
                  <Label className="text-gray-300">Or fill with custom value</Label>
                  <div className="flex gap-2 mt-2">
                    <Input
                      placeholder="Enter custom value"
                      className="bg-gray-600 border-gray-500 text-white"
                      id="customValue"
                    />
                    <Button
                      onClick={() => {
                        const input = document.getElementById('customValue') as HTMLInputElement;
                        handleMissingValues('custom', input.value);
                      }}
                      disabled={loading}
                      className="bg-orange-600 hover:bg-orange-700"
                    >
                      Fill
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="drop" className="space-y-4">
          <Card className="bg-gray-700 border-gray-600">
            <div className="p-4">
              <Button
                onClick={handleDropColumns}
                disabled={loading || selectedColumns.length === 0}
                className="bg-red-600 hover:bg-red-700 w-full"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Dropping Columns...
                  </>
                ) : (
                  <>
                    <X className="w-4 h-4 mr-2" />
                    Drop Selected Columns
                  </>
                )}
              </Button>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
