"use client";
import { useSearchParams } from 'next/navigation';
import React from 'react'
import Layout from "@/components/layout/Layout";
import Link from "next/link";
import { title } from 'process';
const services = [
  {
    id: "Website_design",
    images: [
      "/assets/imgs/WinAxis/pattern-16.png",
      "/assets/imgs/service-2/c-1.jpg",
      "/assets/imgs/WinAxis/port-item-4.jpg",
    ],
    TitleData: {
      heroCta: "Customized Digital Marketing",
      title: "CAREERS.",
      intro: [
        "Join the WINAXIS team!",
        "Winaxis offers a high paced and competitive environment to kickstart your career.",
        "Overall Development",
        "Diversified Work Environment",
        " Best in Industry Renumeration",
        "Platform to Demonstrate Your Abilities",
        "Continuous Growth Opportunity within the Organization",
        "Send your resume at career@winaxis.com",

        
      
      ],
      tagline:
        "Quality Embroidery You Can Trust",
      services: [
        "Embroider your way: With WINAXIS, you can easily embroider any design, logo, or text onto your clothes.",
        "Unique embroidery designs: With WINAXIS, you can have unique embroidery designs that are not available anywhere else.",
        "Custom Embroidery: WINAXIS can take your design and turn it into a custom embroidery file, ready to be sewn onto any fabric.",
        "No matter what your embroidery needs are, WINAXIS can help. We specialize in creating digitized embroidery, meaning that we can take your design and turn it into a stitch file that can be used by an embroidery machine.",
        
      ],
      reasonsToChoose: {
        title: "Turn Clicks Into Clients!",
        cards: [
          {
            icon: "eye",
            text: "We create incredible storytelling websites that produce paradigms of extraordinary brand experiences.",
            // text: "Call Us Now To Get Your Website Done..",
          },
        
        ],
      },

      keyobjectives: {
        title: "Key Objectives",
        subtitle: "Key learnings and metrics inform our KPIs. We'll focus on those goals that will move the needle, both at the team and corporate levels.",
        cards: [
          {
            icon: "eye",
            title: "Website Maintenance",
            text: "Our team can maintain your website and keep it up-to-date with the latest technology trends. This can include everything from optimizing your site for search engines to improving your user experience through better design techniques.",
          },
          {
            icon: "eye",
            title: "Social Media Strategy",
            text: "We have a team that can create content for your social media channels (Twitter, Facebook, LinkedIn, and Instagram). This content will be tailored specifically to your audience and industry so it resonates with them in the way you want it to. It will often be written in the voice of a real person instead of a bot.",
          },
          {
            icon: "eye",
            title: "Email Marketing Strategy",
            text: "We can build effective email campaigns that target your ideal customers based on their demographics and previous behavior on your website or social media sites.",
          },
          {
            icon: "eye",
            title: "Increase Traffic And Conversions",
            text: "Our web design company in Pune helps businesses increase their traffic and conversions by creating websites that are easy to navigate, provide a seamless user experience, and make it easy for your audience to find what they need when they need it.",
          },
        
        ],

        Greypart: [
          {
            title: "The majority of competitors have cutting-edge, expertly constructed websites that are valuable and draw customers in despite the tough competition.",
            subtitle: "Get a really great one with us!",
          },
        ]
      },

      ourstrategy: {
        title: "Our Strategy",
        subtitle:"Being the best web design company in Pune, we strive to build relationships with our clients. We know how important it is to have someone who can understand your needs and provide guidance when you need it most, so that's why we offer 24/7 support every single day. Get a really great one with us!",
        cards: [
          {
            icon: "eye",
            title: "Ideation and branding",
            text: "Decide on the visual look and feel, tone of voice, typography, and icons.",
          },
          {
            icon: "eye",
            title: "High-Fi mockups",
            text: "Combine approved copy, visuals, and wireframes.",
          },
          {
            icon: "eye",
            title: "Mood boarding",
            text: "Create a mood board for inspiration with images, text, and objects.",
          },
          {
            icon: "eye",
            title: "Development and Launch",
            text: "Hand over to the development team to begin coding and visual sourcing.",
          },
          {
            icon: "eye",
            title: "Copy and wireframes",
            text: "Create a copy. Build wireframes and plan the navigation simultaneously.",
          },
          {
            icon: "eye",
            title: "Revisions",
            text: "Test usability and run focus groups. Collect feedback and iterate.",
          },
        ],
       
      },
      

      
    },
  },

];
const BrandingSolutions = () => {
    const searchParams = useSearchParams();
  const serviceId = searchParams.get("id") || "Embroidery_Digitizing";
 
  const service = 
  services.find((s) => s.id === serviceId) || services[0];
  console.log(service, "ddvd")
  return (
   <Layout>

<section className="height-111 section-page-header py-7 fix position-relative">
        
        <div className="container position-relative z-2">
          <div className="row">
              <div className="col-lg-5">
            <div 
              className="position-relative p-4 rounded-3"
              style={{
                background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.75) 0%, rgba(0, 0, 0, 0.6) 50%, rgba(0, 0, 0, 0.7) 100%)',
                backdropFilter: 'blur(5px)'
              }}
            >
             <div className="pad3 bg-white bg-opacity-50 border border-primary-soft d-inline-flex rounded-pill px-4 py-1">
                      <span className="tag-spacing fs-6 text-color">
                        🚀 Welcome to Winaxis
                      </span>
                    </div>
            <h2 className='text-white pad2 text-left'>Careers</h2>
            </div>
            <div className="d-flex">
             
              
            </div>
          </div>
          </div>
        </div>
        <img
          className="height-111 position-absolute bottom-0 start-0 end-0 top-0 z-0"
          src="/assets/imgs/service-2/c1.png"
          alt="winaxis"
        />
        <div className="position-absolute top-0 left-0 right-0 bottom-0 bg-overlay-dark-pseudo z-1"></div>
        <div className="bouncing-blobs-container">
          <div className="bouncing-blobs-glass" />
          <div className="bouncing-blobs">
            <div className="position-absolute top-0 start-0 translate-middle-y bouncing-blob--green" />
            <div className="position-absolute top-0 end-0 bouncing-blob--primary" />
          </div>
        </div>
         <div className="position-absolute top-0 start-0 z-0">
              <img src="/assets/imgs/hero-5/img-bg-line.png" alt="winaxis" />
            </div>
      </section>
       
        <section className="section-cta-9 bg-3 pt-120 pb-lg-250 pb-120">
          <div className="container-fluid position-relative">
            <div className="container">
              <div className="row align-items-center">
                <div className="col-lg-6 text-start">
                  <div className="position-relative d-inline-block">
                    <div className="zoom-img rounded-3 mb-lg-0  mb-5">
                      <img
                        className="rounded-3"
                        src={`${service?.images[1]}`}
                        alt=""
                      />
                    </div>
                  </div>
                </div>
                <div className="col-lg-6 px-lg-7">
                <div
                    className="d-flex align-items-center justify-content-center bg-primary-soft border border-2 border-white d-inline-flex rounded-pill px-4 py-2"
                    data-aos="zoom-in"
                    data-aos-delay={100}
                  >
                    <img src="/assets/imgs/features-1/dots.png" alt="winaxis" />
                    <span className="tag-spacing fs-7 fw-bold text-color ms-2 text-uppercase">
                      Why choose us
                    </span>
                  </div>
                  <h5 className="ds-5 mt-3 mb-5">{service?.TitleData?.title}</h5>
                  <p className="mb-5">{service?.TitleData?.intro[0]}</p>
                  <p className="mb-5 ">{service?.TitleData?.intro[1]}</p>
                  <p className="mb-5 m"> <i><img src="/assets/imgs/service-2/s1.png" alt="" /></i> {service?.TitleData?.intro[2]}</p>
                  <p className="mb-5 m"><i><img src="/assets/imgs/service-2/s3.png" alt="" /></i> {service?.TitleData?.intro[3]}</p>
                  <p className="mb-5 m"><i><img src="/assets/imgs/service-2/s5.png" alt="" /></i> {service?.TitleData?.intro[4]}</p>
                  <p className="mb-5 m"><i><img src="/assets/imgs/service-2/s6.png" alt="" /></i> {service?.TitleData?.intro[5]}</p>
                  <p className="mb-5 m"><i><img src="/assets/imgs/service-2/s7.png" alt="" /></i> {service?.TitleData?.intro[6]}</p>
                  <p className="mb-5 m">Send your resume at <span>career@winaxis.com</span></p>
                  <p className="mb-5">{service?.TitleData?.intro[8]}</p>
                </div>
              </div>
            </div>
          </div>
         
         
          
          <section>
            <div ></div>
          </section>
        </section>

       
       


{/*{serviceId !== "Embroidery_Digitizing"  && serviceId !=="Document_Products" && (
 {/*} <section className="section-logo-cloud section-logo-cloud-5 position-relative">
  <div className="container-fluid pt-110 pb-110 mt-lg-0 border-top border-bottom">
    <div className="container">
      <div className="">
        <div className=" pb-lg-0 pb-8">
          <h4 className="">
            {service?.TitleData?.providerProfile?.title}
          </h4>
          <p className="pt-2 pb-4">
            {service?.TitleData?.providerProfile?.intro[0]}{" "}
          </p>
          <p className="pt-2 pb-4">
            {service?.TitleData?.providerProfile?.intro[1]}{" "}
          </p>
        </div>
      </div>
    </div>
   
  </div>
</section>*/}
 


   
        </Layout>
  )
}

export default BrandingSolutions
