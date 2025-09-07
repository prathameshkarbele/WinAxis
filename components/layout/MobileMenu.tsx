"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import PerfectScrollbar from "react-perfect-scrollbar";

export default function MobileMenu({ isMobileMenu, handleMobileMenu }: any) {
  const [isMounted, setIsMounted] = useState(false);
  const [isAccordion, setIsAccordion] = useState(0);
  const [nestedAccordion, setNestedAccordion] = useState<number | null>(null);
  const [benchAccordion, setBenchAccordion] = useState<number | null>(null);
  const [benchSubAccordion, setBenchSubAccordion] = useState<number | null>(null);

  const pathname = usePathname();

  useEffect(() => {
    setIsMounted(true);
  }, []);
console.log(nestedAccordion, "nestedAccordion")
  const isActive = (path: string): string => {
    if (!isMounted) return "";
    return pathname === path ? "active-subitem" : "";
  };

  const isActiveSection = (paths: string[]): boolean => {
    if (!pathname) return false;
    return paths.some((path) => pathname.startsWith(path));
  };

  // Dedicated section checks
  const isServicesActive = (): boolean => {
    return isActiveSection([
      "/section-AI_and_IT_Solution",
      "/section-cyber_security",
      "/page-Alumni",
    ]);
  };

  const isAboutActive = (): boolean => {
    return isActiveSection([
      "/page-about",
      "/page-achivement",
      "/page-process",
      "/page-case-study-details",
      "/page-industry-we_work",
    ]);
  };
  const isAuthActive = (): boolean => {
    return isActiveSection(["/page-register", "/page-login"]);
  };

  const isStaffingActive = (): boolean => {
    return isActiveSection([
      "/section-Us_IT_and_Non_IT",
      "/section-Canada_IT_Non_IT",
    ]);
  };

  const isJobTypesActive = (): boolean => {
    return isActiveSection([
      "/W2-Fulltime",
      "/W2-Contract",
      "/C2C-Corp",
      "/C2C-hire",
    ]);
  };

  const isAdminServicesActive = (): boolean => {
    return isActiveSection([
      "/Resume-Formating",
      "/page-market-your-profile",
      "/Interview-Training",
      "/Background-check",
    ]);
  };

  if (!isMounted) {
    return null;
  }

  const handleAccordion = (key: any) => {
    setIsAccordion((prevState) => (prevState === key ? null : key));
  };
  return (
    <>
      {/* Offcanvas search */}
      <div
        className={`mobile-header-active mobile-header-wrapper-style perfect-scrollbar button-bg-2 ${
          isMobileMenu ? "sidebar-visible" : ""
        }`}
      >
        <div className="mobile-header-wrapper-inner">
          <div className="mobile-header-logo ">
            <Link
              className="navbar-brand d-flex main-logo align-items-center mobileHandleLogo"
              href="/"
            >
              <img
                className="logo"
                src="/assets/imgs/WinAxis/logo.png"
                alt="winaxis"
              />
              {/* <span>winaxis</span> */}
            </Link>
            <div
              className={`burger-icon burger-icon-white border rounded-3 ${
                isMobileMenu ? "burger-close" : ""
              }`}
              onClick={handleMobileMenu}
            >
              <span className="burger-icon-top" />
              <span className="burger-icon-mid" />
              <span className="burger-icon-bottom" />
            </div>
          </div>
          <div className="mobile-header-content-area">
            <div className="perfect-scroll">
              <div className="mobile-menu-wrap mobile-header-border">
                <nav>
                  <ul className="mobile-menu font-heading ps-0">
                    <li
                      className={`has-children ${
                        isAccordion === 1 ? "active" : ""
                      }`}
                    >
                      <span
                        className="menu-expand"
                        onClick={() => handleAccordion(1)}
                      >
                        <i className="arrow-small-down"></i>
                      </span>
                      <Link
                        className={`nav-color fw-bold d-flex align-items-center ${
                          pathname === "/" ? "active-item" : ""
                        }`}
                        href="/"
                        role="button"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                      >
                        Home
                      </Link>
                    </li>
                    <li
                      className={`has-children ${
                        isAccordion === 2 ? "active" : ""
                      }`}
                    >
                      <span
                        className="menu-expand"
                        onClick={() => handleAccordion(2)}
                      >
                        <i className="arrow-small-down"></i>
                      </span>
                      <Link
                       onClick={() => handleAccordion(2)}
                        className={` nav-color fw-bold d-flex align-items-center ${
                          isAboutActive() ? "active-item" : ""
                        }`}
                        href="#"
                        role="button"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                      >
                        About Winaxis
                      </Link>
                      <ul
                        className="sub-menu"
                        style={{
                          display: `${isAccordion == 2 ? "block" : "none"}`,
                        }}
                      >
                        <li>
                          {" "}
                          <Link
                            className={`dropdown-item ${isActive(
                              "/page-about"
                            )}`}
                            href="/page-about"
                          >
                            Company
                          </Link>
                        </li>
                        
                       
                       
                        <li>
                          <Link
                            className={`dropdown-item ${isActive(
                              "/page-industry-we_work"
                            )}`}
                            href="/page-industry-we_work"
                          >
                            Industry 
                          </Link>
                        </li>
                      </ul>
                    </li>
                    <li
                      className={`has-children ${
                        isAccordion === 3 ? "active" : ""
                      }`}
                    >
                      <span
                        className="menu-expand"
                        onClick={() => handleAccordion(3)}
                      >
                        <i className="arrow-small-down"></i>
                      </span>
                      <Link
                       onClick={() => handleAccordion(3)}
                        className={` nav-color fw-bold d-flex align-items-center ${
                          isServicesActive() ? "active-item" : ""
                        }`}
                        href="#"
                      >
                        What we do
                      </Link>
                      <ul
                        className="sub-menu"
                        style={{
                          display: `${isAccordion == 3 ? "block" : "none"}`,
                        }}
                      >
                        {/* IT & AI Solutions */}
                        <li
                          className={`has-children ${
                            nestedAccordion === 1 ? "active" : ""
                          }`}
                        >
                          <span
                            className="menu-expand"
                            onClick={() =>
                              setNestedAccordion(
                                nestedAccordion === 1 ? null : 1
                              )
                            }
                          >
                            <i className="arrow-small-down"></i>
                          </span>
                          <Link
                            className={`nav-color fw-bold d-flex align-items-center ${
                              isActiveSection([
                                "/section-AI_and_IT_Solution",
                                "/Application-devlopment",
                              ])
                                ? "active-item"
                                : ""
                            }`}
                            href="#"
                            onClick={(e) => 
                            {e.preventDefault()
                              setNestedAccordion(
                                nestedAccordion === 1 ? null : 1
                              )
                            }
                              }
                          >
                            IT & AI Solutions
                          </Link>
                          <ul
                            className="sub-menu"
                            style={{
                              display: nestedAccordion === 1 ? "block" : "none",
                            }}
                          >
                            <li>
                              <Link
                                className={`dropdown-item ${isActive(
                                  "/section-AI_and_IT_Solution"
                                )}`}
                                href="/section-AI_and_IT_Solution"
                              >
                                IT & AI Solutions
                              </Link>
                            </li>
                            <li>
                              <Link
                                className={`dropdown-item ${isActive(
                                  "/Application-devlopment"
                                )}`}
                                href="/Application-devlopment"
                              >
                                Application Development
                              </Link>
                            </li>
                          </ul>
                        </li>

                        {/* Cyber Security */}
                        <li>
                          <Link
                            className={isActive("/section-cyber_security")}
                            href="/section-cyber_security"
                          >
                            Cyber Security
                          </Link>
                        </li>

                        {/* Call Center Services */}
                        <li
                          className={`has-children ${
                            nestedAccordion === 2 ? "active" : ""
                          }`}
                        >
                          <span
                            className="menu-expand"
                            onClick={() =>
                              setNestedAccordion(
                                nestedAccordion === 2 ? null : 2
                              )
                            }
                          >
                            <i className="arrow-small-down"></i>
                          </span>
                          <Link
                            className={`nav-color fw-bold d-flex align-items-center ${
                              isActiveSection(["/call-center-services"])
                                ? "active-item"
                                : ""
                            }`}
                            href="#"
                            onClick={(e) => {
                              e.preventDefault()
                              setNestedAccordion(
                                nestedAccordion === 2 ? null : 2
                              )
                            }}
                          >
                            Call Center Services
                          </Link>
                          <ul
                            className="sub-menu"
                            style={{
                              display: nestedAccordion === 2 ? "block" : "none",
                            }}
                          >
                            <li>
                              <Link
                                className={isActive(
                                  "/call-center-services?id=Lead_Generation"
                                )}
                                href="/call-center-services?id=Lead_Generation"
                              >
                                Lead Generation
                              </Link>
                            </li>
                            <li>
                              <Link
                                className={isActive(
                                  "/call-center-services?id=Inbound_Call_Center"
                                )}
                                href="/call-center-services?id=Inbound_Call_Center"
                              >
                                Inbound Call Center
                              </Link>
                            </li>
                            <li>
                              <Link
                                className={isActive(
                                  "/call-center-services?id=Outbound_Call_Center"
                                )}
                                href="/call-center-services?id=Outbound_Call_Center"
                              >
                                Outbound Call Center
                              </Link>
                            </li>
                            <li>
                              <Link
                                className={isActive(
                                  "/call-center-services?id=Telemarketing_Services"
                                )}
                                href="/call-center-services?id=Telemarketing_Services"
                              >
                                Telemarketing Services
                              </Link>
                            </li>
                            <li>
                              <Link
                                className={isActive(
                                  "/call-center-services?id=Customer_Care_Support"
                                )}
                                href="/call-center-services?id=Customer_Care_Support"
                              >
                                Customer Care Support
                              </Link>
                            </li>
                            <li>
                              <Link
                                className={isActive(
                                  "/call-center-services?id=Email_Support"
                                )}
                                href="/call-center-services?id=Email_Support"
                              >
                                Email Support Services
                              </Link>
                            </li>
                            <li>
                              <Link
                                className={isActive(
                                  "/call-center-services?id=Chat_Support_Services"
                                )}
                                href="/call-center-services?id=Chat_Support_Services"
                              >
                                Chat Support Services
                              </Link>
                            </li>
                            <li>
                              <Link
                                className={isActive(
                                  "/call-center-services?id=Tech_Support"
                                )}
                                href="/call-center-services?id=Tech_Support"
                              >
                                Tech Support
                              </Link>
                            </li>
                            <li>
                              <Link
                                className={isActive(
                                  "/call-center-services?id=Customer_Acquisition_Retention"
                                )}
                                href="/call-center-services?id=Customer_Acquisition_Retention"
                              >
                                Customer Acquisition & Retention
                              </Link>
                            </li>
                            <li>
                              <Link
                                className={isActive(
                                  "/call-center-services?id=Loyalty_Management"
                                )}
                                href="/call-center-services?id=Loyalty_Management"
                              >
                                Loyalty Management
                              </Link>
                            </li>
                          </ul>
                        </li>

                        {/* Medical Revenue Cycle */}
                        <li
                          className={`has-children ${
                            nestedAccordion === 3 ? "active" : ""
                          }`}
                        >
                          <span
                            className="menu-expand"
                            onClick={() =>
                              setNestedAccordion(
                                nestedAccordion === 3 ? null : 3
                              )
                            }
                          >
                            <i className="arrow-small-down"></i>
                          </span>
                          <Link
                            className={`nav-color fw-bold d-flex align-items-center ${
                              isActiveSection([
                                "/Medical-Revenue-Cycle-Management",
                              ])
                                ? "active-item"
                                : ""
                            }`}
                            href="#"
                            onClick={(e) => {e.preventDefault()
                              setNestedAccordion(
                                nestedAccordion === 3 ? null : 3
                              )
                            }}
                          >
                            Medical Revenue Cycle
                          </Link>
                          <ul
                            className="sub-menu"
                            style={{
                              display: nestedAccordion === 3 ? "block" : "none",
                            }}
                          >
                            <li>
                              <Link
                                className={isActive(
                                  "/Medical-Revenue-Cycle-Management?id=Medical_data_entry"
                                )}
                                href="/Medical-Revenue-Cycle-Management?id=Medical_data_entry"
                              >
                                Medical Data Entry
                              </Link>
                            </li>
                            <li>
                              <Link
                                className={isActive(
                                  "/Medical-Revenue-Cycle-Management?id=Medical_Record_Indexing"
                                )}
                                href="/Medical-Revenue-Cycle-Management?id=Medical_Record_Indexing"
                              >
                                Medical Record Indexing
                              </Link>
                            </li>
                            <li>
                              <Link
                                className={isActive(
                                  "/Medical-Revenue-Cycle-Management?id=Medical_Billing_Solutions"
                                )}
                                href="/Medical-Revenue-Cycle-Management?id=Medical_Billing_Solutions"
                              >
                                Medical Billing
                              </Link>
                            </li>
                            <li>
                              <Link
                                className={isActive(
                                  "/Medical-Revenue-Cycle-Management?id=Medical_Coding_Service"
                                )}
                                href="/Medical-Revenue-Cycle-Management?id=Medical_Coding_Service"
                              >
                                Medical Coding
                              </Link>
                            </li>
                            <li>
                              <Link
                                className={isActive(
                                  "/Medical-Revenue-Cycle-Management?id=Dental_Insurance_Eligibility_Verification"
                                )}
                                href="/Medical-Revenue-Cycle-Management?id=Dental_Insurance_Eligibility_Verification"
                              >
                                Dental Eligibility
                              </Link>
                            </li>
                            <li>
                              <Link
                                className={isActive(
                                  "/Medical-Revenue-Cycle-Management?id=Dental_Billing_Solutions"
                                )}
                                href="/Medical-Revenue-Cycle-Management?id=Dental_Billing_Solutions"
                              >
                                Dental Billing
                              </Link>
                            </li>
                            <li>
                              <Link
                                className={isActive(
                                  "/Medical-Revenue-Cycle-Management?id=Telehealth_&_Telemedicine_Billing_Servicess"
                                )}
                                href="/Medical-Revenue-Cycle-Management?id=Telehealth_&_Telemedicine_Billing_Servicess"
                              >
                                Telehealth Billing
                              </Link>
                            </li>
                          </ul>
                        </li>
						{/* ==================== RPO (fixed) ==================== */}
<li className={`has-children ${nestedAccordion === 4 ? "active" : ""}`}>
  <span
    className="menu-expand"
    onClick={() => setNestedAccordion(nestedAccordion === 4 ? null : 4)}
  >
    <i className="arrow-small-down"></i>
  </span>
  <Link
    href="#"
    onClick={(e) => {
      setNestedAccordion(nestedAccordion === 4 ? null : 4)
      e.preventDefault()}}
    className={`nav-color fw-bold d-flex align-items-center ${
      isActiveSection([
        "/Resume-Formating",
        "/page-market-your-profile",
        "/Interview-Training",
        "/Background-check",
        "/section-Us_IT_and_Non_IT",
        "/section-Canada_IT_Non_IT",
      ])
        ? "active-item"
        : ""
    }`}
  >
    Recruitment Process Outsourcing
  </Link>

  {/* ---------- level-1 inside RPO ---------- */}
  <ul className="sub-menu" style={{ display: nestedAccordion === 4 ? "block" : "none" }}>
    <li>
      <Link className={isActive("/section-Us_IT_and_Non_IT")} href="/section-Us_IT_and_Non_IT">
        US IT & Non-IT Solutions
      </Link>
    </li>
    <li>
      <Link className={isActive("/section-Canada_IT_Non_IT")} href="/section-Canada_IT_Non_IT">
        Canada IT & Non-IT Solutions
      </Link>
    </li>

    {/* -------- Bench Sales -------- */}
    <li className={`has-children ${benchAccordion === 1 ? "active" : ""}`}>
      <span
        className="menu-expand"
        onClick={() => setBenchAccordion(benchAccordion === 1 ? null : 1)}
      >
        <i className="arrow-small-down"></i>
      </span>
      <Link href="#" onClick={(e) => {e.preventDefault()
        setBenchAccordion(benchAccordion === 1 ? null : 1)
      }} className="dropdown-item">
        Bench Sales
      </Link>

      {/* ----- level-2 inside Bench Sales ----- */}
      {/* Bench Sales – already wrapped by benchAccordion === 1 */}
<ul className="sub-menu" style={{ display: benchAccordion === 1 ? "block" : "none" }}>
  <li>
    <Link className={isActive("/Staffing_recruitment")} href="/Staffing_recruitment">
      Staffing & Recruiting
    </Link>
  </li>

  {/* ------- Job Types ------- */}
  <li className={`has-children ${benchSubAccordion === 1 ? "active" : ""}`}>
    <span
      className="menu-expand"
      onClick={() =>
        setBenchSubAccordion(benchSubAccordion === 1 ? null : 1)
      }
    >
      <i className="arrow-small-down"></i>
    </span>
    <Link href="#" onClick={(e) => {e.preventDefault()
      setBenchSubAccordion(benchSubAccordion === 1 ? null : 1)
     }} className="dropdown-item">
      Job Types
    </Link>

    <ul className="sub-menu" style={{ display: benchSubAccordion === 1 ? "block" : "none" }}>
      <li><Link className={isActive("/W2-Fulltime")} href="/W2-Fulltime">W2 Full Time</Link></li>
      <li><Link className={isActive("/W2-Contract")} href="/W2-Contract">W2 Contract</Link></li>
      <li><Link className={isActive("/C2C-Corp")} href="/C2C-Corp">C2C Corp-to-Corp</Link></li>
      <li><Link className={isActive("/C2C-hire")} href="/C2C-hire">C2H Contract-to-Hire</Link></li>
    </ul>
  </li>

  {/* --- Administrative Services --- */}
  <li className={`has-children ${benchSubAccordion === 2 ? "active" : ""}`}>
    <span
      className="menu-expand"
      onClick={() =>
        setBenchSubAccordion(benchSubAccordion === 2 ? null : 2)
      }
    >
      <i className="arrow-small-down"></i>
    </span>
    <Link href="#" onClick={(e) => {e.preventDefault()
       setBenchSubAccordion(benchSubAccordion === 2 ? null : 2)
     }} className="dropdown-item">
      Administrative Services
    </Link>

    <ul className="sub-menu" style={{ display: benchSubAccordion === 2 ? "block" : "none" }}>
      <li><Link className={isActive("/Resume-Formating")} href="/Resume-Formating">Resume Formatting</Link></li>
      <li><Link className={isActive("/page-market-your-profile")} href="/page-market-your-profile">Market Your Profile</Link></li>
      <li><Link className={isActive("/Interview-Training")} href="/Interview-Training">Interview Training</Link></li>
      <li><Link className={isActive("/Background-check")} href="/Background-check">Background Check & Onboarding</Link></li>
    </ul>
  </li>
</ul>

    </li>

    <li><Link className={isActive("/page-Alumni")} href="/page-Alumni">Alumni</Link></li>
    <li><Link className={isActive("/page-AoG")} href="/page-AoG">AOG</Link></li>
  </ul>
</li>


                        {/* Back Office */}
                        <li>
                          <Link
                            className={isActive("/Back_office_support")}
                            href="/Back_office_support"
                          >
                            Back Office Support
                          </Link>
                        </li>

                        {/* Branding Solutions */}
                        <li
                          className={`has-children ${
                            nestedAccordion === 5 ? "active" : ""
                          }`}
                        >
                          <span
                            className="menu-expand"
                            onClick={() =>
                              setNestedAccordion(
                                nestedAccordion === 5 ? null : 5
                              )
                            }
                          >
                            <i className="arrow-small-down"></i>
                          </span>
                          <Link
                            className={`nav-color fw-bold d-flex align-items-center ${
                              isActiveSection(["/branding-solutions"])
                                ? "active-item"
                                : ""
                            }`}
                            href="#"
                            onClick={(e) => {e.preventDefault()
                              setNestedAccordion(
                                nestedAccordion === 5 ? null : 5
                              )
                            }}
                          >
                            Branding Solutions
                          </Link>
                          <ul
                            className="sub-menu"
                            style={{
                              display: nestedAccordion === 5 ? "block" : "none",
                            }}
                          >
                            <li>
                              <Link
                                className={isActive(
                                  "/branding-solutions?id=Embroidery_Digitizing"
                                )}
                                href="/branding-solutions?id=Embroidery_Digitizing"
                              >
                                Embroidery Digitizing
                              </Link>
                            </li>
                            <li>
                              <Link
                                className={isActive(
                                  "/branding-solutions?id=Vector_Artwork"
                                )}
                                href="/branding-solutions?id=Vector_Artwork"
                              >
                                Vector Artwork
                              </Link>
                            </li>
                            <li>
                              <Link
                                className={isActive(
                                  "/branding-solutions?id=Image_Editing_Processing"
                                )}
                                href="/branding-solutions?id=Image_Editing_Processing"
                              >
                                Image Editing
                              </Link>
                            </li>
                            <li>
                              <Link
                                className={isActive(
                                  "/branding-solutions?id=Document_Products"
                                )}
                                href="/branding-solutions?id=Document_Products"
                              >
                                Document Products
                              </Link>
                            </li>
                          </ul>
                        </li>

                        {/* Digital Marketing */}
                        <li
                          className={`has-children ${
                            nestedAccordion === 6 ? "active" : ""
                          }`}
                        >
                          <span
                            className="menu-expand"
                            onClick={() =>
                              setNestedAccordion(
                                nestedAccordion === 6 ? null : 6
                              )
                            }
                          >
                            <i className="arrow-small-down"></i>
                          </span>
                          <Link
                            className={`nav-color fw-bold d-flex align-items-center ${
                              isActiveSection([
                                "/Digital_marketing1",
                                "/Digital_marketing2",
                                "/Digital_marketing3",
                                "/Digital_marketing4",
                                "/Digital_marketing5",
                                "/Digital_marketing6",
                                "/Digital_marketing7",
                                "/Digital_marketing8",
                              ])
                                ? "active-item"
                                : ""
                            }`}
                            href="#"
                            onClick={(e) => {e.preventDefault()
                              setNestedAccordion(
                                nestedAccordion === 6 ? null : 6
                              )
                            }}
                          >
                            Digital Marketing
                          </Link>
                          <ul
                            className="sub-menu"
                            style={{
                              display: nestedAccordion === 6 ? "block" : "none",
                            }}
                          >
                            <li>
                              <Link
                                className={isActive(
                                  "/Digital_marketing1?id=Website_design"
                                )}
                                href="/Digital_marketing1?id=Website_design"
                              >
                                Website Design
                              </Link>
                            </li>
                            <li>
                              <Link
                                className={isActive("/Digital_marketing2")}
                                href="/Digital_marketing2"
                              >
                                Social Media Marketing
                              </Link>
                            </li>
                            <li>
                              <Link
                                className={isActive("/Digital_marketing3")}
                                href="/Digital_marketing3"
                              >
                                Social Media Management
                              </Link>
                            </li>
                            <li>
                              <Link
                                className={isActive("/Digital_marketing4")}
                                href="/Digital_marketing4"
                              >
                                SEO & SEM
                              </Link>
                            </li>
                            <li>
                              <Link
                                className={isActive("/Digital_marketing5")}
                                href="/Digital_marketing5"
                              >
                                Email Marketing
                              </Link>
                            </li>
                            <li>
                              <Link
                                className={isActive("/Digital_marketing6")}
                                href="/Digital_marketing6"
                              >
                                Content Marketing
                              </Link>
                            </li>
                            <li>
                              <Link
                                className={isActive("/Digital_marketing7")}
                                href="/Digital_marketing7"
                              >
                                Print & Video Ads
                              </Link>
                            </li>
                            <li>
                              <Link
                                className={isActive("/Digital_marketing8")}
                                href="/Digital_marketing8"
                              >
                                Custom Digital Marketing
                              </Link>
                            </li>
                          </ul>
                        </li>

                        {/* Alumni */}
                        <li>
                          <Link
                            className={isActive("/page-Alumni")}
                            href="/page-Alumni"
                          >
                            Alumni
                          </Link>
                        </li>
                      </ul>
                    </li>

                    <li
                      className={`has-children ${
                        isAccordion === 8 ? "active" : ""
                      }`}
                    >
                      <span
                        className="menu-expand"
                        onClick={() => handleAccordion(8)}
                      >
                        <i className="arrow-small-down"></i>
                      </span>
                      <Link
                        className={`nav-color fw-bold d-flex align-items-center ${ pathname === "/careers" ? "active-item" : "" }`}
                        href="/careers"
                        role="button"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                      >
                        Careers
                      </Link>
                      {/* <ul className="sub-menu" style={{ display: `${isAccordion == 8 ? "block" : "none"}` }}>
												<li><Link href="/page-blog-1">Blog v.1</Link></li>
												<li><Link href="/page-blog-2">Blog v.2</Link></li>
												<li><Link href="/page-blog-details">Blog details</Link></li>
											</ul> */}
                    </li>
       
                    <li
                      className={`has-children ${
                        isAccordion === 9 ? "active" : ""
                      }`}
                    >
                      <span
                        className="menu-expand"
                        onClick={() => handleAccordion(9)}
                      >
                        <i className="arrow-small-down"></i>
                      </span>
                      <Link
                        className={`nav-color fw-bold d-flex align-items-center ${
                          pathname === "/gallary" ? "active-item" : ""
                        }`}
                        href="/gallary" 
                        role="button"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                      >
                        Gallery
                      </Link>
                      {/* <ul className="sub-menu" style={{ display: `${isAccordion == 8 ? "block" : "none"}` }}>
												<li><Link href="/page-blog-1">Blog v.1</Link></li>
												<li><Link href="/page-blog-2">Blog v.2</Link></li>
												<li><Link href="/page-blog-details">Blog details</Link></li>
											</ul> */}
                    </li>
       
                    <li
                      className={`has-children ${
                        isAccordion === 10 ? "active" : ""
                      }`}
                    >
                      <span
                        className="menu-expand"
                        onClick={() => handleAccordion(10)}
                      >
                        <i className="arrow-small-down"></i>
                      </span>
                      <Link
                        className={`nav-color fw-bold d-flex align-items-center ${
                          pathname === "/page-contact-1" ? "active-item" : ""
                        }`}
                        href="/page-contact-1"
                      >
                        Contact
                      </Link>
                      {/* <ul className="sub-menu" style={{ display: `${isAccordion == 9 ? "block" : "none"}` }}>
												<li><Link href="/page-case-study">Case Study</Link></li>
												<li><Link href="/page-case-study-details">Case study details</Link></li>
											</ul> */}
                    </li>
                    <li
                      className={`has-children ${
                        isAccordion === 11 ? "active" : ""
                      }`}
                    >
                      <span
                        className="menu-expand"
                        onClick={() => handleAccordion(11)}
                      >
                        <i className="arrow-small-down"></i>
                      </span>
                      <Link
                        className={` nav-color fw-bold d-flex align-items-center ${
                          isAuthActive() ? "active-item" : ""
                        }`}
                        href="#"
                      >
                        Authentication
                      </Link>
                      <ul
                        className="sub-menu"
                        style={{
                          display: `${isAccordion == 11 ? "block" : "none"}`,
                        }}
                      >
                        <li>
                          <Link
                            className={`dropdown-item ${isActive(
                              "/page-register"
                            )}`}
                            href="/page-register"
                          >
                            Register
                          </Link>
                        </li>
                        <li>
                          <Link
                            className={`dropdown-item ${isActive(
                              "/page-login"
                            )}`}
                            href="/page-login"
                          >
                            Sign in
                          </Link>
                        </li>
                      </ul>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
