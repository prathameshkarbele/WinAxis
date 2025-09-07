import React from 'react'
import HaveReqDiv from "@/components/elements/HaveReqDiv";
import Layout from "@/components/layout/Layout";
import Link from "next/link";

const  Alumni  = () => {
  return (
    <Layout>
    <section className="section-page-header py-7 fix position-relative">
      <div className="container position-relative z-1">
        <div className="text-start">
          <h3>Placement</h3>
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
        <div className="container-fluid position-relative pt-8 pb-5 bg-1">
          <div className="container">
            <div>
                <p className="fw-medium fs-5 text-700">
                We have placed hundreds of successful candidates who are now working all over the United States for companies such as Amazon, Google, TCS, HCL, Wipro, Motorola, and others.
                </p>
            </div>
            
            <div className="row align-items-start pb-5 pt-lg-1 pt-0 ">

              <div className=" order-2 order-lg-1 mt-lg-0 mt-10 pt-lg-0 pt-5">
              <h5 className='fw-medium fs-2 text-800'>Core Consultant Advantages</h5>
                <h6 className="fs-5 text-600 ">
                FAST GREEN CARD
                </h6>
                <p className="fw-medium fs-5 text-700 mb-5">
                INTERVIEW PERM PROCESSING COUNSEL. We will assign a tech expert to assist you with the upcoming interview process. Mock interviews and training materials will be provided to prepare you for any interview questions that may arise.
                </p>
                <h6 className="fs-5 text-600 ">
                COMPETITIVE SALARY
                </h6>
                <p className="fw-medium fs-5 text-700 mb-5">
                It is our moral obligation to ensure that you are compensated fairly. We will take your salary expectations into account and recommend suitable options based on your preferences. Every effort will be made to find a higher-paying opportunity.
                </p>
                <h6 className="fs-5 text-600 ">
                IMMEDIATE TRANSFER OF H1B PERMITS
                </h6>
                <p className="fw-medium fs-5 text-700 mb-5">
                We recognize how challenging and stressful the market can be for you. We will do everything possible to transfer your H1B visa as soon as possible.
                </p>
                <h6 className="fs-5 text-600 ">
                REFERRALS PROGRAM
                </h6>
                <p className="fw-medium fs-5 text-700 mb-5">
                We launch new referral programs every month for people who have already joined our company as well as those who want to. You will receive emails and newsletters about the organization’s current schemes as soon as you register with us.
                </p>
                <h6 className="fs-5 text-600 ">
                JOB PLACEMENT IS FINISHED
                </h6>
                <p className="fw-medium fs-5 text-700 mb-5">
                If you work with us and are available for interviews and training sessions, we will place you on a project within 30-40 days.
                </p>
                <h6 className="fs-5 text-600 ">
                COACHING ON AN INDIVIDUAL BASIS
                </h6>
                <p className="fw-medium fs-5 text-700 mb-5">
                A personal trainer will assist you with every step, such as understanding your resume, answering questions during interviews, and providing any skills you may have.
                </p>
               
                
              </div>
             
            </div>
            <div className="row align-items-center pt-lg-3 pt-4 ">
              <div className="col-lg-5">
                <div className="photo-description position-relative  rounded-4">
                  <img
                    className="rounded-4 border border-2 border-white position-relative z-1"
                    src="/assets/imgs/WinAxis/alumni.png"
                    alt="winaxis"
                  />
              
                </div>
              </div>
              <div className="col-lg-6 offset-lg-1 mt-lg-0 mt-5">
              <h6 className="fs-4 text-800 fw-bold">
              PROFILE REVISION
                </h6>
                <p className=" fs-5 text-600">
                Our marketing team will work hard to improve your profile, including your resume, social media presence on job
                boards, website development, and so on.
                </p>
              <h6 className="fs-4 text-700">
              <span>{"i)"}</span>  Careers:
                </h6>
                <p className=" fw-medium fs-5 text-700 mb-5">
                Come join our clan, where there are many opportunities. We are always looking for talented people who want to advance in their careers.
                </p>
             
              <h6 className="fs-4 text-700">
              <span>{"ii)"}</span>  Referral Program:
                </h6>
                <p className="fw-medium fs-5 text-600">
                We launch new referral programs for people who have already joined our company as well as those who want to join.
                </p>
                <p className="fw-medium fs-5 text-600 mb-5">
                When you Enroll with us, you will receive an email with information about the organization’s current referral program schemes and details.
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

export default Alumni

