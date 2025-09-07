'use client'

import React from "react";
import Layout from "@/components/layout/Layout";
import Link from "next/link";
import { useSearchParams } from "next/navigation";


/* ---------------  WINAXIS SERVICES DATA  --------------- */
const services = [
  /* ───────────── Medical Data Entry ───────────── */
  {
    id: "Medical_data_entry",
    images: [
       "/assets/imgs/WinAxis/telehealth.png",
      "/assets/imgs/WinAxis/l4.png"
    ],
    TitleData: {
      heroCta: "Outsource your organizations Telemedicine Billing to Winaxis for the easiest way to collect full reimbursement for the patients you treat remotely",
      title: "Winaxis offers affordable and effective Telemedicine Billing Services",
      intro: [
       "With tens of thousands of telehealth claims submitted and millions in telehealth charges collected for our clients, WINAXIS is your Revenue Cycle Partner to get your telehealth claims submitted correctly, paid to contract, and paid quickly.",
    
    
  ],
  providerProfile: {
    title: "WINAXIS: Finest Medical Data Entry Outsourcing Service",
    intro: [
      "WINAXIS offers digitally accessible data that helps to streamline operations. With this, we render better and efficient service. Our focused and motivated team works to ensure a high level of operational efficiency. We employ our skills towards ensuring efficient medical data entry service.",
      "We provide effective data management services for your business. We have experience of over a decade in serving hospitals. We have also served in clinics, healthcare companies, doctors, and related sectors. While you work on operational excellence, we, being a renowned Medical Data Entry Company, empower your business."
    ]
  },
      tagline:
        "WINAXIS extends Medical Data Entry Services for the following:",
      services: [
        "Hospital entry records",
        "Medication details records",
        "Patient details and chart information",
        "Patient’s billing and account details",
        "Charge entries",
        "Image record data entry",
        "Clinical and healthcare records",
        "Demographics entries",
        "Handwritten document data entry",
        "Surgical treatment records",
        "Payment posting",
        "Medical insurance claim forms",
        "Lab data records along with test data records",
        "Converting printed document into digital data",
        "Patient’s appointment and related information",
        "Other relevant medical and healthcare records",
      ],
      reasonsToChoose: {
        title: "Perks of Choosing WINAXIS for Outsourcing Medical Data Entry Services",
        cards: [
          {
            icon: "eye",
            text:
              "When an expert handles medical data entry services, you can focus your time on providing better treatment. Leave the data entry task to an expert for accurate results."
          },
          {
            icon: "bolt",
            text:
              "Management of records becomes efficient. We conducted procedures under the strict stipulations of the law."
          },
          {
            icon: "peace",
            text:
              "The security measures are also well imbibed in the documents. Our Outsourcing adheres to the Health Insurance Portability and Accountability Act (HIPPA) rules."
          },
          {
            icon: "diamond",
            text:
              "Easy access to digital records and viewed by the specialist when required. Our trained staff ensures exhaustive audits of HIPPA compliance."
          }
        ]
      }
    }
  },

  /* ───────────── Medical Record Indexing ───────────── */
  {
    id: "Medical_Record_Indexing",
    images: [
      "/assets/imgs/WinAxis/medical_record_banner.jpg",
      "/assets/imgs/WinAxis/medical_record.jpg"
    ],
    TitleData: {
      heroCta: "Medical Records Indexing helps quick retrieval & efficient record keeping",
      title: "Inbound Call Center Outsourcing Company",
      intro: [
        "Medical records scanning and indexing is efficient in storing information which is extracted from the treatment information and all other patients’ related information. It is important to store all the information in one place for ease of access and retrieval. The traditional task of manual data management was cumbersome, with chances of errors, hence; with changing time adopting advanced and technically sound ways is imperative. In this case, outsourcing the task of medical records indexing and management of the data digitally is the correct choice. It is not only error-free but also streamlined and easy to access the data.",
        
      ],
      providerProfile: {
        title: "What are the Challenges Faced During Medical Records Indexing?",
        intro: [
          "Perfect indexing of patient’s medical records requires a taskforce that is focused on this particular task. They must be well endowed with the ability to operate on the latest technologies and updated software. This is important since the professional must be so efficient that he or she can handle medical records indexing service management as well since patient details will have the details of the claim also as an imperative part of the medical record.",
        ]
      },
      /*tagline: "Reason to choose WINAXIS for Medical Record Indexing",
      services: [
        "Answering Services",
        "Customer Services",
        "Help Desk / Technical Support",
        "Inquiry Handling",
        "Product Information Services",
        "Interactive Voice Response IVR",
        "Inbound Web Chat",
        "Email Management Services",
        "Medical Answering Services",
        "Inbound Sales",
        "Order Taking",
        "Toll-Free Services"
      ],*/
      reasonsToChoose: {
        title: "Reason to choose WINAXIS for Medical Record Indexing",
        cards: [
          {
            icon: "eye",
            text:
              "We have a 24/7 operation policy which offers time-zone advantage. We allocate dedicated resources for your particular job."},
          {
            icon: "bolt",
            text:
              "Our experienced professionals hold the requisite skills and experience in record indexing. We strive to achieve customer satisfaction."
          },
          {
            icon: "peace",
            text:
              "Dedicated and shared agents to provide customer with medical record indexing. You will get access to trained staff."
          },
          {
            icon: "diamond",
            text:
              "We are an ISO 27001:2013 and 9001:2015 certified company. The accuracy rate is of 99.5%, which is best in the industry."
          }
        ]
      }
    }
  },

  /* ───────────── Medical Billing Solutions───────────── */
  {
    id: "Medical_Billing_Solutions",
    images: [
      "/assets/imgs/WinAxis/medical_billing_banner.jpg",
      "/assets/imgs/WinAxis/medical_billing.jpg"
    ],
    TitleData: {
      heroCta:
        "Accurate Outcomes with Faultless Billing to enhance Healthcare Revenue",
      title: "Medical Billing Services",
      intro: [
        "Healthcare companies have plenty of medical jobs to cater to. The medical tasks encompass taking care of the billing process, maintaining long term operations, ensuring sustained and focused collection process, and optimizing patient data. Handling all medical billing service-related tasks can get a bit heavy for the in-house medical service provider to handle hence, outsourcing the task would be the right decision. We are a renowned medical billing outsourcing company extending its services to businesses of all mass and size.",
        
      ],
      providerProfile: {
        title: "WINAXIS as an Outsource Medical Billing Service Provider",
        intro: [
          "WINAXIS streamlines the hefty task of the collection which helps overcome reimbursements, collection processes, minimizing the cost of operations and increasing efficiency delivered by the system. We adeptly satisfy and comply with all HIPAA requirements. We have a proficient team that handles medical billing outsourcing and all the other medical BPO services. We act as a part of your company working distantly to offer you the best service. The abounding years of experience have earned us the name amongst the top medical billing companies and prestige of a reliable and trusted outsourcing agent for the task."
        ]
      },
      /*tagline: "WINAXIS's wide range of Outbound Call Center Services:",
      services: [
        "Lead Generation",
        "Appointment Settings",
        "Cross Selling & Upselling",
        "Marketing & Sales Verification",
        "Marketing Intelligence Services",
        "Sales Lead Follow-up",
        "Telemarketing Services",
        "Cold Calling",
        "Warm Calling",
        "Product/Service Promotion",
        "Market Research & Survey",
        "E-mail & Direct Mail Follow-up",
        "Sales Lead Follow-up",
        "Service Satisfaction Follow-up",
        "Customer Follow-up Services",
        "Data Validation Services",
        "Research & Information Gathering",
        "Tele Surveys & Customer Acquisition"
      ],*/
      reasonsToChoose: {
        title:
          "Why choose WINAXIS for Medical Billing Services?",
        cards: [
          {
            icon: "eye",
            text:
              "Our services are HIPAA compliant and we are a certified company under ISO 27001:2013 or ISO 9001:201."
          },
          {
            icon: "bolt",
            text:
              "We have a team of professionals who ensure reduced errors on billings, denials, and rejection rates."
          },
          {
            icon: "peace",
            text:
              "Our team strictly adheres to the certified guidelines which ensure you are offered optimum level of service satisfaction."
          },
          {
            icon: "diamond",
            text:
              "Our procedures are focused towards increasing the medical services’ cash inflow to help the clients."
          }
        ]
      }
    }
  },

  /* ───────────── Medical Coding Service ───────────── */
  {
    id: "Medical_Coding_Service",
    images: [
      "/assets/imgs/WinAxis/medical_coding_banner1.jpg",
      "/assets/imgs/WinAxis/medical_coding1.jpg"
    ],
    TitleData: {
      heroCta:
        "Attain high-quality & accurate results to help improve the healthcare process with adept Medical Coding",
      title: "Medical Coding Expertise",
      intro: [
        "100% CPC Certified Coders. Strict Quality Assurance Standards. Get peace of mind that your coding achieves the highest level of specificity your documentation allows. Leveraging our optional Medical Coding Services ensures that your organization collects the most possible revenue from each and every encounter.",
        "WINAXIS employs more than 200 CPC Certified Coders. Each of these coders maintain an AAPC, AHIMA, or multiple certifications to provide the highest level of service to organizations who choose to add Coding to their revenue cycle offering from WINAXIS.",
        "Across all 5 of WINAXIS’s coding delivery locations 100% of our coders are employees of WINAXIS. Our coding expertise resides solely with employees of WINAXIS. No 3rd parties or separate organizations provide coding services to our clients.",
        "By controlling 100% of revenue cycle operations for our clients, both in our standard revenue cycle management offering and RCM + Coding, we’re able to provide aggressive pricing while assuring the highest quality of service and strict adherence to compliance regulations and best practices.",
      ],
      providerProfile: {
        title: "Clinical Documentation Improvement + Medical Coding Services",
        intro: [
          "Optimized Charges. Ongoing Provider Education. Chart review to ensure conditions that have been evaluated, monitored, or treated are captured in the encounter.",
          "Clinical documentation improvement from WINAXIS serves as the highest level of partnership for your organization’s providers and our expert medical coding staff. We provide ongoing education that empowers your providers with the most current and compliant coding methodology to ensure that billing is optimized for each encounter.", 
          "Ongoing provider education is provided both in-person and virtually according to the needs of your organization’s providers. Insights we provide range from code selection to missed charges to compliance exposure and everything in between.",
        ]
      },
      tagline: "WINAXIS's Coding Center of Excellence",
      services: [
        "We Code Millions and Millions of Charts Each Year Take Coding Compliance and Revenue Optimization Seriously",
        "The Coding Center of Excellence is our internal training program for new coders and also provides ongoing training and quality assurance for our coding employees.",
        "Our Coding Trainers are Professional Medical Coding Curriculum (PMCC) licensed instructors with the American Academy of Professional Coders (AAPC).",
        "All WINAXIS Coders are continuously monitored against internal and industry-standard benchmarks to ensure clean claim submission for high-velocity payments and to mitigate compliance exposure for our clients.",
        
      ],
      reasonsToChoose: {
        title: "Reason to choose WINAXIS for Medical Coding Service",
        cards: [
          {
            icon: "eye",
            text:
              "100% Data accuracy with in-house experts supervising and handling the task of medical coding. Medical coding service of WINAXIS is sure to provide accuracy, high-quality results, and streamlined operations."
          },
          {
            icon: "bolt",
            text:
              "We take away the stress of medical coding so that you can focus on your core business operations. We have a team of expert who is focused on delivering high-quality results with accurate data."
          },
          {
            icon: "peace",
            text:
              "The latest technological advancements that are conducted has made the medical coding task more accurate and streamlined. The dedication and delivery of cost-effective medical coding adhere to the best practice and recognized compliance"
          },
          {
            icon: "diamond",
            text:
              "We also offer our clients a chance to experience our services with the provision of “free trial”. Our focused and data-driven team offers adept management so as to ensure that no lags hinder the work."
          }
        ]
      }
    }
  },

  /* ───────────── Telehealth & Telemedicine Billing Services ───────────── */
  {
    id: "Telehealth_&_Telemedicine_Billing_Servicess",
    images: [
      "/assets/imgs/WinAxis/dental-insurance-banner.jpg",
      "/assets/imgs/WinAxis/dental-insurance-1.jpg"
    ],
    TitleData: {
      heroCta: "Customized Eligibility and Benefits Verification & RCM solutions for Dental Organizations of all sizes",
      title: "Winaxis is the Leading Dental Insurance Eligibility Verification Company",
      intro: [
        "WINAXIS has the experience to simplify and centralize back office operations.",
        "Every day, thousands of dentists rely on us to perform their essential revenue cycle processes consistently and in a timely manner like dental insurance eligibility verification. We enhance revenue, increase cash flow, and decrease operating costs."
      ],
      providerProfile: {
        title: "Dental Insurance Eligibility and Benefits powered by QuickVerify™",
        intro: [
          "Powerful QuickVerify EV Software + Expert Staff Saves Time and Improves Revenue",
          
        ]
      },
      tagline: "WINAXIS's Customer Care Service Inclusions",
      services: [
        "Customer Acquisition",
        "Tech Support",
        "Account & Order Management",
        "Retention",
        "Loyalty Management",
        "Survey Management"
      ],
      reasonsToChoose: {
        title: "How Outsourced Dental Insurance Verification Adds Value to Dental Practices and Organizations",
        subtitle: "WINAXIS’s QuickVerify™ dental insurance eligibility and benefits verification solution saves dental organizations time by helping you create proper treatment plans and clean claims that lead to improved revenue, faster cash flow, and increased patient satisfaction.",
        cards: [
          {
            icon: "eye",
            text:
              "Benefits of Outsourced Insurance Verification for Dental Practices"
          },
          {
            icon: "bolt",
            text:
              "We have a skilled staff that works incessantly to increase the revenue of your business."
          },
          {
            icon: "peace",
            text:
              "As a leading outsource customer service company, providing quality customer care services is our top priority."
          },
          {
            icon: "diamond",
            text:
              "We are an ISO 27001:2013 and 9001:2015 certified company providing outsourcing customer service to B2B and B2C companies."
          }
        ]
      }
    }
  },

  /* ───────────── Dental Insurance Eligibility Verification ───────────── */
  {
    id: "Dental_Insurance_Eligibility_Verification",
    images: [
      "/assets/imgs/WinAxis/dental-insurance-banner.jpg",
      "/assets/imgs/WinAxis/dental-insurance-1.jpg"
    ],
    TitleData: {
      heroCta: "Customized Eligibility and Benefits Verification & RCM solutions for Dental Organizations of all sizes",
      title: "Winaxis is the Leading Dental Insurance Eligibility Verification Company",
      intro: [
        "WINAXIS has the experience to simplify and centralize back office operations.",
        "Every day, thousands of dentists rely on us to perform their essential revenue cycle processes consistently and in a timely manner like dental insurance eligibility verification. We enhance revenue, increase cash flow, and decrease operating costs."
      ],
      providerProfile: {
        title: "Dental Insurance Eligibility and Benefits powered by QuickVerify™",
        intro: [
          "Powerful QuickVerify EV Software + Expert Staff Saves Time and Improves Revenue",
          
        ]
      },
      tagline: "Eliminate time-consuming, outbound dental insurance eligibility verification calls while streamlining your revenue cycle with QuickVerify™",
      services: [
        "Using your insurance breakdown forms, WINAXIS’s QuickVerify technology and experienced staff obtains ALL of the dental insurance eligibility and benefits information you need for future, same day appointments, and emergency appointments.",
        "The information is entered directly into your practice management system. Existing plans are attached to the corresponding patient or new plans are created as appropriate.",
      
        "QuickVerify will work with your existing practice management system. You can take advantage of outsourced eligibility and benefits verification with WINAXIS whether you’re using a mainstream, cloud-based, niche, or proprietary PM.",
        
      ],
      reasonsToChoose: {
        title: "How Outsourced Dental Insurance Verification Adds Value to Dental Practices and Organizations",
        subtitle: "WINAXIS’s QuickVerify™ dental insurance eligibility and benefits verification solution saves dental organizations time by helping you create proper treatment plans and clean claims that lead to improved revenue, faster cash flow, and increased patient satisfaction.",
        cards: [
          {
            icon: "eye",
            text:
              "Benefits of Outsourced Insurance Verification for Dental Practices"
          },
          {
            icon: "bolt",
            text:
              "We have a skilled staff that works incessantly to increase the revenue of your business."
          },
          {
            icon: "peace",
            text:
              "As a leading outsource customer service company, providing quality customer care services is our top priority."
          },
          {
            icon: "diamond",
            text:
              "We are an ISO 27001:2013 and 9001:2015 certified company providing outsourcing customer service to B2B and B2C companies."
          }
        ]
      }
    }
  },

  /* ─────────────Dental Billing Solutions ───────────── */
  {
    id: "Dental_Billing_Solutions",
    images: [
      "/assets/imgs/WinAxis/dental-billing-banner.jpg",
      "/assets/imgs/WinAxis/dental-billing-1.jpg"
    ],
    TitleData: {
      heroCta:
        "Winaxis is the nations leading dental billing provider. Learn how we’re helping dental organizations scale by reducing costs and optimizing revenue",
      title: "Dental Billing from Winaxis enables faster payments and removes insurance payer headaches from your practice or DSO",
      intro: [
        "WINAXIS is the nation’s leading Dental Billing solution provider. Every day thousands of dentists rely on our dental billing solution to perform their essential revenue cycle processes consistently and in a timely manner.",
        
      ],
      providerProfile: {
        title: "Dental Billing and RCM Service Highlights",
        intro: [
          "Our dental solutions provide end-to-end service for practices, groups, and Dental Service Organizations.",
          "Before patients arrive at your practice, our proprietary QuickVerify technology verifies your patients’ dental insurance eligibility. This eligibility data is then populated into your existing practice management software ensuring proper treatment plans and the creation of clean claims.",
          "Our claims statusing (tracing) and claims adjudication services then track unpaid claims and resubmit claims with applicable attachments to insurance carriers. Upon receipt of EOB’s, payments are posted by WINAXIS and any adjustments or denial follow ups are initiated. EOB’s are indexed to patient accounts for ease in accessing by your staff.",
          "Our dental service extends beyond just submitting claims. We handle patient and insurance A/R follow up and patient collections to ensure you are paid what you’re owed. Patient statement printing and mailing is also performed to your specifications.",
          "WINAXIS's dental solutions remove administrative burdens allowing your staff to spend more time interfacing with patients and growing your practice. Incorporating other services such as Credentialing, Fee Schedule Maintenance, Patient Service Center operations, and Accounts Payable processing further add to the benefits derived from WINAXIS's dental solutions. Costs are reduced, revenue increases, cash flow speeds up and patient expectations are met.",
          "Inquire Now to learn more, set up a demo, or request a quote from WINAXIS."
        
        ]
      },
      tagline: "Dental Billing Expertise Every 6 months WINAXIS’s dental service teams perform in excess of",
      services: [
        "Completed more than 3.5 million eligibility and benefit verifications",
        "Posted payments for more than 2.5 million CDT codes",
        "Checked the status of more than 250,000 claims",
        
      ],
      reasonsToChoose: {
        title: "Winaxis’s Dental Billing Services Enable Outstanding Financial Results",
        cards: [
          {
            icon: "eye",
            text:
              "Enhance Revenue"
          },
          {
            icon: "bolt",
            text:
              "Increase Cash Flow"
          },
          {
            icon: "peace",
            text:
              "Decrease Operating Costs"
          },
          {
            icon: "diamond",
            text:
              "Outstanding Satisfaction"
          }
        ]
      }
    }
  },

  /* ───────────── Tech Support ───────────── */
  {
    id: "Tech_Support",
    images: [
      "/assets/imgs/WinAxis/tech_banner.jpg",
      "/assets/imgs/WinAxis/tech.jpg"
    ],
    TitleData: {
      heroCta: "Outsource Tech Support Services for business operations",
      title: "Tech Support Outsourcing Company",
      intro:
        "WINAXIS offers a wide and extensive range of customer-care outsourcing service solutions that are both efficient and effective for a company's smooth business operations.",
      reasonsToChoose: {
        title: "Reason to choose WINAXIS for Tech Support",
        cards: [
          {
            icon: "eye",
            text:
              "We offer 24 × 7 customer-care support with 100 % operational accuracy and transparency."
          },
          {
            icon: "bolt",
            text:
              "We have a due-diligent team employed to handle your business tasks well."
          },
          {
            icon: "peace",
            text:
              "Our partnerships with industry-leading technologies and our team of highly experienced in-house professionals help us deliver efficient and profitable solutions."
          },
          {
            icon: "diamond",
            text:
              "We are an ISO 27001:2013 and 9001:2015 certified company. Our services adhere to strict quality-check guidelines and data-security norms."
          }
        ]
      }
    }
  },

  /* ───────────── Customer Acquisition & Retention ───────────── */
  {
    id: "Customer_Acquisition_Retention",
    images: [
      "/assets/imgs/WinAxis/customer_aquisition_banner.jpg",
      "/assets/imgs/WinAxis/customer_aquisition.jpg"
    ],
    TitleData: {
      heroCta:
        "Customer acquisition and retention services for more revenue and business growth",
      title: "Outsource Customer Acquisition & Retention Services",
      intro: [
        "Companies strive to gain new customers with the help of customer acquisition and ensure the existing customers are retained with the help of customer retention; this combined approach is known as customer acquisition and retention.",
        "Customer retention means ensuring that once a customer connects with you, the person doesn't lose faith in your brand."
      ],
      providerProfile: {
        title:
          "Generate More Business with Customer Acquisition and Retention Services",
        intro: [
          "We offer an in-house team of experts who work on the latest technology and specialized tools & infrastructure to ensure optimum customer satisfaction.",
          "Access to the latest technology, digitally advanced tools, and interactive CRM systems helps increase the efficiency of customer acquisition & retention outsourcing services."
        ]
      },
      reasonsToChoose: {
        title: "Why choose WINAXIS Customer Acquisition & Retention Service?",
        cards: [
          {
            icon: "eye",
            text:
              "We extend 24 × 7 support, making us available for customers at all times."
          },
          {
            icon: "bolt",
            text:
              "We are an ISO 27001:2013 and 9001:2015 certified company with 10+ years of experience."
          },
          {
            icon: "peace",
            text:
              "Our experienced team of professionals handles acquisition and retention tasks that drive lead generation and expand your customer base."
          },
          {
            icon: "diamond",
            text:
              "We follow set standards and maintain them with the latest tools and techniques, ensuring streamlined operations and higher efficiency."
          }
        ]
      }
    }
  },

  /* ───────────── Loyalty Management ───────────── */
  {
    id: "Loyalty_Management",
    images: [
      "/assets/imgs/WinAxis/loyaly_management_banner.jpg",
      "/assets/imgs/WinAxis/loyalty.jpeg"
    ],
    TitleData: {
      heroCta: "Loyalty Management Services",
      title: "Outsource Loyalty Management Services",
      intro: [
        "A brand's credibility is measured by the count of its satisfied customers.",
        "The task of comprehensive customer care support is not always possible to be managed in-house. Therefore, one must outsource this hefty task to a professional customer care outsourcing company."
      ],
      reasonsToChoose: {
        title: "Why choose WINAXIS for Loyalty Management?",
        cards: [
          {
            icon: "eye",
            text:
              "We extend 24X7 support which makes us available for our customers at all times."
          },
          {
            icon: "bolt",
            text:
              "We are an ISO 27001:2013 and 9001:2015 certified company with 10+ years of experience in delivering loyalty management services."
          },
          {
            icon: "peace",
            text:
              "We have an experienced team of professionals enhancing the relationship between the customers and the brand."
          },
          {
            icon: "diamond",
            text:
              "We work on a set standard & ensure to uphold the same with the latest tools and techniques for efficiency."
          }
        ]
      }
    }
  }
];



const CallCenterServices = () => {
  const searchParams = useSearchParams()
  const serviceId = searchParams.get('id') || 'Lead_Generation'
  const service = services.find(s => s.id === serviceId) || services[0]
console.log(service, "service")
  const currentIndex = services.findIndex(s => s.id === serviceId)
  const prevService = services[currentIndex - 1] || services[services.length - 1]
  const nextService = services[currentIndex + 1] || services[0]
      
  return (
    
    <Layout>
        
      <section>
        <div
          className="position-relative py-188" 
          style={{
            backgroundImage: `url(${service?.images[0]})` ,
            backgroundRepeat: 'no-repeat',   
    backgroundSize:  'cover', 
            backgroundPosition: 'center'
          }}
        >
          <div className="container position-relative z-2">
            <div className="row">
              <div className="col-lg-6">
                <div 
                  className="position-relative p-4 rounded-3"
                  style={{
                    background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.75) 0%, rgba(0, 0, 0, 0.6) 50%, rgba(0, 0, 0, 0.7) 100%)',
                    backdropFilter: 'blur(5px)'
                  }}
                >
                  <div className="bg-white bg-opacity-50 border border-primary-soft d-inline-flex rounded-pill px-4 py-1">
                    <span className="tag-spacing fs-6 text-color">
                      🚀 Welcome to Winaxis
                    </span>
                  </div>
                  
                  <h3 className="head-1 ds-5 my-3 text-white">
                  {service?.TitleData?.heroCta} 

                  </h3>
                  
                </div>
              </div>
            </div>
          </div>
          <div className="position-absolute top-0 start-0 z-0">
            <img src="/assets/imgs/hero-5/img-bg-line.png" alt="winaxis" />
          </div>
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
              <div className="col-lg-6 px-lg-7 height-12">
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
                <h5 className="ds-5 mt-3 mb-5">
                {service?.TitleData?.title}
                </h5>
                <p className="mb-5">
                {service?.TitleData?.intro[0]}
                </p>
                <p className="">
                {service?.TitleData?.intro[1]}
                </p>
                <p className="mb-5">
                {service?.TitleData?.intro[2]}
                </p>
                <p className="">
                {service?.TitleData?.intro[3]}
                </p>
                <p className="">
                {service?.TitleData?.intro[4]}
                </p>
                <p className="">
                {service?.TitleData?.intro[5]}
                </p>
                <p className="">
                {service?.TitleData?.intro[6]}
                </p>
                <p className="">
                {service?.TitleData?.intro[7]}
                </p>
                <p className="">
                {service?.TitleData?.intro[8]}
                </p>
                <p className="">
                {service?.TitleData?.intro[9]}
                </p>
                <p className="">
                {service?.TitleData?.intro[10]}
                </p>
                <p className="">
                {service?.TitleData?.intro[11]}
                </p>
                <p className="">
                {service?.TitleData?.intro[12]}
                </p>
                <p className="mb-5">
                {service?.TitleData?.intro[13]}
                </p>
              
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section-padding">
					<div className="container">
						
						<div className="row mt-6 position-relative">
							<div className="col-lg-4">
								<div className="p-2 mt-lg-8 rounded-4 shadow-1 bg-white position-relative z-1 hover-up" data-aos="fade-zoom-in" data-aos-delay={100}>
									<div className="card-service bg-white p-6 border rounded-4">
										<img src="/assets/imgs/service-1/icon-1.svg" alt="winaxis" />
										<h6 className="my-3">
                                        Telehealth Billing Expertise</h6>
										<p className="mb-6">Clean telehealth claims means faster payment.</p>
										
									</div>
								</div>
								
							</div>
							<div className="col-lg-4">
								<div className="p-2 mt-5 rounded-4 shadow-1 bg-white position-relative z-1 hover-up" data-aos="fade-zoom-in" data-aos-delay={300}>
									<div className="card-service bg-white p-6 border rounded-3">
										<img src="/assets/imgs/service-1/icon-3.svg" alt="winaxis" />
										<h6 className="my-3">Claims Handled for All Payers</h6>
										<p className="mb-6">We handle telehealth claims for Medicare, Medicaid, and Private Payers.</p>
										
									</div>
								</div>
								
							</div>
							<div className="col-lg-4">
								<div className="p-2 mt-lg-8 mt-5 rounded-4 shadow-1 bg-white position-relative z-1 hover-up hover-up" data-aos="fade-zoom-in" data-aos-delay={200}>
									<div className="card-service bg-white p-6 border rounded-3">
										<img src="/assets/imgs/service-1/icon-5.svg" alt="winaxis" />
										<h6 className="my-3">Keep Focus on your Patients </h6>
										<p className="mb-6">We stay up to date on Telehealth rules so you don’t have to.</p>
										
									</div>
								</div>
								
							</div>
							<div className="position-absolute top-50 start-50 translate-middle z-0">
								<img src="/assets/imgs/service-1/img-bg.png" alt="winaxis" />
							</div>
						</div>
					</div>
				</section>
							
      <section className="section-logo-cloud section-logo-cloud-5 position-relative">
                    <div className="container-fluid pt-110 pb-110 mt-lg-0 border-top border-bottom">
                        <div className="container">
                            <div className="">
                                <div className=" pb-lg-0 pb-8">
                                    <h4 className="">Telehealth and Telemedicine Billing Services
                                    </h4>
                                    <p className="m"><span>Billing for telemedicine and telehealth services has presented new challenges for healthcare organizations who were not providing remote care prior to COVID-19.  </span></p>
                                    <p className="">Healthcare organizations and providers who weren’t providing telemedicine services pre-COVID were quick to adopt technologies that enabled telehealth care. </p>
                                    <p className="">For many of these groups, they have experienced difficulties actually collecting reimbursement for the remote care that they have provided. </p>
                                    <p className="m"><span>Leverage our telemedicine billing services to provide the care your patients demand and collect the reimbursement you’re owed. </span></p>
                                    <p className="">{service?.TitleData?.providerProfile?.intro[4]} </p>
                                    <p className="">{service?.TitleData?.providerProfile?.intro[5]} </p>
                                    <p className="">{service?.TitleData?.providerProfile?.intro[6]} </p>
                                    
                                </div>
                         
                            </div>
                        </div>
                        <div className="bouncing-blobs-container rounded-4 fix">
                            <div className="bouncing-blobs-glass rounded-4" />
                            <div className="bouncing-blobs">
                                <div className="bouncing-blob bouncing-blob--green" />
                                <div className="bouncing-blob bouncing-blob--primary" />
                                <div className="bouncing-blob bouncing-blob--infor bouncing-blob--infor-2" />
                            </div>
                        </div>
                    </div>
                </section>
     
     
      
    </Layout>
  );
};

export default CallCenterServices;
