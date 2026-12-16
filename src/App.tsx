import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { UTMTracker } from "./components/UTMTracker";

const Index = lazy(() => import("./pages/Index"));
const NotFound = lazy(() => import("./pages/NotFound"));
const AdminAnalytics = lazy(() => import("./pages/AdminAnalytics"));
const Auth = lazy(() => import("./pages/Auth"));
const Webinars = lazy(() => import("./pages/Webinars"));
const Impacto = lazy(() => import("./pages/Impacto"));
const Bootcamp = lazy(() => import("./pages/Bootcamp"));

const queryClient = new QueryClient();

const PageLoading = () => {
  const { pathname } = useLocation();

  return (
    <div
      className={`${pathname === "/bootcamp" ? "theme-bootcamp" : ""} flex min-h-screen items-center justify-center bg-background text-foreground`}
      role="status"
      aria-live="polite"
    >
      <span className="loader" aria-hidden="true" />
      <span className="sr-only">Cargando página…</span>
    </div>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <UTMTracker />
      <BrowserRouter>
        <Suspense fallback={<PageLoading />}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/webinars" element={<Webinars />} />
            <Route path="/impacto" element={<Impacto />} />
            <Route path="/bootcamp" element={<Bootcamp />} />
            <Route path="/admin/analytics" element={<AdminAnalytics />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
