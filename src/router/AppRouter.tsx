import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { RootLayout } from '../layouts/RootLayout';
import { ErrorPage } from '../pages/ErrorPage';

// Every page is loaded on demand (route-level `lazy`), so each one only ships its own code.
// The router loads a page's code before showing it, so the current page stays on screen meanwhile,
// and on first load main.tsx waits for it so the pre-rendered HTML is swapped for the same page.
// Route chunks are also prefetched on navbar hover/focus (see Navbar.tsx).
const page = <T extends Record<string, unknown>>(load: () => Promise<T>, name: keyof T) => async () => ({
  Component: (await load())[name] as React.ComponentType,
});

const home = page(() => import('../pages/Home'), 'Home');
const about = page(() => import('../pages/AboutPage'), 'AboutPage');
const services = page(() => import('../pages/ServicesPage'), 'ServicesPage');
const products = page(() => import('../pages/ProductsPage'), 'ProductsPage');
const productDetail = page(() => import('../pages/ProductDetailPage'), 'ProductDetailPage');
const clients = page(() => import('../pages/ClientsPage'), 'ClientsPage');
const gallery = page(() => import('../pages/GalleryPage'), 'GalleryPage');
const internships = page(() => import('../pages/InternshipsPage'), 'InternshipsPage');
const contact = page(() => import('../pages/ContactPage'), 'ContactPage');

const notFound = () => {
  throw new Response('Not Found', { status: 404, statusText: 'Not Found' });
};

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, lazy: home },
      { path: 'about', lazy: about },
      { path: 'services', lazy: services },
      { path: 'products', lazy: products },
      { path: 'products/:productId', lazy: productDetail },
      { path: 'clients', lazy: clients },
      { path: 'our-clients', lazy: clients },
      { path: 'gallery', lazy: gallery },
      { path: 'our-gallery', lazy: gallery },
      { path: 'internships', lazy: internships },
      { path: 'contact', lazy: contact },
      // Unknown URLs show the 404 page (the server also answers them with a 404 status)
      { path: '*', loader: notFound },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
