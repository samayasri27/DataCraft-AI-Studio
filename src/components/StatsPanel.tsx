
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Database, AlertTriangle, Copy, HardDrive } from "lucide-react";

interface StatsPanelProps {
  stats: {
    rows: number;
    columns: number;
    missingValues: number;
    missingPercentage: number;
    duplicateRows: number;
    memoryUsage: string;
  };
}

export const StatsPanel = ({ stats }: StatsPanelProps) => {
  return (
    <Card className="bg-gray-800 border-gray-700 sticky top-4">
      <div className="p-4">
        <div className="flex items-center gap-2 mb-4">
          <Database className="w-4 h-4 text-blue-400" />
          <h3 className="font-semibold text-blue-400 text-sm">Dataset Stats</h3>
        </div>
        
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-xs text-gray-400">Rows:</span>
            <Badge variant="outline" className="bg-blue-900/20 border-blue-700 text-blue-400 text-xs">
              {stats.rows.toLocaleString()}
            </Badge>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-xs text-gray-400">Columns:</span>
            <Badge variant="outline" className="bg-green-900/20 border-green-700 text-green-400 text-xs">
              {stats.columns}
            </Badge>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-xs text-gray-400 flex items-center gap-1">
              <AlertTriangle className="w-3 h-3" />
              Missing:
            </span>
            <div className="flex flex-col items-end gap-1">
              <Badge 
                variant="outline" 
                className={`text-xs ${
                  stats.missingPercentage > 30 
                    ? 'bg-red-900/20 border-red-700 text-red-400' 
                    : 'bg-yellow-900/20 border-yellow-700 text-yellow-400'
                }`}
              >
                {stats.missingValues.toLocaleString()}
              </Badge>
              <span className="text-xs text-gray-500">
                ({stats.missingPercentage.toFixed(1)}%)
              </span>
            </div>
          </div>
          
          {stats.duplicateRows > 0 && (
            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-400 flex items-center gap-1">
                <Copy className="w-3 h-3" />
                Duplicates:
              </span>
              <Badge variant="outline" className="bg-orange-900/20 border-orange-700 text-orange-400 text-xs">
                {stats.duplicateRows}
              </Badge>
            </div>
          )}
          
          <div className="flex justify-between items-center">
            <span className="text-xs text-gray-400 flex items-center gap-1">
              <HardDrive className="w-3 h-3" />
              Memory:
            </span>
            <Badge variant="outline" className="bg-purple-900/20 border-purple-700 text-purple-400 text-xs">
              {stats.memoryUsage}
            </Badge>
          </div>
        </div>
      </div>
    </Card>
  );
};
