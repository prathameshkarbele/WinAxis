import React from "react";
import HaveReqDiv from "@/components/elements/HaveReqDiv";
import Layout from "@/components/layout/Layout";
import Link from "next/link";

const Staffing_recruitment = () => {
  const services = [
    {
      title: "Active Sourcing",
      paragraph:
        "This involves searching the job boards and exploring your internal database to identify the most suited 'Active Candidates'.",
    },
    {
      title: "Passive Sourcing",
      paragraph:
        "This involves creating a database of candidates from various top-level companies. Further, our recruiters identify and source passive candidates from well-defined lists of targeted companies.",
    },
    {
      title: "Resume Filtering",
      paragraph:
        "The process involves filtering the resumes received from postings on job websites, referrals, job fairs, traditional media, and agencies.",
    },
    {
      title: "Talent Hunting",
      paragraph:
        "To hunt talent for a client's specific needs, we analyze the company & particular needs carefully and initiate the perfect talent-hunting process from a pool of candidates.",
    },
    {
      title: "Candidate Screening",
      paragraph:
        "We conduct candidate's preliminary screening to determine his/her qualifications, interest, availability, and whether he/she is fit for the specific role.",
    },
    {
      title: "Candidate Assessment",
      paragraph:
        "Various tests- Administer technical, aptitude and psychometric tests are conducted to check the candidate's skills & ability.",
    },
    {
      title: "Full Cycle Recruitment Support",
      paragraph:
        "Winaxis Staffing LLC offers full-cycle recruitment support including managing job postings; resume formatting, reference checks, and position parameters.",
    },
    {
      title: "Database Maintenance",
      paragraph:
        "Validate and update candidate information in your internal database.",
    },
  ];

  return (
    <Layout>
      {/* Staffing & Recruitment Section */}
      <section className="section-page-header py-7 fix position-relative">
        <div className="container position-relative z-1">
          <div className="text-start">
            <h3>Staffing & Recruitment</h3>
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
            <div className="row align-items-start pb-5 pt-lg-1 pt-0">
              <div className="col-lg-5 order-2 order-lg-1 mt-lg-0 mt-10 pt-lg-0 pt-5">
                <div>
                  <p className="fw-medium fs-5 text-700 text-justify mb-4">
                    Both employers and candidates find it difficult to accomplish their respective objectives due to the intense competition in the staffing and recruitment sectors. To qualitatively close that gap, Winaxis Staffing LLC was founded.
                  </p>
                  <p className="fw-medium fs-5 text-700 text-justify mb-4">
                    We are specialists in meeting the full range of business and industry recruitment demands by offering staffing and offshore recruitment services. We aim to provide recruiting & staffing services to enable businesses to react to continuing market swings in customer demand with the help of our highly skilled team of recruiters, who each have years of experience.
                  </p>
                  <p className="fw-medium fs-5 text-700 text-justify mb-4">
                    Our team has a thorough understanding of the global market, particularly in the United States and Canada. Each of our recruitment processes adheres to the appropriate set of strategies, techniques, and methods.
                  </p>
                </div>
              </div>
              <div className="col-lg-6 offset-lg-1 order-1 order-lg-2 mt-5 text-lg-end text-center">
                <div className="photo-description position-relative rounded-4 d-inline-block h-100">
                  <img
                    className="rounded-4 border border-2 border-white position-relative z-1"
                    src="/assets/imgs/service-2/l3.jpg"
                    alt="winaxis"
                  />
                </div>
              </div>
            </div>
            <div className="row mt-n5">
              <div className="col-lg-10">
                <p className="fw-medium fs-5 text-700 text-justify mb-6">
                  Our offshore recruitment and staffing solutions are designed to optimize your personnel, save operational costs and risks, and free up your time so you can concentrate on growing and developing your company's core competencies.
                </p>
                <p className="fw-medium fs-5 text-700 text-justify">
                  We meet your long-term recruitment and staffing goals by meeting your expectations and developing individual practices. Until now, we have assisted our 50+ clients in hiring highly efficient staff, which has aided the organization's overall growth.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services We Offer Section */}
      <section className="section-team-1 position-relative fix section-padding">
        <div className="container position-relative z-2">
          <div className="text-center">
            
            <h2 className="orange-1 fw-bold mt-3">Services <span>We Offer</span></h2>
          </div>
          <div className="row mt-6 position-relative">
            {services.map(({ title, paragraph }, i) => (
              <div className="col-lg-6 mb-5" key={i}>
                <div
                  className="p-2 rounded-4 shadow-1 bg-white position-relative z-1 hover-up"
                  data-aos="fade-zoom-in"
                  data-aos-delay={(i + 1) * 100}
                >
                  <div className="card-service bg-white p-6 border rounded-4">
                    <img
                      src="/assets/imgs/service-2/l4.jpg"
                      alt="icon"
                    />
                    <h6 className="my-3">{title}</h6>
                    <p className="mb-6">{paragraph}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="position-absolute top-50 start-50 translate-middle z-0">
            <img src="/assets/imgs/service-1/img-bg.png" alt="winaxis" />
          </div>
        </div>

        <div className="position-absolute top-0 start-50 translate-middle-x z-0">
          <img src="/assets/imgs/service-2/bg-line.png" alt="winaxis" />
        </div>
        <div className="rotate-center ellipse-rotate-success position-absolute z-1" />
        <div className="rotate-center-rev ellipse-rotate-primary position-absolute z-1" />
      </section>

      <HaveReqDiv />
    </Layout>
  );
};

export default Staffing_recruitment;
