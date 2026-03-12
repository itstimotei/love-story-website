import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/hooks/useAuth";
import LandingPage from "./pages/LandingPage.tsx";
import NotFound from "./pages/NotFound.tsx";
import AuthPage from "./pages/AuthPage.tsx";
import PublicInvitation from "./pages/PublicInvitation.tsx";
import AdminLayout from "./components/admin/AdminLayout.tsx";
import Dashboard from "./pages/admin/Dashboard.tsx";
import InvitationsList from "./pages/admin/InvitationsList.tsx";
import Templates from "./pages/admin/Templates.tsx";
import TemplateStudio from "./pages/admin/TemplateStudio.tsx";
import EditorPage from "./pages/admin/EditorPage.tsx";
import RsvpManagement from "./pages/admin/RsvpManagement.tsx";
import RsvpConfig from "./pages/admin/RsvpConfig.tsx";

const queryClient = new QueryClient();

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="min-h-screen flex items-center justify-center bg-background"><p className="text-muted-foreground text-sm">Se încarcă...</p></div>;
  if (!user) return <Navigate to="/auth" replace />;
  return <>{children}</>;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/invite/:slug" element={<PublicInvitation />} />
            <Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
              <Route index element={<Dashboard />} />
              <Route path="invitations" element={<InvitationsList />} />
              <Route path="templates" element={<Templates />} />
              <Route path="editor/:id" element={<EditorPage />} />
              <Route path="rsvp/:id" element={<RsvpManagement />} />
              <Route path="rsvp-config/:id" element={<RsvpConfig />} />
            </Route>
            <Route path="/admin/studio" element={<ProtectedRoute><TemplateStudio /></ProtectedRoute>} />
            <Route path="/admin/studio/:id" element={<ProtectedRoute><TemplateStudio /></ProtectedRoute>} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
