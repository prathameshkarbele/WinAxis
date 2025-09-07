import React from 'react'
import HaveReqDiv from "@/components/elements/HaveReqDiv";
import Layout from "@/components/layout/Layout";
import Link from "next/link";

const  Market_Your_Profile  = () => {
  return (
    <Layout>
    <section className="section-page-header py-7 fix position-relative">
      <div className="container position-relative z-1">
        <div className="text-start">
          <h3>Market Your Profile</h3>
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
    <section className="section-feature-5">
        <div className="container-fluid position-relative pt-8 pb-5 bg-1">
          <div className="container">
            <div>
                <p className="fw-medium fs-5 text-700">
                When marketing yourself to employers, your goal should be to demonstrate not only that you are qualified for the job, but also that you are qualified for the company.
                </p>
                <p className="fw-medium fs-5 text-700">
                When companies look for new employees, they want to know how your skills, attitude, personality, and experience will mesh with the rest of the team. You can demonstrate this by developing a personal brand and promoting it on social media, in your online portfolio, and during the interview..
                </p>
            </div>
            <h5 className='fw-bold fs-1 text-900'>Mostly we follow these steps to marketing your profile</h5>
            <div className="row align-items-start pb-5 pt-lg-1 pt-0 ">
              <div className="col-lg-5 order-2 order-lg-1 mt-lg-0 mt-10 pt-lg-0 pt-5">
                <h4 className="fs-2 text-800 mt-5">
                Create your personal brand
                </h4>
                <p className="fw-medium fs-5 text-700">
                Employers frequently use your personal brand to form an initial impression of you. Your brand should reflect your personality and skills while remaining consistent across all social media platforms, as well as your resume, cover letter, and portfolio.
                </p>
                <h4 className="fs-2 text-800 mt-5">
                Maintain an active online presence
                </h4>
                <p className="fw-medium fs-5 text-700">
                Display your personal brand online once it has been featured on your resume and cover letter. This is a way for potential employers and hiring managers to see your skills and personality. Create a complete profile that includes all of your professional information.
                </p>
               
                
              </div>
              <div className="col-lg-6 offset-lg-1 order-1 order-lg-2 mt-5 text-lg-end text-center">
                <div className="photo-description position-relative rounded-4 d-inline-block">
                  <img
                    className="rounded-4 border border-2 border-white position-relative z-1"
                    src="/assets/imgs/WinAxis/marketing-new.jpg"
                    alt="winaxis"
                  />
                  
                </div>
              </div>
            </div>
            <div className="row align-items-center pt-lg-10 pt-10 ">
              <div className="col-lg-5">
                <div className="photo-description position-relative  rounded-4">
                  <img
                    className="rounded-4 border border-2 border-white position-relative z-1"
                    src="/assets/imgs/WinAxis/scheduling-new.jpg"
                    alt="winaxis"
                  />
              
                </div>
              </div>
              <div className="col-lg-6 offset-lg-1 mt-lg-0 mt-5">
              <h4 className="fs-2 text-800 mt-5">
              Inform White vendors and direct clients about your profile
                </h4>
                <p className="fw-medium fs-5 text-700">
                We will share your Profile on a regular basis with the company’s white-list vendors, direct clients, and holists.
                </p>
              <h4 className="fs-2 text-800 mt-5">
              Set up interviews and receive offers
                </h4>
                <p className="fw-medium fs-5 text-700">
                Our expert team schedules interviews with direct clients and reputable companies based on your skill set; as well as availability and assistance in obtaining the best offers for you.
                </p>
                <p className="fw-medium fs-5 text-700">
                We assist you in obtaining jobs in W2 full-time, W2 contract, C2C, and C2H in a timely manner.
                </p>
                
         
              </div>
            </div>
          
          </div>
        </div>
      </section>

      <HaveReqDiv />
    </Layout>
  )
}

export default Market_Your_Profile

