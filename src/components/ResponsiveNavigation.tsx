
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Menu, 
  Wrench, 
  Calculator, 
  Merge, 
  BarChart3, 
  Brain, 
  Download, 
  Microscope 
} from "lucide-react";

interface ResponsiveNavigationProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

export const ResponsiveNavigation = ({ activeSection, onSectionChange }: ResponsiveNavigationProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const sections = [
    { id: 'engineer', label: 'Engineer', icon: Calculator, color: 'blue' },
    { id: 'transform', label: 'Transform', icon: Wrench, color: 'orange' },
    { id: 'visualize', label: 'Visualize', icon: BarChart3, color: 'purple' },
    { id: 'ai', label: 'Analytics', icon: Brain, color: 'cyan' },
    { id: 'ml', label: 'ML Studio', icon: Microscope, color: 'green' },
    { id: 'export', label: 'Export', icon: Download, color: 'pink' },
  ];

  const handleSectionChange = (value: string) => {
    onSectionChange(value);
    setIsOpen(false);
  };

  return (
    <>
      {/* Desktop Navigation */}
      <div className="hidden lg:block">
        <Tabs value={activeSection} onValueChange={onSectionChange} className="w-full">
          <TabsList className="grid w-full grid-cols-6 bg-gray-700 mb-6">
            {sections.map((section) => (
              <TabsTrigger 
                key={section.id}
                value={section.id} 
                className={`flex items-center gap-2 data-[state=active]:bg-${section.color}-600`}
              >
                <section.icon className="w-4 h-4" />
                <span>{section.label}</span>
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {/* Mobile Navigation */}
      <div className="lg:hidden mb-6">
        {/* Current Section Display */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            {(() => {
              const currentSection = sections.find(s => s.id === activeSection);
              return currentSection ? (
                <>
                  <currentSection.icon className="w-5 h-5 text-blue-400" />
                  <span className="font-semibold text-gray-200">{currentSection.label}</span>
                </>
              ) : null;
            })()}
          </div>

          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="sm" className="border-gray-600">
                <Menu className="w-4 h-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-gray-900 border-gray-700">
              <div className="space-y-2 mt-6">
                <h3 className="text-lg font-semibold text-gray-200 mb-4">Navigation</h3>
                {sections.map((section) => (
                  <Button
                    key={section.id}
                    variant={activeSection === section.id ? "default" : "ghost"}
                    onClick={() => handleSectionChange(section.id)}
                    className="w-full justify-start gap-3 h-12"
                  >
                    <section.icon className="w-5 h-5" />
                    {section.label}
                  </Button>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Tab Pills for Quick Access */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {sections.map((section) => (
            <Button
              key={section.id}
              variant={activeSection === section.id ? "default" : "outline"}
              size="sm"
              onClick={() => onSectionChange(section.id)}
              className="flex items-center gap-2 whitespace-nowrap"
            >
              <section.icon className="w-4 h-4" />
              <span className="hidden sm:inline">{section.label}</span>
            </Button>
          ))}
        </div>
      </div>
    </>
  );
};
