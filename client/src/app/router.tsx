import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import DashboardPage from "../pages/DashboardPage";
import WorkoutStartPage from "../pages/WorkoutStartPage";
import WorkoutPage from "../pages/WorkoutPage";
import HistoryPage from "../pages/HistoryPage";
import SettingsPage from "../pages/SettingsPage";
import { RequireAuth } from "../features/auth/RequireAuth";
import { AuthRoutes } from "../features/auth/routes";
import { AppShell } from "../shared/ui/AppShell";

const router = createBrowserRouter([
  { path: "/login/*", element: <AuthRoutes /> },
  {
    path: "/",
    element: (
      <RequireAuth>
        <AppShell />
      </RequireAuth>
    ),
    children: [
      { index: true, element: <DashboardPage /> },
      { path: "workout/start/:dayKey", element: <WorkoutStartPage /> },
      { path: "workout/:id", element: <WorkoutPage /> },
      { path: "history", element: <HistoryPage /> },
      { path: "settings", element: <SettingsPage /> },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}