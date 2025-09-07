import HaveReqDiv from '@/components/elements/HaveReqDiv'
import Layout from '@/components/layout/Layout'
import Link from 'next/link'
import React from 'react'

const W2_Contract = () => {
  return (
     <Layout>
          <section className="section-page-header py-7 fix position-relative">
            <div className="container position-relative z-1">
              <div className="text-start">
                <h3>W2 Contract (Short & Long)</h3>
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
                      W2 Contract is a status in which an employee is directly on the client’s payroll or in a third-party payroll Like has an Employer or a Consultancy and the employer or consultancy handles employee taxes & generates the payrolls the candidates are not eligible for the benefits of health insurance, PTO (paid time off), 401K, and so on. then it depends on the client.

<br></br> <br></br>

                      The short-term Contract is for 3 months to 6 months which is extended up to 3 or 6 months (no time frame given how many times it can be extended) it is on client requirements.
                      <br></br> <br></br>
                      The long-term Contract is for 9 to 12 months of duration which can be extended for 6 months 9 months or 12 months (no time frame given how many times it can be extended) it is on client requirements.
                      </p>
                     
                    </div>
                    <img
                      className="rounded-full mb-lg-0 mb-5"
                      src="/assets/imgs/WinAxis/W2-short-time.png"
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

export default W2_Contract
