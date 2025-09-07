import Link from "next/link"
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function Menu() {
  const [isMounted, setIsMounted] = useState(false);
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Debug function to help with troubleshooting
  const debugLog = (message: string, data?: any) => {
    if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
      console.log(`[Navigation Debug] ${message}`, data);
    }
  };

  // Check if a specific path is active
  const isActive = (path: string): string => {
    if (!isMounted || !pathname) return "";
    
    // Handle exact matches
    if (pathname === path) {
      debugLog(`Exact match found for path: ${path}`);
      return "active-subitem";
    }
    
    // Handle query parameter matches for service pages
    if (path.includes('?') && pathname) {
      const [pathPart, queryPart] = path.split('?');
      if (pathname === pathPart) {
        const currentParams = searchParams || new URLSearchParams();
        const expectedParams = new URLSearchParams(queryPart);
        
        // Check if all expected query parameters match
        let matches = true;
        expectedParams.forEach((value, key) => {
          if (currentParams.get(key) !== value) {
            matches = false;
          }
        });
        
        if (matches) {
          debugLog(`Query parameter match found for path: ${path}`);
          return "active-subitem";
        }
      }
    }
    
    return "";
  };

  // Check if current path is under a main section
  const isActiveSection = (paths: string[]): boolean => {
    if (!pathname) return false;
    
    const isActive = paths.some(path => {
      if (path.includes('?')) {
        const [pathPart, queryPart] = path.split('?');
        if (pathname === pathPart) {
          const currentParams = searchParams || new URLSearchParams();
          const expectedParams = new URLSearchParams(queryPart);
          
          let matches = true;
          expectedParams.forEach((value, key) => {
            if (currentParams.get(key) !== value) {
              matches = false;
            }
          });
          return matches;
        }
        return false;
      }
      // Only exact matches for sections to prevent cross-contamination
      return pathname === path;
    });
    
    if (isActive) {
      debugLog(`Section active for paths:`, paths);
    }
    
    return isActive;
  };

  // Check if Services section is active
  const isServicesActive = (): boolean => {
    const servicePaths = [
      '/section-AI_and_IT_Solution',
      '/Application-devlopment',
      '/section-cyber_security',
      '/section-Us_IT_and_Non_IT',
      '/section-Canada_IT_Non_IT',
      '/call-center-services',
      '/Medical-Revenue-Cycle-Management',
      '/telehealth',
      '/W2-Fulltime',
      '/W2-Contract',
      '/C2C-Corp',
      '/C2C-hire',
      '/Resume-Formating',
      '/page-market-your-profile',
      '/Interview-Training',
      '/Background-check',
      '/page-Alumni',
      '/page-AoG',
      '/Staffing_recruitment',
      '/Back_office_support',
      '/branding-solutions',
      '/Digital_marketing1',
      '/Digital_marketing2',
      '/Digital_marketing3',
      '/Digital_marketing4',
      '/Digital_marketing5',
      '/Digital_marketing6',
      '/Digital_marketing7',
      '/Digital_marketing8'
    ];
    
    const isActive = isActiveSection(servicePaths);
    debugLog(`Services section active: ${isActive}`, { pathname, searchParams: searchParams?.toString() });
    return isActive;
  };

  // Check if About Us section is active
  const isAboutActive = (): boolean => {
    const aboutPaths = [
      '/page-about',
      '/page-achivement',
      '/page-process',
      '/page-case-study-details',
      '/page-industry-we_work'
    ];
    
    const isActive = isActiveSection(aboutPaths);
    debugLog(`About section active: ${isActive}`, { pathname });
    return isActive;
  };

  // Check if Careers section is active
  const isCareersActive = (): boolean => {
    const isActive = pathname === '/careers';
    debugLog(`Careers section active: ${isActive}`, { pathname });
    return isActive;
  };

  // Check if Gallery section is active
  const isGalleryActive = (): boolean => {
    const isActive = pathname === '/gallary';
    debugLog(`Gallery section active: ${isActive}`, { pathname });
    return isActive;
  };

  // Check if Contact section is active
  const isContactActive = (): boolean => {
    const isActive = pathname === '/page-contact-1';
    debugLog(`Contact section active: ${isActive}`, { pathname });
    return isActive;
  };

  // Check if Home section is active
  const isHomeActive = (): boolean => {
    const isActive = pathname === '/';
    debugLog(`Home section active: ${isActive}`, { pathname });
    return isActive;
  };

  if (!isMounted) {
    return null;
  }

	return (
		<>
			<div className="d-none d-lg-flex">
        <ul className="navbar-nav mx-auto align-items-lg-center" style={{gap:"2rem"}}>
					<li className="nav-item dropdown menu-item-has-children">
            <Link 
              className={`nav-color fw-bold d-flex align-items-center ${isHomeActive() ? "active-item" : ""}`}
              href="/" 
              role="button" 
              data-bs-toggle="dropdown" 
              aria-expanded="false"
            >
							Home
						</Link>
          </li>
   <li className="nav-item dropdown">
            <Link
              className={`nav-bar nav-color fw-bold d-flex align-items-center ${isServicesActive() ? "active-item" : ""}`}
              href="#"
              role="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
              style={{marginLeft:"5px"}}
            >
						What we do 
						</Link>
            <div className="dropdown-menu p-4">
              <ul className="list-unstyled m-0">
                <li className="dropdown-submenu">
                  <Link className={`dropdown-item job-type-child ${isActiveSection(["/section-AI_and_IT_Solution", "/Application-devlopment"]) ? "active-subitem" : ""}`} href="#">IT & AI Solutions</Link>
                  <ul className="dropdown-menu">
                    <li>
                      <Link className={`dropdown-item ${isActive("/section-AI_and_IT_Solution")}`} href="/section-AI_and_IT_Solution">IT & AI Solutions</Link>
                    </li>
                    <li>
                      <Link className={`dropdown-item ${isActive("/Application-devlopment")}`} href="/Application-devlopment">Application Development</Link>
                    </li>
                    
                    
                  </ul>
                </li>
                <li>
                  <Link className={`dropdown-item ${isActive("/section-cyber_security")}`} href="/section-cyber_security">Cyber Security</Link>
                </li>
                <li className="dropdown-submenu">
                  <Link 
                    className={`dropdown-item job-type-child ${isActiveSection(['/call-center-services']) ? "active-subitem" : ""}`}
                    href="#"
                  >
                    Call Center Services
								</Link>
                  <ul className="dropdown-menu">
                    <li>
                      <Link className={`dropdown-item ${isActive("/call-center-services?id=Lead_Generation")}`} href="/call-center-services?id=Lead_Generation"> Lead Generation</Link>
                    </li>
                    <li>
                      <Link className={`dropdown-item ${isActive("/call-center-services?id=Inbound_Call_Center")}`} href="/call-center-services?id=Inbound_Call_Center">Inbound Call Center</Link>
                    </li>
                    <li>
                      <Link className={`dropdown-item ${isActive("/call-center-services?id=Outbound_Call_Center")}`} href="/call-center-services?id=Outbound_Call_Center">Outbound Call Center</Link>
                    </li>
                    <li>
                      <Link className={`dropdown-item ${isActive("/call-center-services?id=Telemarketing_Services")}`} href="/call-center-services?id=Telemarketing_Services">Telemarketing Services</Link>
                    </li>
                    <li>
                      <Link className={`dropdown-item ${isActive("/call-center-services?id=Customer_Care_Support")}`}  href="/call-center-services?id=Customer_Care_Support">Customer Care Support</Link>
                    </li>
                    <li>
                      <Link className={`dropdown-item ${isActive("/call-center-services?id=Email_Support")}`} href="/call-center-services?id=Email_Support">Email Support Services</Link>
                    </li>
                    <li>
                      <Link className={`dropdown-item ${isActive("/call-center-services?id=Chat_Support_Services")}`} href="/call-center-services?id=Chat_Support_Services">Chat Support Services</Link>
                    </li>
                    <li>
                      <Link className={`dropdown-item ${isActive("/call-center-services?id=Tech_Support")}`} href="/call-center-services?id=Tech_Support">Tech_Support</Link>
                    </li>
                    <li>
                      <Link className={`dropdown-item ${isActive("/call-center-services?id=Customer_Acquisition_Retention")}`} href="/call-center-services?id=Customer_Acquisition_Retention">Customer Acquisition & Retention Services</Link>
                    </li>
                    <li>
                      <Link className={`dropdown-item ${isActive("/call-center-services?id=Loyalty_Management")}`} href="/call-center-services?id=Loyalty_Management">  Loyalty Management
								</Link>
								</li>
                  </ul>
                </li>
                <li className="dropdown-submenu">
                  <Link 
                    className={`dropdown-item Revenue_Cycle_Management ${isActiveSection(['/Medical-Revenue-Cycle-Management', '/telehealth']) ? "active-subitem" : ""}`}
                    href="#"
                  >
                   Medical Revenue Cycle Management
								</Link>
                  <ul className="dropdown-menu">
                   
                    <li>
                      <Link className={`dropdown-item ${isActive("/Medical-Revenue-Cycle-Management?id=Medical_data_entry")}`} href="/Medical-Revenue-Cycle-Management?id=Medical_data_entry">Medical Data Entry</Link>
                    </li>
                    <li>
                      <Link className={`dropdown-item ${isActive("/Medical-Revenue-Cycle-Management?id=Medical_Record_Indexing")}`} href="/Medical-Revenue-Cycle-Management?id=Medical_Record_Indexing">Medical Record Indexing</Link>
                    </li>
                    <li>
                      <Link className={`dropdown-item ${isActive("/Medical-Revenue-Cycle-Management?id=Medical_Billing_Solutions")}`} href="/Medical-Revenue-Cycle-Management?id=Medical_Billing_Solutions">Medical Billing Solutions</Link>
                    </li>
                    <li>
                      <Link className={`dropdown-item ${isActive("/Medical-Revenue-Cycle-Management?id=Medical_Coding_Service")}`} href="/Medical-Revenue-Cycle-Management?id=Medical_Coding_Service">Medical Coding Service</Link>
                    </li>
                    <li>
                    <Link className={`dropdown-item ${isActive("/telehealth")}`} href="/telehealth">Telehealth & Telemedicine Billing Services</Link>
                    </li>
                    
                    <li>
                      <Link className={`dropdown-item ${isActive("/Medical-Revenue-Cycle-Management?id=Dental_Insurance_Eligibility_Verification")}`} href="/Medical-Revenue-Cycle-Management?id=Dental_Insurance_Eligibility_Verification">Dental Insurance Eligibility Verification</Link>
                    </li>
                    <li>
                      <Link className={`dropdown-item ${isActive("/Medical-Revenue-Cycle-Management?id=Dental_Billing_Solutions")}`} href="/Medical-Revenue-Cycle-Management?id=Dental_Billing_Solutions">Dental Billing Solutionss</Link>
                    </li>
                    
                  
                  </ul>
								</li>
                <li className="dropdown-submenu">
                  <Link 
                    className={`dropdown-item Administrative-type-child ${isActiveSection(['/section-Us_IT_and_Non_IT', '/section-Canada_IT_Non_IT', '/Staffing_recruitment', '/W2-Fulltime', '/W2-Contract', '/C2C-Corp', '/C2C-hire', '/page-market-your-profile', '/Resume-Formating', '/Interview-Training', '/Background-check']) ? "active-subitem" : ""}`}
                    href="#"
                    style={{ marginRight:"20px"}}
                  >
                   Recruitment Process Outsourcing
								</Link>
                  <ul className="dropdown-menu">
                      <li>
                      <Link className={`dropdown-item ${isActive("/section-Us_IT_and_Non_IT")}`} href="/section-Us_IT_and_Non_IT">US IT and non IT solutions</Link>
                      </li>
                     <li>
                      <Link className={`dropdown-item ${isActive("/section-Canada_IT_Non_IT")}`} href="/section-Canada_IT_Non_IT">Canada IT and non IT solutions</Link>
								     </li>
                    <li className="dropdown">
                      <Link className={`dropdown-item job-type-child ${isActiveSection(['/Staffing_recruitment', '/W2-Fulltime', '/W2-Contract', '/C2C-Corp', '/C2C-hire', '/page-market-your-profile', '/Resume-Formating', '/Interview-Training', '/Background-check'])}`} href="/Interview-Training">Bench Sales
								</Link>
                      <ul className="dropdown-menu">
                    <li>
                      <Link className={`dropdown-item ${isActive("/Staffing_recruitment")}`} href="/Staffing_recruitment">Staffing & Recruiting</Link>
                    </li>
                    <li className="dropdown-submenu"> 
                      <Link className={`dropdown-item job-type-child ${isActiveSection(['/W2-Fulltime', '/W2-Contract', '/C2C-Corp', '/C2C-hire'])}`} href="/page-market-your-profile">Job Types</Link>
                      <ul className="dropdown-menu">
                    <li>
                      <Link className={`dropdown-item ${isActive("/W2-Fulltime")}`} href="/W2-Fulltime">W2 Full time</Link>
                    </li>
                    <li>
                      <Link className={`dropdown-item ${isActive("/W2-Contract")}`} href="/W2-Contract">W2 Contract (Short & Long)</Link>
                    </li>
                    <li>
                      <Link className={`dropdown-item ${isActive("/C2C-Corp")}`} href="/C2C-Corp">C2C Corp to Corp</Link>
                    </li>
                    <li>
                      <Link className={`dropdown-item ${isActive("/C2C-hire")}`} href="/C2C-hire">C2H Contract to Hire</Link>
                    </li>
                      </ul>
								    </li>
                    <li className="dropdown-submenu"> 
                      <Link className={`dropdown-item Administrative-type-child ${isActiveSection(['/Resume-Formating', '/page-market-your-profile', '/Interview-Training', '/Background-check'])}`} href="/Interview-Training">Administrative Service</Link>

                      <ul className="dropdown-menu">
                    <li>
                      <Link className={`dropdown-item ${isActive("/Resume-Formating")}`} href="/Resume-Formating">Resume Formatting</Link>
                    </li>
                    <li>
                      <Link className={`dropdown-item ${isActive("/page-market-your-profile")}`} href="/page-market-your-profile">Market Your Profile (Short & Long)</Link>
                    </li>
                    <li>
                      <Link className={`dropdown-item ${isActive("/Interview-Training")}`} href="/Interview-Training">Interview Training</Link>
                    </li>
                    <li>
                      <Link className={`dropdown-item ${isActive("/Background-check")}`} href="/Background-check">Background Check & Onboarding</Link>
								</li>
                    </ul>
								</li>
                    
                    <li>
                      <Link className={`dropdown-item ${isActive("/page-Alumni")}`} href="/page-Alumni">Alumni</Link>
								</li>
                    <li>
                      <Link className={`dropdown-item ${isActive("/page-AoG")}`} href="/page-AoG">AOG</Link>
								</li>
							</ul>
                    </li>
                        
                  </ul>
                </li>
                <li>
                  <Link className={`dropdown-item ${isActive("/Back_office_support")}`} href="/Back_office_support">Back Office Support</Link>
					</li>
                <li className="dropdown-submenu">
                  <Link 
                    className={`dropdown-item Administrative-type-child ${isActiveSection(['/branding-solutions']) ? "active-subitem" : ""}`}
                    href="#"
                    style={{ marginRight:"20px"}}
                  >
                  Branding Solutions
						</Link>
                  <ul className="dropdown-menu">
                    <li>
                      <Link className={`dropdown-item ${isActive("/branding-solutions?id=Embroidery_Digitizing")}`} href="/branding-solutions?id=Embroidery_Digitizing">Embroidery Digitizing</Link>
                    </li>
                    <li>
                      <Link className={`dropdown-item ${isActive("/branding-solutions?id=Vector_Artwork")}`} href="/branding-solutions?id=Vector_Artwork">Vector Artwork</Link>
                    </li>
                    <li>
                      <Link className={`dropdown-item ${isActive("/branding-solutions?id=Image_Editing_Processing")}`} href="/branding-solutions?id=Image_Editing_Processing">Image Editing & Processing</Link>
                    </li>
                    <li>
                      <Link className={`dropdown-item ${isActive("/branding-solutions?id=Document_Products")}`} href="/branding-solutions?id=Document_Products">Document Product</Link>
                    </li>
                  </ul>
                </li>
                <li className="dropdown-submenu">
                  <Link 
                    className={`dropdown-item Administrative-type-child ${isActiveSection(['/Digital_marketing1', '/Digital_marketing2', '/Digital_marketing3', '/Digital_marketing4', '/Digital_marketing5', '/Digital_marketing6', '/Digital_marketing7', '/Digital_marketing8']) ? "active-subitem" : ""}`}
                    href="#"
                    style={{ marginRight:"20px"}}
                  >
                  Digital Marketing
									</Link>
                  <ul className="dropdown-menu">
                    <li>
                      <Link className={`dropdown-item ${isActive("/Digital_marketing1?id=Website_design")}`} href="/Digital_marketing1?id=Website_design">Website Design</Link>
                    </li>
                    <li>
                      <Link className={`dropdown-item ${isActive("/Digital_marketing2")}`} href="/Digital_marketing2">Social Media Marketing</Link>
                    </li>
                    <li>
                      <Link className={`dropdown-item ${isActive("/Digital_marketing3")}`} href="/Digital_marketing3">Social Media Management</Link>
                    </li>
                    <li>
                      <Link className={`dropdown-item ${isActive("/Digital_marketing4")}`} href="/Digital_marketing4">SEO & SEM</Link>
                    </li>
                    <li>
                      <Link className={`dropdown-item ${isActive("/Digital_marketing5")}`} href="/Digital_marketing5">Email Marketing</Link>
                    </li>
                    <li>
                      <Link className={`dropdown-item ${isActive("/Digital_marketing6")}`} href="/Digital_marketing6">Content Marketing</Link>
                    </li>
                    <li>
                      <Link className={`dropdown-item ${isActive("/Digital_marketing7")}`} href="/Digital_marketing7">Print & Videos Ads</Link>
                    </li>
                    <li>
                      <Link className={`dropdown-item ${isActive("/Digital_marketing8")}`} href="/Digital_marketing8">Customized Digital Marketing</Link>
                    </li>
                  </ul>
								</li>
                <li>
                  <Link className={`dropdown-item ${isActive("http://www.winaxisvidfox.com/")}`} href="http://www.winaxisvidfox.com/">2D Animation Solutions</Link>
								</li>
							</ul>
						</div>
					</li>
          <li className="nav-item dropdown">
            <Link
              className={`nav-bar nav-color fw-bold d-flex align-items-center ${isAboutActive() ? "active-item" : ""}`}
              href="#"
              role="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
						  About Winaxis 
						</Link>
            <div className="dropdown-menu p-4">
              <ul className="list-unstyled m-0">
                <li>
                  <Link className={`dropdown-item ${isActive("/page-about")}`} href="/page-about">Company</Link>
                </li>
                <li>
                  <Link className={`dropdown-item ${isActive("/page-industry-we_work")}`} href="/page-industry-we_work">Industry </Link>
                </li>
														</ul>
													</div>
          </li>

          <li className="nav-item dropdown menu-item-has-children">
            <Link 
              className={`nav-color fw-bold d-flex align-items-center ${isCareersActive() ? "active-item" : ""}`}
              href="/careers" 
              role="button" 
              data-bs-toggle="dropdown" 
              aria-expanded="false"
            >
              Careers
									</Link>
								</li>
          <li className="nav-item dropdown menu-item-has-children">
            <Link 
              className={`nav-color fw-bold d-flex align-items-center ${isGalleryActive() ? "active-item" : ""}`}
              href="/gallary" 
              role="button" 
              data-bs-toggle="dropdown" 
              aria-expanded="false"
            >
              Gallery
            </Link>
					</li>
					
					<li className="nav-item">
            <Link 
               className={`nav-color fw-bold d-flex align-items-center ${isContactActive() ? "active-item" : ""}`}
              href="/page-contact-1"
            >
              Contact us
            </Link>
					</li>
				</ul>
			</div>
		</>
  );
}
