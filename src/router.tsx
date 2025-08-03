import { createBrowserRouter } from 'react-router-dom'
import { Detail } from './pages/detail/detailIndex'
import { Home } from './pages/home/homeIndex'
import { NotFound } from './pages/notfound/notfoundIndex'
import { Layout } from './assets/components/layout/layoutIndex'

const router = createBrowserRouter([
    {
        element: <Layout/>,
        children:[
            {
                path: "/",
                element: <Home/>
            },
            {
                path: "/detail/:cripto",
                element: <Detail/>
            },
            {
                path: "*",
                element: <NotFound/>
            }
        ] 
    }
])

export { router }