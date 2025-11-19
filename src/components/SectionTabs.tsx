import { Section } from "@/types";
import { Button } from "@/components/ui/button";
import { Plus, Lock, Trash2, Edit2 } from "lucide-react";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface SectionTabsProps {
  sections: Section[];
  activeSection: string | null;
  onSectionClick: (sectionId: string) => void;
  onAddSection: () => void;
  onLockSection: (sectionId: string) => void;
  onUnlockSection: (sectionId: string) => void;
  onRenameSection: (sectionId: string) => void;
  onDeleteSection: (sectionId: string) => void;
}

export const SectionTabs = ({
  sections,
  activeSection,
  onSectionClick,
  onAddSection,
  onLockSection,
  onUnlockSection,
  onRenameSection,
  onDeleteSection,
}: SectionTabsProps) => {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b bg-background px-4 py-3">
      {sections.map((section) => (
        <div key={section.id} className="flex items-center gap-1">
          <Button
            variant={activeSection === section.id ? "default" : "ghost"}
            className="flex items-center gap-2 shrink-0"
            onClick={() => onSectionClick(section.id)}
          >
            {section.isLocked && <Lock className="h-3 w-3" />}
            {section.name}
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button size="icon" variant="ghost" className="h-8 w-8 shrink-0">
                <Edit2 className="h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => onRenameSection(section.id)}>
                <Edit2 className="h-4 w-4 mr-2" />
                Rename
              </DropdownMenuItem>
              {section.isLocked ? (
                <DropdownMenuItem onClick={() => onUnlockSection(section.id)}>
                  <Lock className="h-4 w-4 mr-2" />
                  Unlock Section
                </DropdownMenuItem>
              ) : (
                <DropdownMenuItem onClick={() => onLockSection(section.id)}>
                  <Lock className="h-4 w-4 mr-2" />
                  Lock Section
                </DropdownMenuItem>
              )}
              <DropdownMenuItem
                onClick={() => {
                  if (section.isLocked) {
                    toast.error("Unlock section before deleting");
                  } else {
                    onDeleteSection(section.id);
                  }
                }}
                className="text-destructive"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      ))}
      <Button onClick={onAddSection} size="icon" variant="ghost" className="shrink-0">
        <Plus className="h-4 w-4" />
      </Button>
    </div>
  );
};
