import { Outlet } from "react-router-dom";
import TopBar from "./TopBar";
import Header from "./Header";
import Footer from "./Footer";
import NavBar from "./NavBar";
import ContextProvider from "@/context/ContextProvider";
import { LanguageProvider } from "@/context/LanguageContext";

function AppLayout() {
  return (
    <LanguageProvider>
      <ContextProvider>
        <TopBar />
        <Header />
        <NavBar />
        <Outlet />
        <Footer />
      </ContextProvider>
    </LanguageProvider>
  );
}

export default AppLayout;
