import { MotionConfig } from "framer-motion";
import { lazy, Suspense, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster } from "sonner";
import { AuthProvider } from "@/hooks/AuthProvider";
import { useAuth } from "@/hooks/useAuth";
import LandingPage from "./pages/LandingPage.tsx";

const NotFound = lazy(() => import("./pages/NotFound.tsx"));
const AuthPage = lazy(() => import("./pages/AuthPage.tsx"));
const PublicInvitation = lazy(() => import("./pages/PublicInvitation.tsx"));
const AdminLayout = lazy(() => import("./components/admin/AdminLayout.tsx"));
const Dashboard = lazy(() => import("./pages/admin/Dashboard.tsx"));
const InvitationsList = lazy(() => import("./pages/admin/InvitationsList.tsx"));
const Templates = lazy(() => import("./pages/admin/Templates.tsx"));
const TemplateStudio = lazy(() => import("./pages/admin/TemplateStudio.tsx"));
const EditorPage = lazy(() => import("./pages/admin/EditorPage.tsx"));
const RsvpManagement = lazy(() => import("./pages/admin/RsvpManagement.tsx"));
const RsvpConfig = lazy(() => import("./pages/admin/RsvpConfig.tsx"));

const queryClient = new QueryClient();

const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="min-h-screen flex items-center justify-center bg-background"><p className="text-muted-foreground text-sm">Se încarcă...</p></div>;
  if (!user) return <Navigate to="/auth" replace />;
  return <>{children}</>;
};

const App = () => (
  <MotionConfig reducedMotion="user">
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Toaster theme="dark" />
        <Suspense fallback={<p role="status" className="p-4 text-sm text-muted-foreground">Se încarcă…</p>}>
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
        </Suspense>
      </AuthProvider>
    </QueryClientProvider>
  </MotionConfig>
);

export default App;
