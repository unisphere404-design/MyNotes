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
    const text = html.replace(/<[^>]*>/g, "").slice(0, 120);
    return text || "Empty note";
  };

  return (
    <Card
      className="p-5 hover:shadow-lg transition-all duration-300 cursor-pointer group relative bg-gradient-card border-border/50 hover:border-primary/30 animate-scale-in overflow-hidden"
      onClick={onClick}
    >
      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1 z-10">
        <Button
          size="icon"
          variant="ghost"
          onClick={(e) => {
            e.stopPropagation();
            onToggleLock();
          }}
          className="h-8 w-8 hover:bg-background/80"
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
          className="h-8 w-8 text-destructive hover:text-destructive hover:bg-background/80"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow">
          {note.isLocked ? (
            <Lock className="h-5 w-5 text-white" />
          ) : (
            <FileText className="h-5 w-5 text-white" />
          )}
        </div>

        <div className="flex-1 min-w-0 space-y-2.5">
          <h3 className="font-semibold text-foreground truncate text-base group-hover:text-primary transition-colors">
            {note.title}
          </h3>
          {!note.isLocked && (
            <p className="text-sm text-muted-foreground line-clamp-2">
              {getPreview(note.content)}
            </p>
          )}
          {note.isLocked && (
            <p className="text-sm text-muted-foreground italic flex items-center gap-2">
              <Lock className="h-3 w-3" />
              Locked - Click to unlock
            </p>
          )}
          {note.tags.length > 0 && (
            <div className="flex gap-1.5 flex-wrap">
              {note.tags.slice(0, 3).map((tag) => (
                <Badge key={tag} variant="secondary" className="text-xs rounded-full px-2 py-0.5">
                  <Tag className="h-3 w-3 mr-1" />
                  {tag}
                </Badge>
              ))}
              {note.tags.length > 3 && (
                <Badge variant="secondary" className="text-xs rounded-full px-2 py-0.5">
                  +{note.tags.length - 3}
                </Badge>
              )}
            </div>
          )}
          <p className="text-xs text-muted-foreground">
            {new Date(note.updatedAt).toLocaleDateString('en-US', { 
              month: 'short', 
              day: 'numeric', 
              year: 'numeric' 
            })}
          </p>
        </div>
      </div>
    </Card>
  );
};
