import { createBrowserRouter, RouterProvider } from 'react-router'
import { lazy, Suspense } from 'react';
import Layout from './layout/Layout';


const HomePage = lazy(() => import('./pages/Home'))
const AboutPage = lazy(() => import('./pages/About'))
const ContactPage = lazy(() => import('./pages/Contact'))
const ServicePage = lazy(() => import('./pages/Service'))


const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <Layout />
      ),
      children: [
        {
          index: true,
          element: (
            <Suspense>
              <HomePage />
            </Suspense>
          )
        },
        {
          path: "about",
          element: (
            <Suspense>
              <AboutPage />
            </Suspense>
          ),
        },
        {
          path: "contact",
          element: (
            <Suspense>
              <ContactPage />
            </Suspense>
          ),
        },
        {
          path: "service",
          element: (
            <Suspense>
              <ServicePage />
            </Suspense>
          ),
        },
      ]
    },
  ]);
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
