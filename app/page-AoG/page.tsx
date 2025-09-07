import React from 'react'
import HaveReqDiv from "@/components/elements/HaveReqDiv";
import Layout from "@/components/layout/Layout";
import Link from "next/link";

const  AOG  = () => {
  return (
    <Layout>
    <section className="section-page-header py-7 fix position-relative">
      <div className="container position-relative z-1">
        <div className="text-start">
          <h3>AOG</h3>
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
            <p className="text-primary mb-0">AOG</p>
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
          <div className="row align-items-start pb-5 pt-lg-1 pt-0 ">
              <div className="col-lg-5 order-2 order-lg-1 mt-lg-0 mt-10 pt-lg-0 pt-5">
                {/* <h4 className="fs-2 text-800 mt-5">
                Create your personal brand
                </h4> */}
                <p className="fw-medium fs-5 text-700">
                Welcome to the The Art of Getting – Your Dream Job course program.
                </p>
                {/* <h4 className="fs-2 text-800 mt-5">
                Maintain an active online presence
                </h4> */}
                <p className="fw-medium fs-5 text-700">
                This 6-module course will guide you through the process of identifying your ideal position, making a lasting impression on the interviewer, and demonstrating your value to the company.
                </p>
                <p className="fw-medium fs-5 text-700">
                This module focuses on busting common misconceptions about the job search process, including interview advice and how to avoid common resume writing errors. This 6-module course is a distillation of our 10+ years of experience working with Fortune 500 & Fortune 100 companies, including Meta, Walmart, Amazon, Bank of America, Microsoft, and others.
                </p>
               
                
              </div>
              <div className="col-lg-6 offset-lg-1 order-1 order-lg-2 mt-5 text-lg-end text-center">
                <div className="photo-description position-relative rounded-4 d-inline-block">
                  <img
                    className="rounded-4 border border-2 border-white position-relative z-1"
                    src="/assets/imgs/WinAxis/service-6.png"
                    alt="winaxis"
                  />
                  
                </div>
              </div>
            </div>
          
            <div className="row align-items-start pb-5 pt-lg-1 pt-0 ">

              <div className=" order-2 order-lg-1 mt-lg-0 mt-10 pt-lg-0 pt-5">
              <h5 className='fw-bold fs-1 text-900'>We covered the following in our AOG:</h5>
                <h6 className="fw-bold fs-2 text-800 ">
                Lesson 1: Discovering Your Technology
                </h6>
                <p className="fw-medium fs-5 text-700 mb-5">
                To know what you want to do in your future job, identify and define your distinctive role.
                </p>
                <h6 className="fw-bold fs-2 text-800 ">
                Lesson 2: Understanding & Developing Your Resume
                </h6>
                <p className="fw-medium fs-5 text-700 mb-5">
                Discover the best resume writing techniques to help you get a job interview.
                </p>
                <h6 className="fw-bold fs-2 text-800 ">
                Lesson 3: Marketing Strategy A
                </h6>
                <p className="fw-medium fs-5 text-700 mb-5">
                Instead of just sitting around waiting to be recruited, learn the genuine art of boss hunting. Also, you’ll discover how to use LinkedIn to develop your professional brand.
                </p>
                <h6 className="fw-bold fs-2 text-800 ">
                Lesson 4: Marketing Strategy B
                </h6>
                <p className="fw-medium fs-5 text-700 mb-5">
                Discover the most effective job-search strategies and how to circumvent applicant monitoring systems.
                </p>
                <h6 className="fw-bold fs-2 text-800 ">
                Lesson 5: Art of Cracking an Interview
                </h6>
                <p className="fw-medium fs-5 text-700 mb-5">
                Find out how to make the most of an applicant tracking system and how to conduct your job search as effectively as you can
                </p>
                <h6 className="fw-bold fs-2 text-800 ">
                Lesson 6: Negotiation skills
                </h6>
                <p className="fw-medium fs-5 text-700 mb-5">
                Develop your persuasive and negotiation skills while showcasing your value to the business.
                </p>
               
                
              </div>
             
            </div>
            <div className="row align-items-center pt-lg-3 pt-4 ">
              <div className="col-lg-5">
                <div className="photo-description position-relative  rounded-4">
                  <img
                    className="rounded-4 border border-2 border-white position-relative z-1"
                    src="/assets/imgs/WinAxis/company-2-new.jpg"
                    alt="winaxis"
                  />
              
                </div>
              </div>
              <div className="col-lg-6 offset-lg-1 mt-lg-0 mt-5">
              <h6 className="fw-bold fs-1 text-900">
              Aims of AOG
                </h6>
                <li className="fw-medium fs-5 text-600  mb-3">
                Learn how to use the most effective job search techniques and how to overcome applicant tracking systems (ATS).
                </li>
              {/* <h6 className="fs-4 text-700">
              <span>{"i)"}</span>  Careers:
                </h6> */}
                <li className=" fw-medium fs-5 text-700 mb-3">
                You can learn the art of boss hunting and developing your professional brand on LinkedIn.
                </li>
             
              {/* <h6 className="fs-4 text-700">
              <span>{"ii)"}</span>  Referral Program:
                </h6> */}
                <li className="fw-medium fs-5 text-600 mb-3">
                Study the best ways to ace a job interview and make a good impression on the interviewer.
                </li>
                <li className="fw-medium fs-5 text-600 mb-3">
                Discover the best resume writing techniques to help you get a job interview.
                </li>
                <li className="fw-medium fs-5 text-600  mb-3">
                To get paid what you deserve and prove that you are a valuable member of the team, develop your negotiation and persuasion skills.
                </li>
                
         
              </div>
            </div>

              <div>
                <p className="fw-medium fs-5 text-700 mt-6">
                You should have the aptitude and adaptability to learn new job-search strategies, as well as a strong desire to invest in yourself.
                </p>
                <p className="fw-medium fs-5 text-700 mb-2">
                Investing in your future Since this is where your future begins. Let’s enroll in our AOG training program today.
                </p>
            </div>
            
          
          </div>
        </div>
      </section>

      <HaveReqDiv />
    </Layout>
  )
}

export default AOG