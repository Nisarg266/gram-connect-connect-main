import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Index from "./pages/Index";
import Schemes from "./pages/Schemes";
import PublicSchemes from "./pages/PublicSchemes";
import ManagerLogin from "./pages/ManagerLogin";
import ManagerDashboard from "./pages/ManagerDashboard";
import Applications from "./pages/Applications";
import Grievances from "./pages/Grievances";
import Profile from "./pages/Profile";
import EnhancedProfile from "./pages/EnhancedProfile";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/schemes" element={<Schemes />} />
            <Route path="/public-schemes" element={<PublicSchemes />} />
            <Route path="/manager/login" element={<ManagerLogin />} />
            <Route path="/manager/dashboard" element={<ManagerDashboard />} />
            <Route path="/applications" element={<Applications />} />
            <Route path="/grievances" element={<Grievances />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/enhanced-profile" element={<EnhancedProfile />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
