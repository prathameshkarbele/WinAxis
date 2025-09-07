import React from 'react'
import HaveReqDiv from "@/components/elements/HaveReqDiv";
import Layout from "@/components/layout/Layout";
import Link from "next/link";

const Interview_Training = () => {
  return (
    <Layout>
      <section className="section-page-header py-7 fix position-relative">
        <div className="container position-relative z-1">
          <div className="text-start">
            <h3>Interview Training</h3>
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
           
            <div className="row align-items-start pb-5 pt-lg-1 pt-0 ">
              <div className="col-lg-5 order-2 order-lg-1 mt-lg-0 mt-10 pt-lg-0 pt-5">
                {/* <h4 className="ds-8 fw-bold text-900">
                  Professional CV/Resume Formatting and get help to get your
                  dream job
                </h4> */}
                <p className="fw-medium fs-5 text-700">
                The day has arrived: we assisted in finding an awesome job based on your skill set, and we received a call from a real-live human being who wants to meet with you.
                </p>
                <p className="fw-medium fs-5 text-700">
                Congrats! However, your work has only just begun. You’re in desperate need of interview advice right now
                </p>
                <p className="fw-medium fs-5 text-700">
                Even the brightest and most qualified job candidates must prepare for their interview.
                </p>
                <p className="fw-medium fs-5 text-700">
                Why, you might ask? Interview techniques are taught, and there are no second chances to make a good first impression.
                </p>
                <p className="fw-medium fs-5 text-700">
                Our expert will provide you with interview tips and will teach you how to answer interview questions in order to persuade the hiring manager that you are the right person for the job.
                </p>
                
              </div>
              <div className="col-lg-6 offset-lg-1 order-1 order-lg-2 mt-5 text-lg-end text-center">
                <div className="photo-description position-relative rounded-4 d-inline-block">
                  <img
                    className="rounded-4 border border-2 border-white position-relative z-1"
                    src="/assets/imgs/WinAxis/interview_training.png"
                    alt="winaxis"
                  />
                  
                </div>
              </div>
            </div>
            {/* <div className="row align-items-center pt-lg-10 pt-10 ">
              <div className="col-lg-5">
                <div className="photo-description position-relative  rounded-4">
                  <img
                    className="rounded-4 border border-2 border-white position-relative z-1"
                    src="/assets/imgs/WinAxis/BCO-2.png"
                    alt="winaxis"
                  />
                  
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
            </div> */}
            <div>
            <h5 className="fw-bold ds-6 text-800">
            What we covered in our training and tips; Techniques for Improving Interview Performance Nonverbal <br />
                </h5>
                <h5 className="mt-4 mb-3  fs-2 fw-bold text-800">Communication Skills</h5>
                {/* <h5 className="fw-medium fs-2 fw-bold">Understand your needs</h5> */}
                <p className="fs-4 text-700">
				It’s all about projecting confidence by standing tall, making eye contact, and exchanging a firm handshake.
                </p>
                {/* <p className="fs-4 text-900">
				We had a candidate called Aishwarya K who was having issues landing the interview; she is a full-stack developer and her unemployment time clock was clicking. We understand her ideal jobs need, verify the tech stack, and more details.
                </p> */}
                <h5  className="mt-4 mb-3  fs-2 fw-bold text-800">Dress appropriately for the job or company</h5>
                <p  className="fs-4 text-700">
				It is critical to be well-dressed and to know what to wear to an interview. The company culture and the position you are applying for will determine whether you should wear a suit or something less formal. Before the interview, we will inform you of the company’s interview dress code.
                </p>
                
				<h5 className="mt-4 mb-3  fs-2 fw-bold text-800">Listen</h5>
                
                <p className="fs-4 text-700">
				One of the most important interview tips is to listen. Your interviewer is providing you with information, either directly or indirectly, from the start of the interview. If you don’t hear it, you’re passing up a huge opportunity.
                 
                </p>
                {/* <p className="fw-bold text-900">
                  Proactive User Support:{" "}
                  <span className="fw-medium text-600">
                    winaxis System integrated an in-app chat feature powered by
                    AI chatbots to provide immediate assistance to users. This
                    feature addressed user queries in real time, reducing
                    frustration and improving user retention. Additionally,
                    winaxis System set up automated email campaigns to re-engage
                    users who had been inactive for a certain period,
                    encouraging them to return and explore new features.
                  </span>
                </p> */}
                <h5 className="mt-4 mb-3  fs-2 fw-bold text-800">Don’t Talk Too Much</h5>
                <p className='fs-4 text-700'>
                Telling the interviewer more than he needs to know could be your undoing. When you do not prepare in advance, you may ramble when answering interview questions, sometimes talking yourself out of the job.
                </p>
                <p className='fs-4 text-700' >
                We can assist you with interview preparation by reading through the job posting, matching your skills to the position’s requirements, and relating only that information.
                </p>
                <h5 className="mt-4 mb-3  fs-2 fw-bold text-800">Make Use of Appropriate Language</h5>
                <p className='fs-4 text-700' >
                During the interview, you should use professional language. Be wary of any inappropriate slang or references to age, race, religion, politics, or sexual orientation—these topics could get you kicked out quickly.
                </p>
                
                <h5 className="mt-4 mb-3  fs-2 fw-bold text-800">Don’t Be Arrogant</h5>
                <p className='fs-4 text-700' >
                Your attitude is crucial to your interview success. A delicate balance exists between confidence, professionalism, and modesty. All the interview advice in the world won’t help you if you come across as difficult to work with.
                </p>
              
                <h5 className="mt-4 mb-3  fs-2 fw-bold text-800">Take Care to Respond to the Questions</h5>
                <p className='fs-4 text-700' >
                When interviewers ask for an example of a time when you did something, they are actually asking behavioral interview questions designed to elicit a sample of your past behavior. If you fail to provide a specific example, you not only fail to answer the question, but you also pass up an opportunity to demonstrate your ability and discuss your skills.
                </p>
              
                <h5 className="mt-4 mb-3  fs-2 fw-bold text-800">Pose Questions</h5>
                <p className='fs-4 text-700' >
                When asked if they have any questions, the majority of candidates say, “No.” It is completely incorrect. Being prepared to ask questions that demonstrate an interest in what is going on in the company is part of knowing how to interview. In addition, asking questions allows you to determine whether this is the right place for you.
                </p>
                <h5 className="mt-4 mb-3  fs-2 fw-bold text-800">Don’t Give the Impression of Desperation</h5>
                <p className='fs-4 text-700' >
                When you approach an interview with the “please, please hire me” attitude, you appear desperate and insecure. During the interview, keep the three Cs in mind: cool, calm, and confident.
                </p>
                <h5 className="mt-4 mb-3  fs-2 fw-bold text-800">Work on Your Responses</h5>
                <p className='fs-4 text-700' >
                WYou know you can do the job; make sure the interviewer does as well. One method is to prepare well-thought-out responses to questions they are likely to ask.
                </p>
                <p className='fs-4 text-700' >
                Our expert advice can help you craft answers that highlight your skills and eagerness to get the job, from ice breakers (“Tell me about yourself”) to the nitty-gritty (“What’s your biggest weakness?”).
                </p>

            </div>
           
          </div>
        </div>
      </section>

      <div
      style={{ background: "#1e73be" }}
      className="bg-[#2078c7] text-white py-2 px-4 sm:px-8 md:px-16 flex flex-col md:flex-row justify-between items-center text-center "
    >
      <div
        className="container text-lg sm:text-xl md:text-center font-medium"
        style={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
        }}
      >
        <div
          className=" text-lg sm:text-xl  font-medium"
          style={{
            display: "flex",
            justifyContent: "space-between",
            textAlign: "center",
            flexWrap: "wrap",
          }}
        >
          <p
            className="fw-bold fs-3 text-center pt-2 me-3"
            style={{ color: "#ffffff" }}
          >
           0800 123 456
          </p>
          <p className="fw-medium fs-4 pt-2" style={{ color: "#ffffff" }}>
            {" "}
            Contact Us Today – We Answer Our Phones 24/7
          </p>
        </div>
        <Link
          href="#"
          className="ms-md-3 mt-md-0 mt-3 btn btn-outline-secondary hover-up"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={24}
            height={24}
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              className="stroke-dark"
              d="M8.89286 4.75H6.06818C5.34017 4.75 4.75 5.34017 4.75 6.06818C4.75 13.3483 10.6517 19.25 17.9318 19.25C18.6598 19.25 19.25 18.6598 19.25 17.9318V15.1071L16.1429 13.0357L14.5317 14.6468C14.2519 14.9267 13.8337 15.0137 13.4821 14.8321C12.8858 14.524 11.9181 13.9452 10.9643 13.0357C9.98768 12.1045 9.41548 11.1011 9.12829 10.494C8.96734 10.1537 9.06052 9.76091 9.32669 9.49474L10.9643 7.85714L8.89286 4.75Z"
              stroke="#111827"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Contact Us
        </Link>
      </div>
    </div>
    </Layout>
  )
}

export default Interview_Training
