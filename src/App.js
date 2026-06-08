import './App.css';
import '@mantine/core/styles.css';
import '@mantine/dates/styles.css';

import { CrisisDashboardLayout } from './admin/adminDashboard';
import { createBrowserRouter, RouterProvider } from 'react-router';
import { MantineProvider } from '@mantine/core';
import ImpactReportForm from './ImpactReportForm';


function App() {

  const router = createBrowserRouter([
    { path: '/', element: <CrisisDashboardLayout /> },
    { path: '/add-report/:id?/:name?', element: <ImpactReportForm /> },

  ]);

  return (
    <MantineProvider withGlobalStyles withNormalizeCSS>
      <RouterProvider router={router} />
    </MantineProvider>
  );
}

export default App;
