import { Outlet } from "react-router-dom"

// IMPORTO COMPONENTE HEADER
import Header from "../src/components/Header"

const DefaultLayout = () => {
    return (
        <>
            <Header />
            <main>
                <Outlet />
            </main>
        </>
    )
}

export default DefaultLayout