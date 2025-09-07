import React from "react";
import HaveReqDiv from "@/components/elements/HaveReqDiv";
import Layout from "@/components/layout/Layout";
import Link from "next/link";
const Careers = () => {
  return (
    <Layout>
      <section className="section-page-header py-7 fix position-relative">
        <div className="container position-relative z-1">
          <div className="text-start">
            <h3>We Are Hiring</h3>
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
              <p className="text-primary mb-0">Careers</p>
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
        <div className="container-fluid position-relative pt-2 pb-5 bg-1">
          <div className="container">
            <div className="row align-items-start pb-5 pt-lg-1 pt-0 ">
              <div className="col-lg-8 order-2 order-lg-1 mt-lg-0 mt-10 pt-lg-0 pt-5">
                <h5 className="fs-2 text-800 mt-5">Position Requirements</h5>
                <p className="fw-regular fs-5 text-600">
                  Use agile frameworks to give high-level overviews a solid
                  synopsis. Corporate strategy iterations encourage
                </p>

                <p className="fw-regular fs-5 text-600">
                  group collaboration to strengthen the overall value
                  proposition. grow the holistic view of disruptive innovation
                  through workplace empowerment and diversity
                </p>
                <p className="fw-regular fs-5 text-600">
                  Bring win-win survival strategies to the table to ensure
                  proactive dominance. At the end of the day, generation X has
                  evolved into a new norm that is on the runway leading to a
                  streamlined cloud solution.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <HaveReqDiv />
    </Layout>
  );
};

export default Careers;
