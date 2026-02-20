import { RouterProvider, createRouter, createRoute, createRootRoute } from '@tanstack/react-router';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import ComplaintPage from './pages/ComplaintPage';
import TreePlantationPage from './pages/TreePlantationPage';
import RainwaterHarvestingPage from './pages/RainwaterHarvestingPage';
import SolarSchemePage from './pages/SolarSchemePage';
import MyRequestsPage from './pages/MyRequestsPage';
import AdminDashboard from './pages/AdminDashboard';
import AdminManagementPage from './pages/AdminManagementPage';
import LoginPage from './pages/LoginPage';
import { LanguageProvider } from './context/LanguageContext';
import { Toaster } from '@/components/ui/sonner';
import { ThemeProvider } from 'next-themes';

const rootRoute = createRootRoute({
  component: Layout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/login',
  component: LoginPage,
});

const complaintsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/complaints',
  component: ComplaintPage,
});

const treesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/trees',
  component: TreePlantationPage,
});

const waterRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/water',
  component: RainwaterHarvestingPage,
});

const solarRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/solar',
  component: SolarSchemePage,
});

const myRequestsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/my-requests',
  component: MyRequestsPage,
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin',
  component: AdminDashboard,
});

const adminManageRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/manage',
  component: AdminManagementPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  complaintsRoute,
  treesRoute,
  waterRoute,
  solarRoute,
  myRequestsRoute,
  adminRoute,
  adminManageRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <LanguageProvider>
        <RouterProvider router={router} />
        <Toaster />
      </LanguageProvider>
    </ThemeProvider>
  );
}
