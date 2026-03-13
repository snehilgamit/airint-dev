import { MenuBar } from "../MenuBar/MenuBar"
import Logo from "./Logo"

export const Header = () => {
  return (
    <div className="w-full h-[94px] m-0 px-16 flex justify-between items-center font-poppins">
        <Logo/>
        <MenuBar />
    </div>
  )
}