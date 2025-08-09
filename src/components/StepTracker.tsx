
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { History, Download, Trash2, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface DataStep {
  id: string;
  stepNumber: number;
  action: string;
  timestamp: string;
  details?: string;
}

interface StepTrackerProps {
  steps: DataStep[];
  onUndoStep: (stepId: string) => void;
  onClearHistory: () => void;
}

export const StepTracker = ({ steps, onUndoStep, onClearHistory }: StepTrackerProps) => {
  const { toast } = useToast();

  const exportLog = () => {
    const logData = steps.map(step => ({
      step: step.stepNumber,
      action: step.action,
      timestamp: step.timestamp,
      details: step.details
    }));
    
    const blob = new Blob([JSON.stringify(logData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `data-pipeline-log-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast({
      title: "Log exported",
      description: "Pipeline log has been downloaded",
    });
  };

  return (
    <Card className="bg-gray-800 border-gray-700">
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <History className="w-4 h-4 text-purple-400" />
            <h3 className="font-semibold text-purple-400 text-sm">Pipeline Steps</h3>
            <Badge variant="outline" className="bg-purple-900/20 border-purple-700 text-purple-400 text-xs">
              {steps.length}
            </Badge>
          </div>
          
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={exportLog}
              disabled={steps.length === 0}
              className="border-gray-600 text-gray-300 hover:bg-gray-700 h-7 text-xs"
            >
              <Download className="w-3 h-3 mr-1" />
              Export
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={onClearHistory}
              disabled={steps.length === 0}
              className="border-gray-600 text-gray-300 hover:bg-gray-700 h-7 text-xs"
            >
              <Trash2 className="w-3 h-3" />
            </Button>
          </div>
        </div>
        
        <ScrollArea className="h-48">
          {steps.length === 0 ? (
            <div className="text-center text-gray-500 text-xs py-8">
              No operations performed yet
            </div>
          ) : (
            <div className="space-y-2">
              {steps.map((step) => (
                <div key={step.id} className="flex items-start gap-3 p-2 bg-gray-700/50 rounded border border-gray-600">
                  <Badge variant="outline" className="bg-gray-600 border-gray-500 text-gray-300 text-xs shrink-0">
                    {step.stepNumber}
                  </Badge>
                  
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-200 break-words">{step.action}</p>
                    {step.details && (
                      <p className="text-xs text-gray-400 mt-1 break-words">{step.details}</p>
                    )}
                    <div className="flex items-center gap-1 mt-1">
                      <Clock className="w-3 h-3 text-gray-500" />
                      <span className="text-xs text-gray-500">{step.timestamp}</span>
                    </div>
                  </div>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onUndoStep(step.id)}
                    className="h-6 w-6 p-0 text-gray-400 hover:text-red-400 hover:bg-red-900/20 shrink-0"
                  >
                    <Trash2 className="w-3 h-3" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </div>
    </Card>
  );
};
