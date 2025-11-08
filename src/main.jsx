import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import { createBrowserRouter, RouterProvider } from 'react-router'
import Root from './Root.jsx'
import Home from './Pages/Home.jsx'
import AllModels from './Pages/AllModels.jsx'
import AddModels from './Pages/AddModels.jsx'
import AuthProvider from './Components/Auth/AuthProvider.jsx'
import Register from './Components/Auth/Register.jsx'
import LogIn from './Components/Auth/LogIn.jsx'
import PrivateRoute from './Components/PrivateRoute.jsx'
import UpdateModel from './Pages/UpdateModel.jsx'
import ModealDetails from './Pages/ModealDetails.jsx'
import MyModels from './Pages/MyModels.jsx'
import MyDownload from './Pages/MyDownload.jsx'
const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
  children: [
    {
      index: true,
      Component: Home

    },
    {
      path: '/allModels',
Component: AllModels,
      loader:()=>fetch('http://localhost:3000/models')
    },
    {
      path: '/addModels',
      Component: AddModels

    },
    {
path:'/register',
Component: Register
    },
     {
path:'/logIn',
Component: LogIn
    },
      {
path:'/updateModel/:id',
  loader:({params})=>fetch(`http://localhost:3000/models/${params.id}`),
Component: UpdateModel
    },
    {
      path: '/model-details/:id',
      element: <PrivateRoute>
        <ModealDetails></ModealDetails> 
      </PrivateRoute>
    },
    {
      path: '/myModels',
      element: <PrivateRoute>
        <MyModels></MyModels>
      </PrivateRoute>
    },
     {
      path: '/myDownloads',
      element: <PrivateRoute>
        <MyDownload></MyDownload>
      </PrivateRoute>
    }
  ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
<AuthProvider>
     <RouterProvider router={router}></RouterProvider>
</AuthProvider>
  </StrictMode>,
)
