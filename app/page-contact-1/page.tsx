"use client";
import Layout from "@/components/layout/Layout";
import CountUp from "react-countup";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";

export default function PageContact1() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Sample data - replace with your actual data
  const subjects = [
    { value: "staffing", label: "Staffing & Recruiting" },
    { value: "job-types", label: "Job Types" },
    { value: "admin-services", label: "Administrative Services" },
    { value: "alumni", label: "Alumni" },
    { value: "startup", label: "Startup Services" },
    { value: "agency", label: "Agency Services" },
    { value: "creative", label: "Creative Services" },
    { value: "consulting", label: "Consulting" },
    { value: "it-services", label: "IT Services" },
    { value: "pricing", label: "Pricing" },
  ];

  // Filter subjects based on search term
  const filteredSubjects = subjects.filter(
    (subject) => subject.label.toLowerCase().includes(searchTerm.toLowerCase()) || subject.value.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Handle subject selection
  const handleSubjectSelect = (value: string, label: string) => {
    setSelectedSubject(label);
    setSearchTerm("");
    setIsDropdownOpen(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <>
      <Layout>
        <section className="section-page-header py-10 fix position-relative">
          <div className="container position-relative z-1">
            <div className="text-start">
              <h3>Contact</h3>
              <div className="d-flex">
                <Link href="#">
                  <p className="mb-0 text-900">Home</p>
                </Link>
                <svg className="mx-3 mt-1" xmlns="http://www.w3.org/2000/svg" width={8} height={13} viewBox="0 0 8 13" fill="none">
                  <path
                    className="stroke-dark"
                    d="M1 1.5L6.5 6.75L1 12"
                    stroke="#111827"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <p className="text-primary mb-0">Contact</p>
              </div>
            </div>
          </div>
          <img className="position-absolute bottom-0 start-0 end-0 top-0 z-0" src="/assets/imgs/page-header/bg-line.png" alt="winaxis" />
          <div className="bouncing-blobs-container">
            <div className="bouncing-blobs-glass" />
            <div className="bouncing-blobs">
              <div className="position-absolute top-0 start-0 translate-middle-y bouncing-blob--green" />
              <div className="position-absolute top-0 end-0 bouncing-blob--primary" />
            </div>
          </div>
        </section>
        {/* Contact 4*/}
        {/*<section className="section-contact-4 bg-4 section-padding">
					<div className="container">
						<div className="row">
							<div className="col-lg-6">
								<div className="pe-lg-8 me-lg-auto mb-5 mb-lg-0">
									<h6 className="text-primary">Reach Out</h6>
									<h3 className="orange-1 ds-3">We look forward to <span> hearing from you.</span></h3>
									<p className="fs-5">Schedule a demo, inquire, or reach out here. For job opportunities at Iori Corporation, explore our careers page</p>
								</div>
							</div>
							<div className="col-lg-6">
								<div className="rounded-4 border border-5 border-white zoom-img mb-5">
									<img className="rounded-4 w-100" src="/assets/imgs/contact-4/img-1.png" alt="winaxis" />
								</div>
							</div>
							<div className="col-lg-4">
								<div className="rounded-4 border border-5 border-white zoom-img mb-5 mb-lg-0">
									<img className="rounded-4 w-100" src="/assets/imgs/contact-4/img-2.png" alt="winaxis" />
								</div>
							</div>
							<div className="col-lg-4">
								<div className="h-100 bg-primary rounded-4 d-flex align-items-center justify-content-center border position-relative border-5 fix border-white py-5">
									<div className="position-relative z-1 fix">
										<div className="d-flex justify-content-center">
											<img src="/assets/imgs/hero-1/avatar-1.png" alt="winaxis" />
											<img className="avt-hero" src="/assets/imgs/hero-1/avatar-2.png" alt="winaxis" />
											<img className="avt-hero" src=" assets/imgs/hero-1/avatar-3.png" alt="winaxis" />
										</div>
										<h1 className="count fw-black text-white my-0">+<span className="odometer" /><CountUp end={500} enableScrollSpy={true} />k</h1>
										<p className="fs-5 text-100-keep mb-0">Users Active / Month</p>
									</div>
									<img className="position-absolute top-50 start-50 translate-middle z-0" src="/assets/imgs/contact-4/img-bg-1.png" alt="winaxis" />
								</div>
							</div>
							<div className="col-lg-4">
								<div className="rounded-4 border border-5 border-white zoom-img mt-5 mt-lg-0">
									<img className="rounded-4 w-100" src="/assets/imgs/contact-4/img-3.png" alt="winaxis" />
								</div>
							</div>
						</div>
					</div>
				</section>*/}
        {/* Contact 5*/}
        {/*<section className="section-contact-5  section-padding">
					<div className="container">
						<div className="row">
							<div className="col-12 col-md-6 col-lg-3 mb-5 mb-md-0">
								<div className="feature-item mb-5 mb-lg-0 pe-5 hover-up">
									<div className="bg-primary-soft icon-flip position-relative icon-shape icon-xxl rounded-3 mb-4">
										<div className="icon">
											<img src="/assets/imgs/contact-5/icon-1.svg" alt="winaxis" />
										</div>
									</div>
									<h6>Help  support</h6>
									<p className="text-500">
										Email <span className="text-900">support@alithemes.com</span> For <br />
										help with a current product or <br />
										service or refer to FAQs and developer tools
									</p>
								</div>
							</div>
							<div className="col-12 col-md-6 col-lg-3 mb-5 mb-md-0">
								<div className="feature-item mb-5 mb-lg-0 pe-5 hover-up">
									<div className="bg-primary-soft icon-flip position-relative icon-shape icon-xxl rounded-3 mb-4">
										<div className="icon">
											<img src="/assets/imgs/contact-5/icon-2.svg" alt="winaxis" />
										</div>
									</div>
									<h6>Call Us</h6>
									<p className="text-500">
										Call us to speak to a member of our team. <br />
										(+01) 234 567 89 <br />
										(+01) 456 789 21
									</p>
								</div>
							</div>
							<div className="col-12 col-md-6 col-lg-3 mb-5 mb-md-0">
								<div className="feature-item mb-5 mb-lg-0 pe-5 hover-up">
									<div className="bg-primary-soft icon-flip position-relative icon-shape icon-xxl rounded-3 mb-4">
										<div className="icon">
											<img src="/assets/imgs/contact-5/icon-3.svg" alt="winaxis" />
										</div>
									</div>
									<h6>Business Department</h6>
									<p className="text-500">
										Contact the sales department about cooperation projects <br />
										(+01) 789 456 23
									</p>
								</div>
							</div>
							<div className="col-12 col-md-6 col-lg-3 mb-5 mb-md-0">
								<div className="feature-item mb-5 mb-lg-0 pe-5 hover-up">
									<div className="bg-primary-soft icon-flip position-relative icon-shape icon-xxl rounded-3 mb-4">
										<div className="icon">
											<img src="/assets/imgs/contact-5/icon-4.svg" alt="winaxis" />
										</div>
									</div>
									<h6>Global branch</h6>
									<p className="text-500">
										Contact us to open our branches globally. <br />
										(+01) 234 567 89 <br />
										(+01) 456 789 23
									</p>
								</div>
							</div>
						</div>
					</div>
				</section>
				{/* Contact 1*/}
        <section className="section-contact-1 position-relative section-padding">
          <div className="container position-relative z-1">
            <div className="row">
              <div className="col-lg-6">
                <div className="d-flex align-items-center justify-content-center bg-primary-soft-keep ">
                  {/*<img src="/assets/imgs/features-1/dots.png" alt="winaxis" />*/}
                  {/*<span className="tag-spacing fs-7 fw-bold text-linear-2 ms-2 text-uppercase">Contact Us</span>*/}
                </div>
                <h5 className="ds-5 mt-3 mb-3 text-black">
                  Welcome to Our Customer <span> Support</span>
                </h5>
                <span className="fs-5 fw-medium text-white">
                  We're always interested in new projects, big or small. Send us an email and we'll get in touch shortly, or phone between 8:00 am and
                  7:00 pm Monday to Saturday. <br className="d-none d-lg-block" />
                </span>
                <div className="pt-6 pb-3">
                  <h6 className="text-white mb-4">ADDRESS :</h6>
                  
                  <div className="row g-4">
                    {/* USA Office */}
                    <div className="col-12 col-md-6 col-lg-12 col-xl-6">
                      <div className="address-card p-3 rounded-3 bg-dark bg-opacity-75">
                        <h6 className="text-white mb-2 fw-bold">🇺🇸 USA</h6>
                        <p className="text-white mb-1 small">Winaxis LLC</p>
                        <p className="text-white mb-1 small">16192 Coastal HWY</p>
                        <p className="text-white mb-1 small">Lewes</p>
                        <p className="text-white mb-0 small">Delaware 19958</p>
                      </div>
                    </div>

                    {/* UK Office */}
                    <div className="col-12 col-md-6 col-lg-12 col-xl-6">
                      <div className="address-card p-3 rounded-3 bg-dark bg-opacity-75">
                        <h6 className="text-white mb-2 fw-bold">🇬🇧 UK</h6>
                        <p className="text-white mb-1 small">Winaxis Uk Ltd</p>
                        <p className="text-white mb-1 small">27 Old Glouceste Street</p>
                        <p className="text-white mb-1 small">London, WCIN 3AX</p>
                        <p className="text-white mb-0 small">United Kingdom</p>
                      </div>
                    </div>

                    {/* India - Pune Office */}
                    <div className="col-12 col-md-6 col-lg-12 col-xl-6">
                      <div className="address-card p-3 rounded-3 bg-dark bg-opacity-75">
                        <h6 className="text-white mb-2 fw-bold">🇮🇳 India - Pune</h6>
                        <p className="text-white mb-1 small">Winaxis Info Solutions Pvt Ltd</p>
                        <p className="text-white mb-1 small">Office no A/403-404</p>
                        <p className="text-white mb-1 small">The capital building</p>
                        <p className="text-white mb-1 small">Baner Pashan Link Road</p>
                        <p className="text-white mb-0 small">Baner, Pune 411045</p>
                      </div>
                    </div>

                    {/* India - Ahmedabad Office */}
                    <div className="col-12 col-md-6 col-lg-12 col-xl-6">
                      <div className="address-card p-3 rounded-3 bg-dark bg-opacity-75">
                        <h6 className="text-white mb-2 fw-bold">🇮🇳 India - Ahmedabad</h6>
                        <p className="text-white mb-1 small">Office no 607 Venus Atlantis Corporate park</p>
                        <p className="text-white mb-1 small">Beside Shell petrol pump</p>
                        <p className="text-white mb-1 small">Prahladnagar Road, Satellite</p>
                        <p className="text-white mb-0 small">Ahmedabad-380015</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="d-flex pt-3 pb-3 align-items-center">
                  {/*<div className="bg-white-keep icon-flip position-relative icon-shape icon-xxl rounded-3">
										<div className="icon">
											<img src="/assets/imgs/contact-1/icon-2.svg" alt="winaxis" />
										</div>
									</div>*/}
                  <div className="ps-5">
                    <h6 className="text-white">Toll free :</h6>
                    <p className="text-white mb-0">+1 (888) 878-4852</p>
                  </div>
                </div>
                <div className="d-flex pt-3 pb-3 align-items-center">
                  {/*<div className="bg-white-keep icon-flip position-relative icon-shape icon-xxl rounded-3">
										<div className="icon">
											<img src="/assets/imgs/contact-1/icon-3.svg" alt="winaxis" />
										</div>
									</div>*/}
                  <div className="ps-5">
                    <h6 className="text-white">Email :</h6>
                    <p className="text-white mb-0">info@winaxisstaffing.com</p>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 ps-lg-0 pt-5 pt-lg-0">
                <div className="position-relative">
                  <div className="position-relative z-2 p-3 p-md-5 p-lg-8 rounded-3 bg-primary">
                    <h3 className="text-white">Request a Free Quote</h3>
                    {/*<p className="text-white">Do you want to know more or contact our sales department?</p>*/}
                    <form action="#">
                      <div className="row mt-5">
                        <div className="col-md-6">
                          <div className="input-group d-flex align-items-center">
                            <div className="icon-input border border-end-0 rounded-2 rounded-end-0">
                              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none">
                                <path
                                  d="M12 11.25C13.7949 11.25 15.25 9.79493 15.25 8C15.25 6.20507 13.7949 4.75 12 4.75C10.2051 4.75 8.75 6.20507 8.75 8C8.75 9.79493 10.2051 11.25 12 11.25Z"
                                  stroke="white"
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                                <path
                                  d="M6.84723 19.25H17.1522C18.2941 19.25 19.1737 18.2681 18.6405 17.2584C17.856 15.7731 16.0677 14 11.9997 14C7.93174 14 6.1434 15.7731 5.35897 17.2584C4.8257 18.2681 5.70531 19.25 6.84723 19.25Z"
                                  stroke="white"
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </div>
                            <input
                              type="text"
                              className="form-control ms-0 border rounded-2 rounded-start-0 border-start-0"
                              name="name"
                              placeholder="Your name *"
                              aria-label="username"
                            />
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="input-group d-flex align-items-center mt-4 mt-md-0">
                            <div className="icon-input border border-end-0 rounded-2 rounded-end-0 ps-3">
                              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none">
                                <path
                                  d="M4.75 7.75C4.75 6.64543 5.64543 5.75 6.75 5.75H17.25C18.3546 5.75 19.25 6.64543 19.25 7.75V16.25C19.25 17.3546 18.3546 18.25 17.25 18.25H6.75C5.64543 18.25 4.75 17.3546 4.75 16.25V7.75Z"
                                  stroke="white"
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                                <path d="M5.5 6.5L12 12.25L18.5 6.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            </div>
                            <input
                              type="text"
                              className="form-control ms-0 border rounded-2 rounded-start-0 border-start-0"
                              name="name"
                              placeholder="Your email"
                              aria-label="email"
                            />
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="input-group d-flex align-items-center mt-4">
                            <div className="icon-input border border-end-0 rounded-2 rounded-end-0 ps-3">
                              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none">
                                <path
                                  d="M8.89286 4.75H6.06818C5.34017 4.75 4.75 5.34017 4.75 6.06818C4.75 13.3483 10.6517 19.25 17.9318 19.25C18.6598 19.25 19.25 18.6598 19.25 17.9318V15.1071L16.1429 13.0357L14.5317 14.6468C14.2519 14.9267 13.8337 15.0137 13.4821 14.8321C12.8858 14.524 11.9181 13.9452 10.9643 13.0357C9.98768 12.1045 9.41548 11.1011 9.12829 10.494C8.96734 10.1537 9.06052 9.76091 9.32669 9.49474L10.9643 7.85714L8.89286 4.75Z"
                                  stroke="white"
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </div>
                            <input
                              type="text"
                              className="form-control ms-0 border rounded-2 rounded-start-0 border-start-0"
                              name="name"
                              placeholder="Phone"
                              aria-label="phone"
                            />
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="input-group d-flex align-items-center mt-4 position-relative" ref={dropdownRef}>
                            {/* Left Icon */}
                            <div className="icon-input border border-end-0 rounded-2 rounded-end-0 ">{/* Your SVG icon here */}</div>

                            {/* Input + Dropdown */}
                            <div className="position-relative w-100">
                              <input
                                type="text"
                                className="form-control ms-0 border rounded-2 rounded-start-0 border-start-0 custom-dropdown"
                                name="subject"
                                placeholder="Select Subject"
                                aria-label="subject"
                                value={selectedSubject || searchTerm}
                                onChange={(e) => {
                                  setSearchTerm(e.target.value);
                                  setIsDropdownOpen(true);
                                }}
                                onFocus={() => setIsDropdownOpen(true)}
                              />

                              <input
                                type="hidden"
                                name="subject_value"
                                value={selectedSubject ? subjects.find((s) => s.label === selectedSubject)?.value || "" : ""}
                              />

                              {/* Dropdown Menu */}
                              {isDropdownOpen && (
                                <div
                                  className="dropdown-menu show w-100 p-2"
                                  style={{
                                    maxHeight: "200px",
                                    overflowY: "auto",
                                    backgroundColor: "#000",
                                    marginTop: "5px",
                                    borderRadius: "8px",
                                  }}
                                >
                                  {filteredSubjects.length > 0 ? (
                                    filteredSubjects.map((subject) => (
                                      <div
                                        key={subject.value}
                                        className="dropdown-item p-2 text-white"
                                        onClick={() => handleSubjectSelect(subject.value, subject.label)}
                                        style={{ cursor: "pointer" }}
                                      >
                                        {subject.label}
                                      </div>
                                    ))
                                  ) : (
                                    <div className="dropdown-item p-2 text-muted">No results found</div>
                                  )}
                                </div>
                              )}
                            </div>

                            {/* Down Arrow */}
                            <i
                              className="bi bi-caret-down-fill position-absolute"
                              style={{
                                right: "15px",
                                top: "50%",
                                transform: "translateY(-50%)",
                                color: "#fff",
                                fontSize: "16px",
                                pointerEvents: "none",
                              }}
                            ></i>
                          </div>
                        </div>

                        <div className="col-12">
                          <div className="input-group d-flex mt-4">
                            <div className="icon-input pt-2 ps-3 align-items-start border border-end-0 rounded-1 rounded-end-0">
                              <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" fill="none">
                                <path
                                  d="M5.5 2.14844H3C1.89543 2.14844 1 3.04387 1 4.14844V14.6484C1 15.753 1.89543 16.6484 3 16.6484H13.5C14.6046 16.6484 15.5 15.753 15.5 14.6484V12.1484"
                                  stroke="white"
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                                <path
                                  d="M17.3285 1.20344L16.4448 0.319749C16.0185 -0.106583 15.3248 -0.106583 14.8984 0.319749L7.82915 7.38907C7.76373 7.45449 7.71914 7.53782 7.70096 7.62854L7.2591 9.83772C7.22839 9.99137 7.27647 10.1502 7.38729 10.261C7.47605 10.3498 7.59561 10.3983 7.71864 10.3983C7.74923 10.3983 7.77997 10.3953 7.81053 10.3892L10.0197 9.94732C10.1104 9.92917 10.1938 9.88455 10.2592 9.81913L17.3285 2.74984C17.3285 2.74984 17.3286 2.74984 17.3286 2.74981C17.7549 2.32351 17.7549 1.6298 17.3285 1.20344ZM9.69678 9.05607L8.31606 9.33225L8.59224 7.95153L14.3461 2.19754L15.4507 3.30214L9.69678 9.05607ZM16.6658 2.0871L16.1135 2.6394L15.0089 1.53479L15.5612 0.982524C15.6221 0.921601 15.7212 0.92157 15.7821 0.982493L16.6658 1.86618C16.7267 1.92707 16.7267 2.0262 16.6658 2.0871Z"
                                  fill="white"
                                />
                              </svg>
                            </div>
                            <textarea
                              className="form-control border border-start-0 ms-0 rounded-start-0 rounded-1 pb-10"
                              name="name"
                              placeholder="Tell us more"
                              aria-label="With textarea"
                            />
                          </div>
                        </div>
                        <div className="col-12">
                          <button type="submit" className="btn bg-white-keep text-primary hover-up mt-3">
                            Submit Now
                            <svg className="ms-2" xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none">
                              <path
                                d="M21.1059 12.2562H0.5V11.7443H21.1059H22.313L21.4594 10.8907L17.0558 6.48705L17.4177 6.12508L23.2929 12.0002L17.4177 17.8754L17.0558 17.5134L21.4594 13.1098L22.313 12.2562H21.1059Z"
                                fill="black"
                                stroke="#6D4DF2"
                              />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </form>
                  </div>
                  <div className="z-0 bg-primary-dark rectangle-bg z-1 rounded-3" />
                </div>
              </div>
            </div>
          </div>
        </section>
        <div className="contact-map w-100">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.4821341716706!2d73.79122007372132!3d18.552290068207505!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bedf45cfffbf%3A0x39b12d9f2555b829!2sekSource%20Technologies%20Pvt%20Ltd!5e0!3m2!1sen!2sin!4v1746775566035!5m2!1sen!2sin"
            width="600"
            height="450"
            style={{ border: "0" }}
            loading="lazy"
          ></iframe>
        </div>
      </Layout>
    </>
  );
}
