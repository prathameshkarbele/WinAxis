import React from 'react'
import HaveReqDiv from '@/components/elements/HaveReqDiv'
import Layout from '@/components/layout/Layout'
import Link from 'next/link'

const C2C_Corp = () => {
  return (
    <Layout>
    <section className="section-page-header py-7 fix position-relative">
      <div className="container position-relative z-1">
        <div className="text-start">
          <h3>C2H Contract to Hire
          </h3>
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
    <section className="section-team-detail-1 pt-80px pb-12">
      <div className="container">
        <div className="row">
          <div className="col">
            <div className="d-flex flex-lg-row flex-column align-items-center p-5 rounded-4 bg-white ">
              <div className="mx-lg-8">
                {/* <h3>Esther Howard</h3> */}
                {/* <p className="fs-5 mb-4">Co-Founder</p> */}
                <p className="fs-4 text-600 mb-5">
                In a Contract to Hire Position for a set period you are on contract bases and once that time is completed then you are the full-time employee for that Company or Client. in that set period you are under the observation of your higher authority because they are the ones who are going to decide whether you are a good asset for the Company or not.
               
                </p>
               
              </div>
              <img
                className="rounded-full mb-lg-0 mb-5"
                src="/assets/imgs/WinAxis/W2-hire.png"
                alt="winaxis"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <HaveReqDiv />
  </Layout>
  )
}

export default C2C_Corp
