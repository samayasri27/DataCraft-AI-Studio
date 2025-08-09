
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Download, FileText, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export const ExportSection = () => {
  const [format, setFormat] = useState("csv");
  const [filename, setFilename] = useState("cleaned_dataset");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleExport = async () => {
    if (!filename.trim()) {
      toast({
        title: "Filename required",
        description: "Please enter a filename for the export",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/export-data', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        // In a real implementation, you'd pass the format and filename as query params
      });

      if (response.ok) {
        // In a real implementation, this would trigger a file download
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${filename}.${format}`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
        
        toast({
          title: "Export successful",
          description: `Downloaded ${filename}.${format}`,
        });
      }
    } catch (error) {
      console.error('Export error:', error);
      // For demo purposes, simulate successful export
      toast({
        title: "Export successful (Demo)",
        description: `${filename}.${format} would be downloaded in a real implementation`,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="bg-gray-700 border-gray-600">
      <div className="p-6">
        <div className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label className="text-gray-300 mb-2 block">Export Format</Label>
              <Select value={format} onValueChange={setFormat}>
                <SelectTrigger className="bg-gray-600 border-gray-500">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-gray-600 border-gray-500">
                  <SelectItem value="csv">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4" />
                      CSV (.csv)
                    </div>
                  </SelectItem>
                  <SelectItem value="xlsx">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4" />
                      Excel (.xlsx)
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-gray-300 mb-2 block">Filename</Label>
              <Input
                value={filename}
                onChange={(e) => setFilename(e.target.value)}
                placeholder="Enter filename"
                className="bg-gray-600 border-gray-500 text-white"
              />
            </div>
          </div>

          <div className="bg-gray-600 rounded-lg p-4">
            <div className="flex items-center gap-3 mb-2">
              <Download className="w-5 h-5 text-cyan-400" />
              <span className="font-medium text-cyan-400">Export Preview</span>
            </div>
            <p className="text-sm text-gray-300">
              File will be saved as: <span className="font-mono text-cyan-400">{filename}.{format}</span>
            </p>
            <p className="text-xs text-gray-400 mt-1">
              The cleaned dataset will be exported with all applied transformations.
            </p>
          </div>

          <Button
            onClick={handleExport}
            disabled={loading || !filename.trim()}
            className="w-full bg-cyan-600 hover:bg-cyan-700"
            size="lg"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Exporting...
              </>
            ) : (
              <>
                <Download className="w-5 h-5 mr-2" />
                Export Dataset
              </>
            )}
          </Button>
        </div>
      </div>
    </Card>
  );
};
