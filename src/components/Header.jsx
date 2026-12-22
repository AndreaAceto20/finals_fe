import { Link } from "react-router-dom";

export default function Header(){

    return (
        <>
            <header className="shadow-sm">
                <Link to="/" className="link">Home</Link>
            </header>
        </>
    );
}
