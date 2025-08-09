
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertTriangle, CheckCircle, X, Wrench } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ValidationIssue {
  id: string;
  type: 'warning' | 'error';
  column?: string;
  message: string;
  severity: 'low' | 'medium' | 'high';
  autoFixable: boolean;
}

interface DataValidationProps {
  issues: ValidationIssue[];
  onFixIssue: (issueId: string) => void;
  onFixAll: () => void;
  onDismiss: (issueId: string) => void;
}

export const DataValidation = ({ issues, onFixIssue, onFixAll, onDismiss }: DataValidationProps) => {
  const [dismissed, setDismissed] = useState<Set<string>>(new Set());
  const { toast } = useToast();

  const visibleIssues = issues.filter(issue => !dismissed.has(issue.id));
  const fixableIssues = visibleIssues.filter(issue => issue.autoFixable);

  const handleDismiss = (issueId: string) => {
    setDismissed(prev => new Set([...prev, issueId]));
    onDismiss(issueId);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-900/20 border-red-700 text-red-400';
      case 'medium': return 'bg-yellow-900/20 border-yellow-700 text-yellow-400';
      default: return 'bg-blue-900/20 border-blue-700 text-blue-400';
    }
  };

  if (visibleIssues.length === 0) {
    return (
      <Alert className="bg-green-900/20 border-green-700">
        <CheckCircle className="h-4 w-4 text-green-400" />
        <AlertDescription className="text-green-400">
          No data quality issues detected. Your dataset looks good!
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="space-y-4">
      {/* Summary Alert */}
      <Alert className="bg-yellow-900/20 border-yellow-700">
        <AlertTriangle className="h-4 w-4 text-yellow-400" />
        <AlertDescription className="text-yellow-400 flex items-center justify-between">
          <span>
            {visibleIssues.length} data quality issue{visibleIssues.length !== 1 ? 's' : ''} detected
          </span>
          {fixableIssues.length > 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={onFixAll}
              className="border-yellow-600 text-yellow-400 hover:bg-yellow-900/30 h-7"
            >
              <Wrench className="w-3 h-3 mr-1" />
              Fix All ({fixableIssues.length})
            </Button>
          )}
        </AlertDescription>
      </Alert>

      {/* Individual Issues */}
      <Card className="bg-gray-800 border-gray-700">
        <div className="p-4">
          <h3 className="font-semibold text-orange-400 text-sm mb-3 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            Data Quality Issues
          </h3>
          
          <div className="space-y-3">
            {visibleIssues.map((issue) => (
              <div key={issue.id} className="flex items-start gap-3 p-3 bg-gray-700/50 rounded border border-gray-600">
                <AlertTriangle className={`w-4 h-4 mt-0.5 ${
                  issue.severity === 'high' ? 'text-red-400' :
                  issue.severity === 'medium' ? 'text-yellow-400' : 'text-blue-400'
                }`} />
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant="outline" className={getSeverityColor(issue.severity)}>
                      {issue.severity}
                    </Badge>
                    {issue.column && (
                      <Badge variant="outline" className="bg-gray-600 border-gray-500 text-gray-300 text-xs">
                        {issue.column}
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-gray-200">{issue.message}</p>
                </div>
                
                <div className="flex gap-1 shrink-0">
                  {issue.autoFixable && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onFixIssue(issue.id)}
                      className="border-green-600 text-green-400 hover:bg-green-900/30 h-7 text-xs"
                    >
                      <Wrench className="w-3 h-3 mr-1" />
                      Fix
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDismiss(issue.id)}
                    className="h-7 w-7 p-0 text-gray-400 hover:text-gray-300 hover:bg-gray-600"
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
};
