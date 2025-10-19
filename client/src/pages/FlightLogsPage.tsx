import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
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
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { FlightLog } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

export default function FlightLogsPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    date: "",
    duration: "",
    location: "",
    gliderType: "",
    notes: "",
  });
  const { toast } = useToast();

  const { data: logs = [], isLoading, error } = useQuery<FlightLog[]>({
    queryKey: ["/api/flight-logs"],
  });

  const createMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const res = await apiRequest("POST", "/api/flight-logs", {
        date: new Date(data.date).toISOString(),
        duration: parseInt(data.duration),
        location: data.location,
        gliderType: data.gliderType,
        notes: data.notes || undefined,
      });
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/flight-logs"] });
      setFormData({ date: "", duration: "", location: "", gliderType: "", notes: "" });
      setIsDialogOpen(false);
      toast({
        title: "Flight log created",
        description: "Your flight has been logged successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create flight log. Please try again.",
        variant: "destructive",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/flight-logs/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/flight-logs"] });
      toast({
        title: "Flight log deleted",
        description: "The flight log has been removed.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete flight log. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createMutation.mutate(formData);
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
                  <Button 
                    type="submit" 
                    className="w-full" 
                    data-testid="button-save-flight"
                    disabled={createMutation.isPending}
                  >
                    {createMutation.isPending ? "Saving..." : "Save Flight Log"}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 space-y-3">
        {isLoading && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Loading flight logs...</p>
          </div>
        )}
        {error && (
          <div className="text-center py-12">
            <p className="text-destructive">Failed to load flight logs. Please try again.</p>
          </div>
        )}
        {!isLoading && !error && logs.map((log) => (
          <FlightLogCard
            key={log.id}
            id={log.id}
            date={new Date(log.date)}
            duration={log.duration}
            location={log.location}
            gliderType={log.gliderType}
            notes={log.notes || undefined}
            onClick={() => deleteMutation.mutate(log.id)}
          />
        ))}
        {!isLoading && !error && logs.length === 0 && (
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
