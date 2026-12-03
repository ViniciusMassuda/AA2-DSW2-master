import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import './index.css';
import App from './App';
import Explorar from './paginas/Explorar';
import Saidas from './paginas/Saidas';
import Criar from './paginas/Criar';
import Perfil from './paginas/Perfil';
import Trilha from './paginas/Trilha';
import NaoEncontrada from './paginas/NaoEncontrada';

// App é o layout comum; as telas abaixo aparecem dentro dele
const router = createBrowserRouter([
  {
    path: '/',
    Component: App,
    children: [
      { index: true, Component: Explorar },
      { path: 'saidas', Component: Saidas },
      { path: 'criar', Component: Criar },
      { path: 'perfil', Component: Perfil },
      { path: 'trilhas/:id', Component: Trilha },
      { path: '*', Component: NaoEncontrada },
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
