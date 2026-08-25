// Civic Editorial reminder: keep route pages inside the warm ivory shell, with emerald wayfinding cues, Fraunces display type, and clear next-step actions.
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import SiteShell from "./components/SiteShell";
import { ThemeProvider } from "./contexts/ThemeContext";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import Internships from "./pages/Internships";
import NotFound from "./pages/NotFound";
import Roadmap from "./pages/Roadmap";
import Scholarships from "./pages/Scholarships";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/internships" component={Internships} />
      <Route path="/scholarships" component={Scholarships} />
      <Route path="/roadmap" component={Roadmap} />
      <Route path="/contact" component={Contact} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <SiteShell>
            <Router />
          </SiteShell>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
