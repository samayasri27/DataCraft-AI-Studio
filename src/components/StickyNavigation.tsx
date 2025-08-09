
import { Button } from "@/components/ui/button";
import { Upload, Wrench, Calculator, Merge, BarChart3, Brain } from "lucide-react";

interface StickyNavigationProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
  datasetUploaded: boolean;
}

export const StickyNavigation = ({ activeSection, onSectionChange, datasetUploaded }: StickyNavigationProps) => {
  const sections = [
    { id: 'upload', label: 'Upload', icon: Upload, disabled: false },
    { id: 'cleaning', label: 'Clean', icon: Wrench, disabled: !datasetUploaded },
    { id: 'feature', label: 'Engineer', icon: Calculator, disabled: !datasetUploaded },
    { id: 'operations', label: 'Transform', icon: Merge, disabled: !datasetUploaded },
    { id: 'visualize', label: 'Visualize', icon: BarChart3, disabled: !datasetUploaded },
    { id: 'ai', label: 'AI', icon: Brain, disabled: !datasetUploaded },
  ];

  return (
    <div className="sticky top-0 z-50 bg-gray-950/95 backdrop-blur-sm border-b border-gray-800">
      <div className="container mx-auto px-6 py-2">
        <div className="flex items-center gap-2 overflow-x-auto">
          <span className="text-sm text-gray-400 mr-4 whitespace-nowrap hidden sm:block">
            Quick Navigation:
          </span>
          {sections.map((section) => (
            <Button
              key={section.id}
              variant={activeSection === section.id ? "default" : "ghost"}
              size="sm"
              onClick={() => onSectionChange(section.id)}
              disabled={section.disabled}
              className={`flex items-center gap-2 whitespace-nowrap ${
                activeSection === section.id
                  ? 'bg-purple-600 hover:bg-purple-700'
                  : 'text-gray-300 hover:bg-gray-800'
              }`}
            >
              <section.icon className="w-4 h-4" />
              <span className="hidden sm:inline">{section.label}</span>
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};
