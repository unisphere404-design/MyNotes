import { MoreVertical, Lock, Unlock, Download, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface NoteMenuProps {
  isLocked: boolean;
  onLock: () => void;
  onUnlock: () => void;
  onExportPDF: () => void;
  onFind: () => void;
}

export const NoteMenu = ({
  isLocked,
  onLock,
  onUnlock,
  onExportPDF,
  onFind,
}: NoteMenuProps) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button size="icon" variant="ghost">
          <MoreVertical className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={onFind}>
          <Search className="h-4 w-4 mr-2" />
          Find in Note
        </DropdownMenuItem>
        <DropdownMenuItem onClick={onExportPDF}>
          <Download className="h-4 w-4 mr-2" />
          Export as PDF
        </DropdownMenuItem>
        {isLocked ? (
          <DropdownMenuItem onClick={onUnlock}>
            <Unlock className="h-4 w-4 mr-2" />
            Unlock Note
          </DropdownMenuItem>
        ) : (
          <DropdownMenuItem onClick={onLock}>
            <Lock className="h-4 w-4 mr-2" />
            Lock Note
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
