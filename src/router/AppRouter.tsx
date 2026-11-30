import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { RootLayout } from '../layouts/RootLayout';
import { lazy } from 'react';
import { Home } from '../pages/Home';
import { ErrorPage } from '../pages/ErrorPage';

// Lazy loaded secondary public pages
const AboutPage = lazy(() => import('../pages/AboutPage').then(m => ({ default: m.AboutPage })));
const ServicesPage = lazy(() => import('../pages/ServicesPage').then(m => ({ default: m.ServicesPage })));
const ProductsPage = lazy(() => import('../pages/ProductsPage').then(m => ({ default: m.ProductsPage })));
const ProductDetailPage = lazy(() => import('../pages/ProductDetailPage').then(m => ({ default: m.ProductDetailPage })));
const ClientsPage = lazy(() => import('../pages/ClientsPage').then(m => ({ default: m.ClientsPage })));
const GalleryPage = lazy(() => import('../pages/GalleryPage').then(m => ({ default: m.GalleryPage })));
const Careers = lazy(() => import('../pages/Careers').then(m => ({ default: m.Careers })));
const JobDetailsPage = lazy(() => import('../pages/JobDetailsPage').then(m => ({ default: m.JobDetailsPage })));
const ContactPage = lazy(() => import('../pages/ContactPage').then(m => ({ default: m.ContactPage })));
const InternshipPage = lazy(() => import('../pages/InternshipPage').then(m => ({ default: m.InternshipPage })));
const InternshipDetailsPage = lazy(() => import('../pages/InternshipDetailsPage').then(m => ({ default: m.InternshipDetailsPage })));
const InternshipSuccessPage = lazy(() => import('../pages/InternshipSuccessPage').then(m => ({ default: m.InternshipSuccessPage })));

// Preload route chunks during background idle time for instantaneous 0ms route switching
if (typeof window !== 'undefined') {
  const preloadRoutes = () => {
    import('../pages/AboutPage');
    import('../pages/ServicesPage');
    import('../pages/ProductsPage');
    import('../pages/ClientsPage');
    import('../pages/GalleryPage');
    import('../pages/Careers');
    import('../pages/ContactPage');
    import('../pages/InternshipPage');
  };

  if ('requestIdleCallback' in window) {
    (window as any).requestIdleCallback(preloadRoutes, { timeout: 1000 });
  } else {
    setTimeout(preloadRoutes, 150);
  }
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'about',
        element: <AboutPage />,
      },
      {
        path: 'services',
        element: <ServicesPage />,
      },
      {
        path: 'products',
        element: <ProductsPage />,
      },
      {
        path: 'products/:productId',
        element: <ProductDetailPage />,
      },
      {
        path: 'clients',
        element: <ClientsPage />,
      },
      {
        path: 'our-clients',
        element: <ClientsPage />,
      },
      {
        path: 'gallery',
        element: <GalleryPage />,
      },
      {
        path: 'our-gallery',
        element: <GalleryPage />,
      },
      {
        path: 'careers',
        element: <Careers />,
      },
      {
        path: 'careers/:jobSlug',
        element: <JobDetailsPage />,
      },
      {
        path: 'contact',
        element: <ContactPage />,
      },
      {
        path: 'internship',
        element: <InternshipPage />,
      },
      {
        path: 'internships',
        element: <Navigate to="/internship" replace />,
      },
      {
        path: 'internship/:internshipId',
        element: <InternshipDetailsPage />,
      },
      {
        path: 'internships/:internshipId',
        element: <InternshipDetailsPage />,
      },
      {
        path: 'internship/apply/:internshipId',
        element: <InternshipPage />,
      },
      {
        path: 'internships/apply/:internshipId',
        element: <InternshipPage />,
      },
      {
        path: 'internships/application-success/:applicationId',
        element: <InternshipSuccessPage />,
      },
      {
        path: 'internship/application-success/:applicationId',
        element: <InternshipSuccessPage />,
      },
      {
        path: 'internships/application-success',
        element: <InternshipSuccessPage />,
      },
      {
        path: '*',
        element: <Navigate to="/" replace />,
      },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
