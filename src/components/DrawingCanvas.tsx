import { useEffect, useRef, useState } from "react";
import { Canvas as FabricCanvas } from "fabric";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Palette, Eraser, Undo, Redo, Save, X } from "lucide-react";
import { toast } from "sonner";

interface DrawingCanvasProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (imageData: string) => void;
}

const COLORS = [
  "#000000",
  "#EF4444",
  "#F59E0B",
  "#10B981",
  "#3B82F6",
  "#8B5CF6",
  "#EC4899",
];

export const DrawingCanvas = ({ open, onOpenChange, onSave }: DrawingCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fabricCanvas, setFabricCanvas] = useState<FabricCanvas | null>(null);
  const [activeColor, setActiveColor] = useState("#000000");
  const [brushSize, setBrushSize] = useState(3);
  const [isEraser, setIsEraser] = useState(false);

  useEffect(() => {
    if (!canvasRef.current || !open) return;

    const canvas = new FabricCanvas(canvasRef.current, {
      width: 1400,
      height: 800,
      backgroundColor: "#ffffff",
    });

    canvas.isDrawingMode = true;

    setFabricCanvas(canvas);

    return () => {
      canvas.dispose();
      setFabricCanvas(null);
    };
  }, [open]);

  useEffect(() => {
    if (!fabricCanvas) return;

    fabricCanvas.isDrawingMode = true;
    const brush = fabricCanvas.freeDrawingBrush as any;
    if (!brush) return;
    brush.color = isEraser ? "#ffffff" : activeColor;
    brush.width = isEraser ? 20 : brushSize;
  }, [activeColor, brushSize, isEraser, fabricCanvas]);

  const handleSave = () => {
    if (!fabricCanvas) return;
    const dataUrl = fabricCanvas.toDataURL({ format: "png", quality: 1, multiplier: 1 });
    onSave(dataUrl);
    toast.success("Drawing saved to note!");
    onOpenChange(false);
  };

  const handleClear = () => {
    if (!fabricCanvas) return;
    fabricCanvas.clear();
    fabricCanvas.backgroundColor = "#ffffff";
    fabricCanvas.renderAll();
  };

  const handleUndo = () => {
    if (!fabricCanvas) return;
    const objects = fabricCanvas.getObjects();
    if (objects.length > 0) {
      fabricCanvas.remove(objects[objects.length - 1]);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl">
        <DialogHeader>
          <DialogTitle>Drawing Canvas</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex gap-2">
              {COLORS.map((color) => (
                <button
                  key={color}
                  className="w-8 h-8 rounded-full border-2 transition-all"
                  style={{
                    backgroundColor: color,
                    borderColor: activeColor === color ? "#0891B2" : "transparent",
                  }}
                  onClick={() => {
                    setActiveColor(color);
                    setIsEraser(false);
                  }}
                />
              ))}
            </div>

            <Button
              size="icon"
              variant={isEraser ? "default" : "outline"}
              onClick={() => setIsEraser(!isEraser)}
            >
              <Eraser className="h-4 w-4" />
            </Button>

            <div className="flex items-center gap-2 flex-1 min-w-[200px]">
              <span className="text-sm">Size:</span>
              <Slider
                value={[brushSize]}
                onValueChange={([value]) => setBrushSize(value)}
                min={1}
                max={20}
                step={1}
                className="flex-1"
              />
              <span className="text-sm w-8">{brushSize}px</span>
            </div>

            <div className="flex gap-2">
              <Button size="icon" variant="outline" onClick={handleUndo}>
                <Undo className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="outline" onClick={handleClear}>
                <X className="h-4 w-4" />
              </Button>
              <Button onClick={handleSave}>
                <Save className="h-4 w-4 mr-2" />
                Save Drawing
              </Button>
            </div>
          </div>

          <div className="border rounded-lg overflow-hidden bg-white">
            <canvas ref={canvasRef} />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
