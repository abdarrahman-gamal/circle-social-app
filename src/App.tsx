import './App.css'
import { HeroUIProvider, ToastProvider } from "@heroui/react";
import { RouterProvider } from 'react-router-dom'
import { router } from './routes/routes';
import TokenContextProvider from './contexts/tokenContext';


export default function App() {

  return (
    <TokenContextProvider>
      <HeroUIProvider>
        <ToastProvider placement='top-center' />
        <RouterProvider router={router}>
        </RouterProvider>
      </HeroUIProvider>
    </TokenContextProvider>
  )
}

