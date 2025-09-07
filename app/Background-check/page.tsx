import React from "react";
import HaveReqDiv from "@/components/elements/HaveReqDiv";
import Layout from "@/components/layout/Layout";
import Link from "next/link";

const BackgroundCheck = () => {
  return (
    <Layout>
      <section className="section-page-header py-7 fix position-relative">
        <div className="container position-relative z-1">
          <div className="text-start">
            <h3>Background Check & Onboarding</h3>
            <div className="d-flex">
              <Link href="#">
                <p className="mb-0 text-900">Home</p>
              </Link>
              <svg
                className="mx-3 mt-1"
                xmlns="http://www.w3.org/2000/svg"
                width={8}
                height={13}
                viewBox="0 0 8 13"
                fill="none"
              >
                <path
                  className="stroke-dark"
                  d="M1 1.5L6.5 6.75L1 12"
                  stroke="#111827"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <p className="b mb-0">Services</p>
            </div>
          </div>
        </div>
        <img
          className="position-absolute bottom-0 start-0 end-0 top-0 z-0"
          src="/assets/imgs/page-header/bg-line.png"
          alt="winaxis"
        />
        <div className="bouncing-blobs-container">
          <div className="bouncing-blobs-glass" />
          <div className="bouncing-blobs">
            <div className="position-absolute top-0 start-0 translate-middle-y bouncing-blob--green" />
            <div className="position-absolute top-0 end-0 bouncing-blob--primary" />
          </div>
        </div>
      </section>
      <section className="section-feature-5">
        <div className="container-fluid position-relative section-padding bg-1">
          <div className="container">
            {/* <div className="row py-90">
              <div className="col-lg-10 px-lg-0 mx-lg-auto d-lg-flex justify-content-lg-between">
                <Link
                  href="#"
                  className="px-4 py-3 bg-white hover-up rounded-pill text-500 fs-5 text-nowrap d-inline-block mb-lg-0 mb-3"
                  data-aos="fade-zoom-in"
                  data-aos-delay={0}
                >
                  Team Messaging
                </Link>
                <Link
                  href="#"
                  className="px-4 py-3 bg-white hover-up rounded-pill text-500 fs-5 text-nowrap d-inline-block mb-lg-0 mb-3"
                  data-aos="fade-zoom-in"
                  data-aos-delay={100}
                >
                  4K Video
                </Link>
                <Link
                  href="#"
                  className="px-4 py-3 bg-white hover-up rounded-pill text-500 fs-5 text-nowrap d-inline-block mb-lg-0 mb-3"
                  data-aos="fade-zoom-in"
                  data-aos-delay={200}
                >
                  Ultimate Collaboration
                </Link>
                <Link
                  href="#"
                  className="px-4 py-3 bg-white hover-up rounded-pill text-500 fs-5 text-nowrap d-inline-block mb-lg-0 mb-3"
                  data-aos="fade-zoom-in"
                  data-aos-delay={300}
                >
                  Unified Communications
                </Link>
                <Link
                  href="#"
                  className="px-4 py-3 bg-white hover-up rounded-pill text-500 fs-5 text-nowrap d-inline-block mb-lg-0 mb-3"
                  data-aos="fade-zoom-in"
                  data-aos-delay={400}
                >
                  Advanced Meeting
                </Link>
              </div>
            </div> */}
            <div className="row align-items-start pb-5 pt-lg-1 pt-0 ">
              <div className="col-lg-5 order-2 order-lg-1 mt-lg-0 mt-10 pt-lg-0 pt-5">
                {/* <h4 className="ds-8 fw-bold text-900">
                  Professional CV/Resume Formatting and get help to get your
                  dream job
                </h4> */}
                <p className="fw-medium fs-5 text-700">
                Ensure new hire success with proper background checks and onboarding services.
                </p>
                <p className="fw-medium fs-5 text-700">
                An employee is a valuable asset to a company. When it comes to hiring the right person for the right job, a background check is critical.
                </p>
                <p className="fw-medium fs-5 text-700">
                Winaxis Staffing LLC is a well-known background check company that provides accuracy and compliance in employee background screening programs.
                </p>
                <p className="fw-medium fs-5 text-700">
                We have provided comprehensive background check and onboarding services to our clients, allowing them to make compliant and informed hiring decisions.
                </p>
                <p className="fw-medium fs-5 text-700">
                Our professional team demonstrates a strong commitment to compliance, technical innovation, and the ability to respond to the ever-changing background screening landscape.
                </p>
                
              </div>
              <div className="col-lg-6 offset-lg-1 order-1 order-lg-2 mt-5 text-lg-end text-center">
                <div className="photo-description position-relative rounded-4 d-inline-block">
                  <img
                    className="rounded-4 border border-2 border-white position-relative z-1"
                    src="/assets/imgs/WinAxis/BCO-1.png"
                    alt="winaxis"
                  />
                  {/* <div className="position-absolute top-50 start-50 translate-middle z-0">
                    <div className="box-gradient-2 position-relative bg-linear-1 rounded-4 z-0"></div>
                  </div> */}
                  {/* <img
                    className="position-absolute top-100 start-0 d-none d-md-block translate-middle rounded-4 border border-2 border-white position-relative z-1"
                    src="/assets/imgs/features-5/img-3.png"
                    alt="winaxis"
                    data-aos="zoom-in"
                    data-aos-delay={100}
                  /> */}
                </div>
              </div>
            </div>
            <div className="row align-items-center pt-lg-10 pt-10 ">
              <div className="col-lg-5">
                <div className="photo-description position-relative  rounded-4">
                  <img
                    className="rounded-4 border border-2 border-white position-relative z-1"
                    src="/assets/imgs/WinAxis/BCO-2.png"
                    alt="winaxis"
                  />
                  {/* <div className="box-gradient-1 ms-lg-8 position-absolute bottom-0 start-0 bg-linear-1 rounded-4 z-0" /> */}
                </div>
              </div>
              <div className="col-lg-6 offset-lg-1 mt-lg-0 mt-5">
                <h4 className="ds-8 fw-bold text-900">
                What we offers in employee Background Checking services:
                </h4>
                <li className="fw-medium fs-5 text-700">
                Services for E-Verify ( eligibility check to work in a particular country, State)
                </li>
                <li className="fw-medium fs-5 text-700">
                Criminal Records Checks Background Investigation
                </li>
                <li className="fw-medium fs-5 text-700">
                Sex Offender Registry Lookups
                </li>
                <li className="fw-medium fs-5 text-700">
                International Background Screening Services for Drug Testing and Substance Abuse
                </li>
                <li className="fw-medium fs-5 text-700">
                Verifications, License, and Excluded Parties; US Sanctions
                </li>
                <li className="fw-medium fs-5 text-700">
                Screening for Occupational Health
                </li>
                <li className="fw-medium fs-5 text-700">
                Global Sanctions and Watchlists Business Searches in the Event of Bankruptcy, Business Credit, and Other Services
                </li>
            
         
              </div>
            </div>
            {/* <div className="row pt-lg-150 pt-8 text-center d-none d-md-block">
              <div className="col-lg-10 col mx-lg-auto">
                <p className="text-500">
                  Compatible with all operating systems and browsers in the
                  world
                </p>
                <div className="compatible-group bg-white p-5 mt-5 rounded-4 d-md-flex justify-content-between">
                  <div className="compatible hover-up">
                    <img
                      src="/assets/imgs/features-5/icon-1.png"
                      alt="winaxis"
                    />
                    <p className="text-900 mt-3 mb-0">MacOs</p>
                  </div>
                  <div className="compatible hover-up">
                    <img
                      src="/assets/imgs/features-5/icon-2.png"
                      alt="winaxis"
                    />
                    <p className="text-900 mt-3 mb-0">Windows</p>
                  </div>
                  <div className="compatible hover-up">
                    <img
                      src="/assets/imgs/features-5/icon-3.png"
                      alt="winaxis"
                    />
                    <p className="text-900 mt-3 mb-0">Linux</p>
                  </div>
                  <div className="compatible hover-up">
                    <img
                      src="/assets/imgs/features-5/icon-4.png"
                      alt="winaxis"
                    />
                    <p className="text-900 mt-3 mb-0">Android</p>
                  </div>
                  <div className="compatible hover-up">
                    <img
                      src="/assets/imgs/features-5/icon-5.png"
                      alt="winaxis"
                    />
                    <p className="text-900 mt-3 mb-0">iOS</p>
                  </div>
                  <div className="compatible hover-up">
                    <img
                      src="/assets/imgs/features-5/icon-6.png"
                      alt="winaxis"
                    />
                    <p className="text-900 mt-3 mb-0">Firefox</p>
                  </div>
                  <div className="compatible hover-up">
                    <img
                      src="/assets/imgs/features-5/icon-7.png"
                      alt="winaxis"
                    />
                    <p className="text-900 mt-3 mb-0">Chrome</p>
                  </div>
                  <div className="compatible hover-up">
                    <img
                      src="/assets/imgs/features-5/icon-8.png"
                      alt="winaxis"
                    />
                    <p className="text-900 mt-3 mb-0">Safari</p>
                  </div>
                  <div className="compatible hover-up">
                    <img
                      src="/assets/imgs/features-5/icon-9.png"
                      alt="winaxis"
                    />
                    <p className="text-900 mt-3 mb-0">Opera</p>
                  </div>
                  <div className="compatible hover-up">
                    <img
                      src="/assets/imgs/features-5/icon-10.png"
                      alt="winaxis"
                    />
                    <p className="text-900 mt-3 mb-0">Opera</p>
                  </div>
                </div>
              </div>
            </div> */}
          </div>
        </div>
      </section>

      <HaveReqDiv />
    </Layout>
  );
};

export default BackgroundCheck;
