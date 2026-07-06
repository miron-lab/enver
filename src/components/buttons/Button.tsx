import type {ReactNode} from "react"
import style from "./button.module.css"

interface ButtonProps{
    type?:"solid" | "outline",
    children: ReactNode
}

const Button = ({type = "solid" , children} : {type? : "solid" | "outline", children : ReactNode}) => {
  return (
    <button className={type === "solid"? style.btnSolid : style.btnOutline}>
        {children}
    </button>
  )
}

export default Button