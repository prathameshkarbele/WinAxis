import React from "react";
import Layout from "@/components/layout/Layout";
import Link from "next/link";
import HaveReqDiv from "@/components/elements/HaveReqDiv";
const W2FullTime = () => {
  return (
    <Layout>
      <section className="section-page-header py-7 fix position-relative">
        <div className="container position-relative z-1">
          <div className="text-start">
            <h3>W2 Full time</h3>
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
              <p className="text-primary mb-0">Services</p>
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
      <section className="section-team-detail-1 pt-80px pb-12">
        <div className="container">
          <div className="row">
            <div className="col">
              <div className="d-flex flex-lg-row flex-column align-items-center p-5 rounded-4 bg-white ">
                <div className="mx-lg-8">
                  {/* <h3>Esther Howard</h3> */}
                  {/* <p className="fs-5 mb-4">Co-Founder</p> */}
                  <p className="fs-4 text-600 mb-5">
                    W2 Full-Time is a status in which an employee is directly on
                    the client’s payroll and the employer handles employee taxes
                    and benefits such as health insurance, PTO (paid time off),
                    401K, and so on. they are potential enough to provide the
                    H1B Sponsor Ship.
                  </p>
                  {/* <img src="/assets/imgs/team-detail-1/name-author.svg" alt="winaxis" /> */}
                  {/* <div className="pt-5 mt-4 border-top d-flex flex-md-row flex-column align-items-center">
                          <div className="p">
                            <div className="d-flex mb-3">
                              <img src="/assets/imgs/contact-2/icon-5.svg" alt="winaxis" />
                              <Link className="ms-2 text-decoration-underline text-900 fs-7" href="#">+01 (24) 568 900</Link>
                            </div>
                            <div className="d-flex mb-3">
                              <img src="/assets/imgs/contact-2/icon-4.svg" alt="winaxis" />
                              <Link className="ms-2 text-decoration-underline text-900 fs-7" href="#">sale@winaxis.com</Link>
                            </div>
                            <div className="d-flex">
                              <img src="/assets/imgs/contact-2/icon-1.svg" alt="winaxis" />
                              <Link className="ms-2 text-decoration-underline text-900 fs-7" href="#">Chat via Whatsapp</Link>
                            </div>
                          </div>
                          <div className="ps-md-10 ms-md-10 mt-md-0 mt-5">
                            <p className="fw-bold text-900">Social network:</p>
                            <div className="d-flex social-icons">
                              <Link href="https://www.facebook.com/" className=" text-900 border border-end-0  border-opacity-10 icon-shape icon-md">
                                <svg xmlns="http://www.w3.org/2000/svg" width={10} height={17} viewBox="0 0 10 17" fill="none">
                                  <path className="fill-dark" d="M8.84863 9.20312H6.5415V16.0938H3.46533V9.20312H0.942871V6.37305H3.46533V4.18896C3.46533 1.72803 4.94189 0.34375 7.1875 0.34375C8.26416 0.34375 9.40234 0.559082 9.40234 0.559082V2.98926H8.14111C6.91064 2.98926 6.5415 3.72754 6.5415 4.52734V6.37305H9.2793L8.84863 9.20312Z" fill="black" />
                                </svg>
                              </Link>
                              <Link href="https://twitter.com/" className=" text-900 border border-end-0  border-opacity-10 icon-shape icon-md">
                                <i className="bi bi-twitter-x" />
                              </Link>
                              <Link href="https://www.linkedin.com/" className=" text-900 border  border-opacity-10 icon-shape icon-md">
                                <i className="bi bi-linkedin" />
                              </Link>
                              <Link href="https://www.behance.net/" className=" text-900 border border-start-0  border-opacity-10 icon-shape icon-md">
                                <i className="bi bi-behance" />
                              </Link>
                            </div>
                          </div>
                        </div> */}
                </div>
                <img
                  className="rounded-full mb-lg-0 mb-5"
                  src="/assets/imgs/WinAxis/W2-full-time.png"
                  alt="winaxis"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <HaveReqDiv />
    </Layout>
  );
};

export default W2FullTime;
