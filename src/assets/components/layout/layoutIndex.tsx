import { Header } from '../header/headerIndex'
import { Outlet } from 'react-router-dom'

export function Layout(){
    return(
        <>
            <Header/>
            <Outlet/>
        </>
    )
}