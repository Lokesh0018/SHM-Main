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
const ContactPage = lazy(() => import('../pages/ContactPage').then(m => ({ default: m.ContactPage })));

// Preload route chunks during background idle time for instantaneous 0ms route switching
if (typeof window !== 'undefined') {
  const preloadRoutes = () => {
    import('../pages/AboutPage');
    import('../pages/ServicesPage');
    import('../pages/ProductsPage');
    import('../pages/ClientsPage');
    import('../pages/GalleryPage');
    import('../pages/ContactPage');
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
        path: 'contact',
        element: <ContactPage />,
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
