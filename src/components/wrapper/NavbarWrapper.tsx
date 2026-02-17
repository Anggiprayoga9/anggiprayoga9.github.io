import { useLocation } from "react-router-dom";
import { Navbar } from "../Navbar";
import { NavbarPage } from "../NavbarPage";

export function NavbarWrapper() {
  const location = useLocation();

  const isHome = location.pathname === "/";

  return isHome ? <Navbar /> : <NavbarPage />;
}
