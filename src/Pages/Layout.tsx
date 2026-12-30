import { Outlet } from "react-router-dom"
import { Header } from "../Modules/Header/Header"

export function Layout () {
    return (
        <>
        <Header />
        <main>
            <Outlet />
        </main>
        </>
    )
}