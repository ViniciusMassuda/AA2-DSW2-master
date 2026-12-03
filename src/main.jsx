import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import './index.css'
import App from './App.jsx'
import Explorar from './paginas/Explorar.jsx'
import Saidas from './paginas/Saidas.jsx'
import Criar from './paginas/Criar.jsx'
import Perfil from './paginas/Perfil.jsx'
import Trilha from './paginas/Trilha.jsx'
import NaoEncontrada from './paginas/NaoEncontrada.jsx'

// Rotas do app. App é o layout (cabeçalho + menu + rodapé) e cada
// rota filha aparece no <Outlet /> dele.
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
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
