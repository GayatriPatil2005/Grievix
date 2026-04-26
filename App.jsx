import { Navigate, Route, Routes } from "react-router-dom";
import { RequireAuth } from "../state/RequireAuth.jsx";
import { AppLayout } from "../ui/AppLayout.jsx";
import { LoginPage } from "../views/LoginPage.jsx";
import { RegisterPage } from "../views/RegisterPage.jsx";
import { Dashboard } from "../components/Dashboard.jsx";
import { ContactPage } from "../views/ContactPage.jsx";
import { MorePage } from "../views/MorePage.jsx";
import { CreateComplaintPage } from "../views/CreateComplaintPage.jsx";
import { MyComplaintsPage } from "../views/MyComplaintsPage.jsx";
import { ComplaintDetailsPage } from "../views/ComplaintDetailsPage.jsx";
import { ProfilePage } from "../views/ProfilePage.jsx";
import { NotFoundPage } from "../views/NotFoundPage.jsx";
import { getAuthUser } from "../state/auth.js";

function DashboardRoute() {
  return <Dashboard />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route
        path="/"
        element={
          <RequireAuth>
            <AppLayout />
          </RequireAuth>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="more" element={<MorePage />} />

        <Route path="complaints/new" element={<CreateComplaintPage />} />
        <Route path="complaints" element={<MyComplaintsPage />} />
        <Route path="complaints/:id" element={<ComplaintDetailsPage />} />

        <Route path="profile" element={<ProfilePage />} />
      </Route>

      <Route path="/404" element={<NotFoundPage />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  );
}

