"use client";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect, useState } from "react";
import BackToTop from "../elements/BackToTop";
import Breadcrumb from "./Breadcrumb";
import Footer1 from "./footer/Footer1";
import Header1 from "./header/Header1";

interface LayoutProps {
  children?: React.ReactNode;
  breadcrumbTitle?: string;
}

export default function Layout({ children, breadcrumbTitle }: LayoutProps) {
  const [scroll, setScroll] = useState<boolean>(false);

  // Mobile Menu state
  const [isMobileMenu, setMobileMenu] = useState<boolean>(false);
  const handleMobileMenu = (): void => {
    setMobileMenu(!isMobileMenu);
    document.body.classList.toggle("mobile-menu-active", !isMobileMenu);
  };

  // Search state
  const [isSearch, setSearch] = useState<boolean>(false);
  const handleSearch = (): void => setSearch(!isSearch);

  // OffCanvas state
  const [isOffCanvas, setOffCanvas] = useState<boolean>(false);
  const handleOffCanvas = (): void => setOffCanvas(!isOffCanvas);

  useEffect(() => {
    AOS.init();

    const handleScroll = (): void => {
      setScroll(window.scrollY > 100);
    };

    document.addEventListener("scroll", handleScroll);

    return () => {
      document.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <div id="top" />
      <Header1
        scroll={scroll}
        isMobileMenu={isMobileMenu}
        handleMobileMenu={handleMobileMenu}
        isSearch={isSearch}
        handleSearch={handleSearch}
        isOffCanvas={isOffCanvas}
        handleOffCanvas={handleOffCanvas}
      />

      <main>
        {breadcrumbTitle && <Breadcrumb breadcrumbTitle={breadcrumbTitle} />}
        {children}
      </main>

      <Footer1 />

      <BackToTop target="#top" />
    </>
  );
}
