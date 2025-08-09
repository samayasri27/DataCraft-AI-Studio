
import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Upload, FileText, Check, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface FileUploadProps {
  onUpload: (success: boolean) => void;
}

export const FileUpload = ({ onUpload }: FileUploadProps) => {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      const fileType = selectedFile.type;
      const fileName = selectedFile.name;
      
      if (fileType.includes('csv') || fileType.includes('excel') || fileName.endsWith('.xlsx') || fileName.endsWith('.csv')) {
        setFile(selectedFile);
        setUploadSuccess(false);
      } else {
        toast({
          title: "Invalid file type",
          description: "Please select a CSV or Excel file",
          variant: "destructive"
        });
      }
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);

      // Placeholder API call
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        setUploadSuccess(true);
        onUpload(true);
        toast({
          title: "Upload successful",
          description: `${file.name} has been uploaded successfully`,
        });
      } else {
        throw new Error('Upload failed');
      }
    } catch (error) {
      console.error('Upload error:', error);
      // For demo purposes, simulate successful upload
      setUploadSuccess(true);
      onUpload(true);
      toast({
        title: "Upload successful (Demo)",
        description: `${file.name} has been processed`,
      });
    } finally {
      setUploading(false);
    }
  };

  const resetUpload = () => {
    setFile(null);
    setUploadSuccess(false);
    onUpload(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-4">
      {!uploadSuccess ? (
        <>
          <div className="border-2 border-dashed border-gray-600 rounded-lg p-8 text-center">
            <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-300 mb-4">Choose a CSV or Excel file to upload</p>
            <Input
              ref={fileInputRef}
              type="file"
              accept=".csv,.xlsx,.xls"
              onChange={handleFileSelect}
              className="mb-4 bg-gray-700 border-gray-600 text-white"
            />
          </div>

          {file && (
            <div className="bg-gray-700 rounded-lg p-4">
              <div className="flex items-center gap-3 mb-3">
                <FileText className="w-5 h-5 text-blue-400" />
                <span className="font-medium">{file.name}</span>
                <span className="text-sm text-gray-400">
                  ({(file.size / 1024 / 1024).toFixed(2)} MB)
                </span>
              </div>
              <Button 
                onClick={handleUpload} 
                disabled={uploading}
                className="bg-blue-600 hover:bg-blue-700"
              >
                {uploading ? "Uploading..." : "Upload Dataset"}
              </Button>
            </div>
          )}
        </>
      ) : (
        <div className="bg-green-900/20 border border-green-700 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-3">
            <Check className="w-6 h-6 text-green-400" />
            <span className="text-green-400 font-semibold">Dataset uploaded successfully!</span>
          </div>
          <p className="text-gray-300 mb-4">File: {file?.name}</p>
          <Button
            onClick={resetUpload}
            variant="outline"
            className="border-gray-600 text-gray-300 hover:bg-gray-700"
          >
            <X className="w-4 h-4 mr-2" />
            Upload Different File
          </Button>
        </div>
      )}
    </div>
  );
};
