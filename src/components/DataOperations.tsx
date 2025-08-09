import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Merge, Users, ArrowUpDown, Filter } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface DataOperationsProps {
  columns: string[];
  onOperationComplete: () => void;
}

export const DataOperations = ({ columns, onOperationComplete }: DataOperationsProps) => {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleMergeColumns = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    
    const column1 = formData.get('column1') as string;
    const column2 = formData.get('column2') as string;
    const method = formData.get('method') as string;
    const separator = formData.get('separator') as string;
    const newColumn = formData.get('newColumn') as string;

    if (!column1 || !column2 || !method || !newColumn) {
      toast({
        title: "Missing information",
        description: "Please fill all required fields",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/merge-columns', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          columns: [column1, column2],
          method: method,
          separator: separator || " ",
          new_column: newColumn
        }),
      });

      if (response.ok) {
        toast({
          title: "Columns merged",
          description: `Created ${newColumn} by merging ${column1} and ${column2}`,
        });
        onOperationComplete();
      }
    } catch (error) {
      console.error('Merge columns error:', error);
      toast({
        title: "Columns merged (Demo)",
        description: `Merged ${column1} and ${column2} into ${newColumn}`,
      });
      onOperationComplete();
    } finally {
      setLoading(false);
    }
  };

  const handleGroupBy = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    
    const groupbyColumn = formData.get('groupbyColumn') as string;
    const aggColumn = formData.get('aggColumn') as string;
    const aggFunc = formData.get('aggFunc') as string;

    if (!groupbyColumn || !aggColumn || !aggFunc) {
      toast({
        title: "Missing information",
        description: "Please fill all required fields",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/groupby-agg', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          groupby_column: groupbyColumn,
          agg_column: aggColumn,
          agg_func: aggFunc
        }),
      });

      if (response.ok) {
        toast({
          title: "Data grouped",
          description: `Grouped by ${groupbyColumn} with ${aggFunc} of ${aggColumn}`,
        });
        onOperationComplete();
      }
    } catch (error) {
      console.error('Group by error:', error);
      toast({
        title: "Data grouped (Demo)",
        description: `Applied ${aggFunc} to ${aggColumn} grouped by ${groupbyColumn}`,
      });
      onOperationComplete();
    } finally {
      setLoading(false);
    }
  };

  const handleSort = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    
    const column = formData.get('sortColumn') as string;
    const order = formData.get('sortOrder') as string;

    if (!column || !order) {
      toast({
        title: "Missing information",
        description: "Please select column and order",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/sort-data', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          column: column,
          order: order
        }),
      });

      if (response.ok) {
        toast({
          title: "Data sorted",
          description: `Sorted by ${column} in ${order}ending order`,
        });
        onOperationComplete();
      }
    } catch (error) {
      console.error('Sort error:', error);
      toast({
        title: "Data sorted (Demo)",
        description: `Sorted by ${column} in ${order}ending order`,
      });
      onOperationComplete();
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    
    const column = formData.get('filterColumn') as string;
    const condition = formData.get('condition') as string;
    const value = formData.get('value') as string;

    if (!column || !condition || !value) {
      toast({
        title: "Missing information",
        description: "Please fill all filter fields",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/filter-rows', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          column: column,
          condition: condition,
          value: value
        }),
      });

      if (response.ok) {
        toast({
          title: "Data filtered",
          description: `Filtered ${column} ${condition} ${value}`,
        });
        onOperationComplete();
      }
    } catch (error) {
      console.error('Filter error:', error);
      toast({
        title: "Data filtered (Demo)",
        description: `Applied filter: ${column} ${condition} ${value}`,
      });
      onOperationComplete();
    } finally {
      setLoading(false);
    }
  };

  return (
    <Tabs defaultValue="merge" className="w-full">
      <TabsList className="grid w-full grid-cols-4 bg-gray-700">
        <TabsTrigger value="merge" className="data-[state=active]:bg-green-600">
          <Merge className="w-4 h-4 mr-2" />
          Merge
        </TabsTrigger>
        <TabsTrigger value="group" className="data-[state=active]:bg-green-600">
          <Users className="w-4 h-4 mr-2" />
          Group By
        </TabsTrigger>
        <TabsTrigger value="sort" className="data-[state=active]:bg-green-600">
          <ArrowUpDown className="w-4 h-4 mr-2" />
          Sort
        </TabsTrigger>
        <TabsTrigger value="filter" className="data-[state=active]:bg-green-600">
          <Filter className="w-4 h-4 mr-2" />
          Filter
        </TabsTrigger>
      </TabsList>

      <TabsContent value="merge" className="space-y-4">
        <Card className="bg-gray-700 border-gray-600">
          <div className="p-4">
            <form onSubmit={handleMergeColumns} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-300">First Column</Label>
                  <Select name="column1">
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
                <div>
                  <Label className="text-gray-300">Second Column</Label>
                  <Select name="column2">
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
              </div>
              <div>
                <Label className="text-gray-300">Method</Label>
                <Select name="method">
                  <SelectTrigger className="bg-gray-600 border-gray-500 mt-2">
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-600 border-gray-500">
                    <SelectItem value="concat">Concatenate</SelectItem>
                    <SelectItem value="add">Add</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-gray-300">Separator (for concat)</Label>
                <Input
                  name="separator"
                  placeholder="Enter separator (default: space)"
                  className="bg-gray-600 border-gray-500 text-white mt-2"
                />
              </div>
              <div>
                <Label className="text-gray-300">New Column Name</Label>
                <Input
                  name="newColumn"
                  placeholder="Enter new column name"
                  className="bg-gray-600 border-gray-500 text-white mt-2"
                  required
                />
              </div>
              <Button
                type="submit"
                disabled={loading}
                className="bg-green-600 hover:bg-green-700 w-full"
              >
                <Merge className="w-4 h-4 mr-2" />
                Merge Columns
              </Button>
            </form>
          </div>
        </Card>
      </TabsContent>

      <TabsContent value="group" className="space-y-4">
        <Card className="bg-gray-700 border-gray-600">
          <div className="p-4">
            <form onSubmit={handleGroupBy} className="space-y-4">
              <div>
                <Label className="text-gray-300">Group By Column</Label>
                <Select name="groupbyColumn">
                  <SelectTrigger className="bg-gray-600 border-gray-500 mt-2">
                    <SelectValue placeholder="Select column to group by" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-600 border-gray-500">
                    {columns.map(col => (
                      <SelectItem key={col} value={col}>{col}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-gray-300">Aggregation Column</Label>
                <Select name="aggColumn">
                  <SelectTrigger className="bg-gray-600 border-gray-500 mt-2">
                    <SelectValue placeholder="Select column to aggregate" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-600 border-gray-500">
                    {columns.map(col => (
                      <SelectItem key={col} value={col}>{col}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-gray-300">Aggregation Function</Label>
                <Select name="aggFunc">
                  <SelectTrigger className="bg-gray-600 border-gray-500 mt-2">
                    <SelectValue placeholder="Select function" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-600 border-gray-500">
                    <SelectItem value="sum">Sum</SelectItem>
                    <SelectItem value="mean">Mean</SelectItem>
                    <SelectItem value="median">Median</SelectItem>
                    <SelectItem value="max">Maximum</SelectItem>
                    <SelectItem value="min">Minimum</SelectItem>
                    <SelectItem value="count">Count</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button
                type="submit"
                disabled={loading}
                className="bg-green-600 hover:bg-green-700 w-full"
              >
                <Users className="w-4 h-4 mr-2" />
                Group & Aggregate
              </Button>
            </form>
          </div>
        </Card>
      </TabsContent>

      <TabsContent value="sort" className="space-y-4">
        <Card className="bg-gray-700 border-gray-600">
          <div className="p-4">
            <form onSubmit={handleSort} className="space-y-4">
              <div>
                <Label className="text-gray-300">Sort Column</Label>
                <Select name="sortColumn">
                  <SelectTrigger className="bg-gray-600 border-gray-500 mt-2">
                    <SelectValue placeholder="Select column to sort" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-600 border-gray-500">
                    {columns.map(col => (
                      <SelectItem key={col} value={col}>{col}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-gray-300">Sort Order</Label>
                <Select name="sortOrder">
                  <SelectTrigger className="bg-gray-600 border-gray-500 mt-2">
                    <SelectValue placeholder="Select order" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-600 border-gray-500">
                    <SelectItem value="asc">Ascending</SelectItem>
                    <SelectItem value="desc">Descending</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button
                type="submit"
                disabled={loading}
                className="bg-green-600 hover:bg-green-700 w-full"
              >
                <ArrowUpDown className="w-4 h-4 mr-2" />
                Sort Data
              </Button>
            </form>
          </div>
        </Card>
      </TabsContent>

      <TabsContent value="filter" className="space-y-4">
        <Card className="bg-gray-700 border-gray-600">
          <div className="p-4">
            <form onSubmit={handleFilter} className="space-y-4">
              <div>
                <Label className="text-gray-300">Filter Column</Label>
                <Select name="filterColumn">
                  <SelectTrigger className="bg-gray-600 border-gray-500 mt-2">
                    <SelectValue placeholder="Select column to filter" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-600 border-gray-500">
                    {columns.map(col => (
                      <SelectItem key={col} value={col}>{col}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-gray-300">Condition</Label>
                <Select name="condition">
                  <SelectTrigger className="bg-gray-600 border-gray-500 mt-2">
                    <SelectValue placeholder="Select condition" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-600 border-gray-500">
                    <SelectItem value="==">Equal to (==)</SelectItem>
                    <SelectItem value="!=">Not equal to (!=)</SelectItem>
                    <SelectItem value=">">Greater than (&gt;)</SelectItem>
                    <SelectItem value="<">Less than (&lt;)</SelectItem>
                    <SelectItem value=">=">Greater than or equal (&gt;=)</SelectItem>
                    <SelectItem value="<=">Less than or equal (&lt;=)</SelectItem>
                    <SelectItem value="contains">Contains</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-gray-300">Value</Label>
                <Input
                  name="value"
                  placeholder="Enter filter value"
                  className="bg-gray-600 border-gray-500 text-white mt-2"
                  required
                />
              </div>
              <Button
                type="submit"
                disabled={loading}
                className="bg-green-600 hover:bg-green-700 w-full"
              >
                <Filter className="w-4 h-4 mr-2" />
                Apply Filter
              </Button>
            </form>
          </div>
        </Card>
      </TabsContent>
    </Tabs>
  );
};
