import { Link } from "react-router-dom"

export const Header = () => {
    return (
        <header className="headerContainer">
            <nav className="menu">
                <Link to="/">Home</Link>
                <Link to="/">Galeria</Link>
                <Link to="/">Sobre</Link>
                <Link to="/">Sei la</Link>
            </nav>
        </header>
    )
}