import React from "react";
import HaveReqDiv from "@/components/elements/HaveReqDiv";
import Layout from "@/components/layout/Layout";
import Link from "next/link";

const Resume_Formating = () => {
  return (
    <Layout>
      <section className="section-page-header py-7 fix position-relative">
        <div className="container position-relative z-1">
          <div className="text-start">
            <h3>Resume Formatting</h3>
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
              <p className="text-color mb-0">Services</p>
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
           <div className="row align-items-center">
  {/* Left Text Column */}
  <div className="col-lg-5 order-2 order-lg-1 mt-lg-0 mt-4 pt-lg-0 pt-4">
    <h4 className="orange-1 ds-8 fw-bold text-900">
      Professional CV/Resume Formatting and get help to <span>get your dream job</span>
    </h4>
    <p className="fw-medium fs-5 text-700">
      Resume formatting is the process of converting a resume into a
      predefined format that complies with industry standards while
      also being acceptable to clients. Most businesses seek an
      easily accessible resume database as well as a comprehensive
      list of job openings.
    </p>
    <p className="fw-medium fs-5 text-700">
      Finding the right professional for your job role among thousands of resumes/CVs is a difficult and time-consuming task.
    </p>
    <p className="fw-medium fs-5 text-700">
      You must go over every detail of a resume before selecting the one that best matches your requirements. Every organization strives to make the process as simple and quick as possible.
    </p>
  </div>

  {/* Right Image Column */}
  <div className="col-lg-6 offset-lg-1 order-1 order-lg-2 mt-4 text-lg-end text-center">
    <div className="photo-description position-relative rounded-4 d-inline-block">
      <img
        className="rounded-4 border border-2 border-white position-relative z-1"
        src="/assets/imgs/WinAxis/resume-formate-new-768x512.jpg"
        alt="Resume Formatting"
      />
    </div>
  </div>
</div>

{/* Full-width Bottom Paragraph */}
<div className="row mt-5">
  <div className="col-lg-12">
    <p className="fw-medium fs-5 text-700">
      Outsourcing resume formatting services to a trustworthy partner will allow you to make more timely decisions when recruiting and placing qualified candidates. Our professional resume formatting team will assist you in completing all non-core tasks such as editing and managing resumes at competitive rates.
    </p>
    <p className="fw-medium fs-5 text-700">
      We have extensive experience providing efficient Resume formatting services to international clients. We follow a specific resume format that adheres to current market standards and ensure that each resume is compliant with the required format.
    </p>
  </div>
</div>

            <div className="row align-items-center pt-lg-10 pt-10 ">
              <div className="col-lg-5">
                <div className="photo-description position-relative  rounded-4">
                  <img
                    className="rounded-full border border-2 border-white position-relative z-1"
                    src="/assets/imgs/WinAxis/interview_training.png"
                    alt="winaxis"
                  />
                  {/* <div className="box-gradient-1 ms-lg-8 position-absolute bottom-0 start-0 bg-linear-1 rounded-4 z-0" /> */}
                </div>
              </div>
              <div className="col-lg-6 offset-lg-1 mt-lg-0 mt-5">
                <h4 className="orange-1 ds-8 fw-bold text-900">
                Resume Formatting <span> Services We Offer</span>
                </h4>
                <li className="fw-medium fs-5 text-700">
                Effects on visual formatting.
                </li>
                <li className="fw-medium fs-5 text-700">
                Reorganization of documents.
                </li>
                <li className="fw-medium fs-5 text-700">
                Sentence organization.
                </li>
                <li className="fw-medium fs-5 text-700">
                Making up new phrases.
                </li>
                <li className="fw-medium fs-5 text-700">
                CV margin adjustments.
                </li>
                <li className="fw-medium fs-5 text-700">
                Headers and footers may be edited.
                </li>
                <li className="fw-medium fs-5 text-700">
                Highlighting particulars.
                </li>
                <li className="fw-medium fs-5 text-700">
                Font styles and sizes should be standardized.
                </li>
                <li className="fw-medium fs-5 text-700">
                Resumes are being restructured.
                </li>
                <li className="fw-medium fs-5 text-700">
                Resume layout.
                </li>
                <li className="fw-medium fs-5 text-700">
                Resume design layout.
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

export default Resume_Formating;
