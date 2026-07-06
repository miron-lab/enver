import logoImage from "/logo.svg"
import style from "./header.module.css"
import Button from "../../components/buttons/Button"

const Header = () => {
  return (
    <header className={style.header}>
        <div className={style.logo}>
            <img src={logoImage} alt="logo" />
        </div>
        <nav className={style.navigation}>
            <ul>
                <li>
                    <a href="#">Home</a>
                </li>
                <li>
                    <a href="#">Services</a>
                </li>
                <li>
                    <a href="#">Our Project</a>
                </li>
                <li>
                    <a href="#">About us</a>
                </li>
            </ul>
        </nav>
        <Button type="solid">
            Contact Us
        </Button>
        
    </header>
  )
}

export default Header