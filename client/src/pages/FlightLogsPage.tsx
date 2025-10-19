import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import FlightLogCard from "@/components/FlightLogCard";
import BottomNav from "@/components/BottomNav";
import ThemeToggle from "@/components/ThemeToggle";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

// TODO: remove mock data
const mockFlightLogs = [
  {
    id: "1",
    date: new Date(2025, 9, 15),
    duration: 145,
    location: "Boulder Municipal Airport",
    gliderType: "ASW 28",
    notes: "Great thermal conditions today. Reached 12,000 ft and had a smooth cross-country flight to the ridge.",
  },
  {
    id: "2",
    date: new Date(2025, 9, 12),
    duration: 90,
    location: "Gliderport West",
    gliderType: "ASW 28",
    notes: "Morning flight, light winds.",
  },
  {
    id: "3",
    date: new Date(2025, 9, 8),
    duration: 120,
    location: "Boulder Municipal Airport",
    gliderType: "ASW 28",
    notes: "Practice session focusing on landing patterns.",
  },
];

export default function FlightLogsPage() {
  const [logs, setLogs] = useState(mockFlightLogs);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    date: "",
    duration: "",
    location: "",
    gliderType: "",
    notes: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newLog = {
      id: Date.now().toString(),
      date: new Date(formData.date),
      duration: parseInt(formData.duration),
      location: formData.location,
      gliderType: formData.gliderType,
      notes: formData.notes,
    };
    setLogs([newLog, ...logs]);
    setFormData({ date: "", duration: "", location: "", gliderType: "", notes: "" });
    setIsDialogOpen(false);
    console.log("Flight log added:", newLog);
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-40 bg-card border-b border-card-border">
        <div className="flex items-center justify-between p-4 max-w-2xl mx-auto">
          <h1 className="text-2xl font-bold">Flight Logs</h1>
          <div className="flex items-center gap-2">
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button size="icon" data-testid="button-add-flight">
                  <Plus className="h-5 w-5" />
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Log New Flight</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="date">Date</Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      data-testid="input-flight-date"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="duration">Duration (minutes)</Label>
                    <Input
                      id="duration"
                      type="number"
                      placeholder="90"
                      value={formData.duration}
                      onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                      data-testid="input-flight-duration"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      placeholder="Boulder Municipal Airport"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      data-testid="input-flight-location"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="gliderType">Glider Type</Label>
                    <Input
                      id="gliderType"
                      placeholder="ASW 28"
                      value={formData.gliderType}
                      onChange={(e) => setFormData({ ...formData, gliderType: e.target.value })}
                      data-testid="input-glider-type"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="notes">Notes</Label>
                    <Textarea
                      id="notes"
                      placeholder="Add notes about your flight..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      data-testid="input-flight-notes"
                      rows={3}
                    />
                  </div>
                  <Button type="submit" className="w-full" data-testid="button-save-flight">
                    Save Flight Log
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 space-y-3">
        {logs.map((log) => (
          <FlightLogCard
            key={log.id}
            {...log}
            onClick={() => console.log("View flight log:", log.id)}
          />
        ))}
        {logs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">No flight logs yet</p>
            <Button onClick={() => setIsDialogOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Log Your First Flight
            </Button>
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
