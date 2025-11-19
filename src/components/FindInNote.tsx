import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { X, ChevronUp, ChevronDown } from "lucide-react";

interface FindInNoteProps {
  content: string;
  onClose: () => void;
  onHighlight: (query: string, currentIndex: number) => void;
}

export const FindInNote = ({ content, onClose, onHighlight }: FindInNoteProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [matches, setMatches] = useState<number>(0);
  const [currentMatch, setCurrentMatch] = useState<number>(0);

  useEffect(() => {
    if (searchQuery.trim()) {
      const text = content.replace(/<[^>]*>/g, "");
      const query = searchQuery.toLowerCase();
      const occurrences = text.toLowerCase().split(query).length - 1;
      setMatches(occurrences);
      setCurrentMatch(occurrences > 0 ? 1 : 0);
      onHighlight(searchQuery, 0);
    } else {
      setMatches(0);
      setCurrentMatch(0);
      onHighlight("", -1);
    }
  }, [searchQuery, content]);

  const handleNext = () => {
    if (currentMatch < matches) {
      const newIndex = currentMatch;
      setCurrentMatch(currentMatch + 1);
      onHighlight(searchQuery, newIndex);
    }
  };

  const handlePrevious = () => {
    if (currentMatch > 1) {
      const newIndex = currentMatch - 2;
      setCurrentMatch(currentMatch - 1);
      onHighlight(searchQuery, newIndex);
    }
  };

  return (
    <div className="flex items-center gap-2 bg-muted/50 p-2 rounded-lg border">
      <Input
        placeholder="Find in note..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="h-8"
        autoFocus
      />
      {matches > 0 && (
        <div className="flex items-center gap-1">
          <span className="text-xs text-muted-foreground whitespace-nowrap">
            {currentMatch}/{matches}
          </span>
          <Button
            size="icon"
            variant="ghost"
            className="h-8 w-8"
            onClick={handlePrevious}
            disabled={currentMatch <= 1}
          >
            <ChevronUp className="h-4 w-4" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            className="h-8 w-8"
            onClick={handleNext}
            disabled={currentMatch >= matches}
          >
            <ChevronDown className="h-4 w-4" />
          </Button>
        </div>
      )}
      <Button size="icon" variant="ghost" className="h-8 w-8" onClick={onClose}>
        <X className="h-4 w-4" />
      </Button>
    </div>
  );
};
