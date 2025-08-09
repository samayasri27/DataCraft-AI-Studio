
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Database, Columns, FileType } from "lucide-react";

interface DataInfoProps {
  info: {
    shape: [number, number];
    columns: string[];
    dtypes: Record<string, string>;
  };
}

export const DataInfo = ({ info }: DataInfoProps) => {
  const getTypeColor = (dtype: string) => {
    if (dtype.includes('int') || dtype.includes('float')) return 'bg-blue-600';
    if (dtype.includes('object') || dtype.includes('string')) return 'bg-green-600';
    if (dtype.includes('bool')) return 'bg-yellow-600';
    if (dtype.includes('datetime') || dtype.includes('date')) return 'bg-purple-600';
    return 'bg-gray-600';
  };

  const getTypeIcon = (dtype: string) => {
    if (dtype.includes('int') || dtype.includes('float')) return '123';
    if (dtype.includes('object') || dtype.includes('string')) return 'Aa';
    if (dtype.includes('bool')) return 'T/F';
    if (dtype.includes('datetime') || dtype.includes('date')) return '📅';
    return '?';
  };

  return (
    <div className="grid md:grid-cols-2 gap-6">
      {/* Dataset Shape */}
      <Card className="bg-gray-700 border-gray-600">
        <div className="p-4">
          <div className="flex items-center gap-3 mb-4">
            <Database className="w-5 h-5 text-green-400" />
            <h3 className="font-semibold text-green-400">Dataset Shape</h3>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-300">Rows:</span>
              <Badge variant="outline" className="bg-green-900/20 border-green-700 text-green-400">
                {info.shape[0].toLocaleString()}
              </Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-300">Columns:</span>
              <Badge variant="outline" className="bg-blue-900/20 border-blue-700 text-blue-400">
                {info.shape[1]}
              </Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-300">Total Cells:</span>
              <Badge variant="outline" className="bg-purple-900/20 border-purple-700 text-purple-400">
                {(info.shape[0] * info.shape[1]).toLocaleString()}
              </Badge>
            </div>
          </div>
        </div>
      </Card>

      {/* Column Data Types */}
      <Card className="bg-gray-700 border-gray-600">
        <div className="p-4">
          <div className="flex items-center gap-3 mb-4">
            <FileType className="w-5 h-5 text-blue-400" />
            <h3 className="font-semibold text-blue-400">Data Types</h3>
          </div>
          <div className="max-h-64 overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-gray-600">
                  <TableHead className="text-gray-300">Column</TableHead>
                  <TableHead className="text-gray-300">Type</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {info.columns.map((column, index) => (
                  <TableRow key={index} className="border-gray-600">
                    <TableCell className="text-gray-200 font-medium">
                      <div className="flex items-center gap-2">
                        <Columns className="w-4 h-4 text-gray-400" />
                        {column}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        className={`${getTypeColor(info.dtypes[column] || 'unknown')} text-white text-xs`}
                      >
                        <span className="mr-1">{getTypeIcon(info.dtypes[column] || 'unknown')}</span>
                        {info.dtypes[column] || 'unknown'}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </Card>
    </div>
  );
};
