import { Note } from "@/types";
import { Card } from "@/components/ui/card";
import { Lock, Trash2, FileText, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface NoteCardProps {
  note: Note;
  onClick: () => void;
  onDelete: () => void;
  onToggleLock: () => void;
}

export const NoteCard = ({ note, onClick, onDelete, onToggleLock }: NoteCardProps) => {
  const getPreview = (html: string) => {
    return html;
  };

  return (
    <Card
      className="p-4 hover:shadow-md transition-all cursor-pointer group relative"
      onClick={onClick}
    >
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
        <Button
          size="icon"
          variant="ghost"
          onClick={(e) => {
            e.stopPropagation();
            onToggleLock();
          }}
          className="h-8 w-8"
        >
          {note.isLocked ? <Lock className="h-4 w-4" /> : <Lock className="h-4 w-4 opacity-50" />}
        </Button>
        <Button
          size="icon"
          variant="ghost"
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className="h-8 w-8 text-destructive hover:text-destructive"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
          {note.isLocked ? (
            <Lock className="h-5 w-5 text-primary" />
          ) : (
            <FileText className="h-5 w-5 text-primary" />
          )}
        </div>

        <div className="flex-1 min-w-0 space-y-2">
          <h3 className="font-semibold text-foreground truncate">{note.title}</h3>
          {!note.isLocked && (
            <div
              className="text-sm text-muted-foreground line-clamp-2"
              dangerouslySetInnerHTML={{ __html: getPreview(note.content) }}
            />
          )}
          {note.tags.length > 0 && (
            <div className="flex gap-1 flex-wrap">
              {note.tags.slice(0, 3).map((tag) => (
                <Badge key={tag} variant="secondary" className="text-xs">
                  <Tag className="h-3 w-3 mr-1" />
                  {tag}
                </Badge>
              ))}
            </div>
          )}
          <p className="text-xs text-muted-foreground">
            {new Date(note.updatedAt).toLocaleDateString()}
          </p>
        </div>
      </div>
    </Card>
  );
};
