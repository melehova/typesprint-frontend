import React from 'react'
import ReactDOM from 'react-dom/client'

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import './index.css'

import StartPage from './components/StartPage';
import Chat from './components/Chat'

const router = createBrowserRouter([
  {
    path: "/",
    element: <StartPage />,
  }, {
    path: "/room",
    element: <Chat />,
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)
