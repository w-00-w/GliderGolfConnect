import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import { useEffect } from "react";
import LoginPage from "@/pages/LoginPage";
import HomePage from "@/pages/HomePage";
import MessagesPage from "@/pages/MessagesPage";
import ChatPage from "@/pages/ChatPage";
import FlightLogsPage from "@/pages/FlightLogsPage";
import WeatherPage from "@/pages/WeatherPage";
import ProfilePage from "@/pages/ProfilePage";

function ProtectedRoute({ component: Component }: { component: React.ComponentType }) {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="text-lg font-medium">Loading...</div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    useEffect(() => {
      window.location.href = "/api/login";
    }, []);
    return null;
  }

  return <Component />;
}

function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="text-lg font-medium">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <Switch>
      {!isAuthenticated ? (
        <>
          <Route path="/" component={LoginPage} />
          <Route path="/login" component={LoginPage} />
          <Route>
            {() => {
              window.location.href = "/api/login";
              return null;
            }}
          </Route>
        </>
      ) : (
        <>
          <Route path="/" component={HomePage} />
          <Route path="/messages" component={MessagesPage} />
          <Route path="/chat/:id" component={ChatPage} />
          <Route path="/flights" component={FlightLogsPage} />
          <Route path="/weather" component={WeatherPage} />
          <Route path="/profile" component={ProfilePage} />
          <Route>
            {() => {
              window.location.href = "/";
              return null;
            }}
          </Route>
        </>
      )}
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
