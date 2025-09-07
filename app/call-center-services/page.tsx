"use client";

import React from "react";
import Layout from "@/components/layout/Layout";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

/* ---------------  WINAXIS SERVICES DATA  --------------- */
const services = [
  /* ───────────── Lead Generation ───────────── */
  {
    id: "Lead_Generation",
    images: [
      "/assets/imgs/WinAxis/lead_genereation_banner.jpeg",
      "/assets/imgs/WinAxis/lead_genereation.jpeg",
    ],
    TitleData: {
      heroCta: "Lead Generation",
      title: "Lead Generation",
      intro: [
        "Lead generation is the process of reaching out to the public at large for the sake of offering services and products produced by a company.",
        "The driven and adroit call center agents of WINAXIS offer you the best lead generation outsourcing services. Our outbound agents are trained in the persuasive skills of salesmanship, providing you a better chance of converting a lead into a purchase. Our call center agents are a natural extension to your marketing workforce. Since our inception, we have been offering outsourced lead generation services to our clients and have delivered them a high return on their investments.",
      ],
      tagline:
        "Outsource lead generation services to Winaxis and experience increased lead volume, customer satisfaction level and decreased cost per lead.",
      services: [
        "Appointment Setting",
        "Event Registrations",
        "Demo Setting and Presentations",
        "Lead Nurturing",
        "Sales Prospecting",
        "Customer Database Cleansing",
        "Phone Surveys",
      ],
      reasonsToChoose: {
        title: "Reason to choose WINAXIS for Lead Generation",
        cards: [
          {
            icon: "eye",
            text: "Our partnerships with industry leading B2B database networks, technologies and team of highly experienced in-house telemarketers help us to deliver technology sales leads that are more likely to convert.",
          },
          {
            icon: "bolt",
            text: "Our lead generation agents maintain the highest levels of customer satisfactions at all times, so that your customers always stay happy with your product/service and promote your brand through positive word of mouth.",
          },
          {
            icon: "peace",
            text: "Our outbound agents are trained in the persuasive skills of salesmanship, providing you a better chance of converting a lead into a purchase. Our call center agents are a natural extension to your marketing workforce.",
          },
          {
            icon: "diamond",
            text: "We help in reaching maximum customers, improving efficiency and customer satisfaction level, reducing operational cost and increasing the business profitability.",
          },
        ],
      },
    },
  },

  /* ───────────── Inbound Call Center ───────────── */
  {
    id: "Inbound_Call_Center",
    images: [
      "/assets/imgs/WinAxis/inbound_banner1.jpg",
      "/assets/imgs/WinAxis/inbound_1.jpg",
    ],
    TitleData: {
      heroCta: "Take your Inbound Call Center Services to the Next Level",
      title: "Inbound Call Center Outsourcing Company",
      intro: [
        "An inbound call center is devised to provide support, sales, services and in general answer queries of customers over the phone. The competitive world of modern-day amalgamates the quality of inbound calling with customer satisfaction. The better help you offer your customers, the more are the chances of you converting them into revenue-generating customers with utmost customer satisfaction.",
        "The challenge faced with an inbound call center services is maintaining it efficiently. The cost of hiring a specialized staff along with maintaining an infrastructure to well equip all the necessities is quite high. Since not every business can employ state-of-the-art infrastructure for the task, it is wise to outsource inbound contact center service to a service matter expert.",
        "WINAXIS is here to help!",
      ],
      providerProfile: {
        title: "WINAXIS your Trusted Partner for Inbound Call Center Services",
        intro: [
          "WINAXIS employs over a decade of experience in offering inbound call center services with a well-trained staff, experienced and learned equipped resources. Our due diligent team is focused on providing finest inbound call center outsourcing services and improving communication so that potential customers feel empowered with the service and the present customers feel satisfied, this helps to improve the credibility of an outsourcing partner.",
          "We have been providing inbound call center outsourcing to different industries like banking and financial, healthcare, insurance, manufacturing, travel and hospitality, automotive, energy utilities, logistics, publishing, retail and consumer, telecommunication and much more. We are one of the trusted inbound call center services providers to leading companies in the world. Our inbound call center solutions have already helped companies to stay head in competition.",
        ],
      },
      tagline: "Inbound Call Center Solutions by WINAXIS",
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
        "Toll-Free Services",
      ],
      reasonsToChoose: {
        title: "Why Choose WINAXIS for Inbound Call Center Services?",
        cards: [
          {
            icon: "eye",
            text: "We offer 24 X 7 customer care support care with 100% operational accuracy and transparency. Inbound call center solutions that boost business productivity.",
          },
          {
            icon: "bolt",
            text: "Our experienced professionals hold the requisite skills and experience in handling inbound calls. Regular training and refining the skills of team to enhance their competency is one of our major USPs.",
          },
          {
            icon: "peace",
            text: "Dedicated and shared agents to provide customer with enhance calling experience like perfect communication, immediate answering and resolve queries easily.",
          },
          {
            icon: "diamond",
            text: "We are an ISO 27001:2013 and 9001:2015 certified company. Our inbound call center services adhere to strict quality check guidelines and data security norms to deliver high-quality services.",
          },
        ],
      },
    },
  },

  /* ───────────── Outbound Call Center ───────────── */
  {
    id: "Outbound_Call_Center",
    images: [
      "/assets/imgs/WinAxis/l5.png",
      "/assets/imgs/WinAxis/outbound1.jpg",
    ],
    TitleData: {
      heroCta:
        "Outbound Call Center Outsourcing to Boost Revenue & Improve Operational Efficiency",
      title: "Customized Outbound Call Center Services",
      intro: [
        "An outbound call center consists of a group of call center agents which make outgoing calls to existing as well as prospective customers. High-quality and efficient outbound call center services are imperative for the business. It is with the help of outbound calls that successful sales calls, customer service, and execution of marketing research surveys and analysis are handled well.",
        "Keeping track of the business happenings and ensuring effective business operations are the essential drivers for marketing success. Though essential, it is undeniable that the cost of setup can be formidable for business, hence outbound call center outsourcing would be the correct option.",
      ],
      providerProfile: {
        title: "WINAXIS as an Outbound Call Center Services Provider",
        intro: [
          "WINAXIS boasts of high-quality and business efficiency by handling the task of outbound calls on behalf of your business. Excellent record of accomplishment is boasted by our team of professionals. Our expert resources & effective support handling mechanism, we handle outbound calling task proficiently.",
          "WINAXIS is offering its outbound call center outsourcing services to different industries like automotive, insurance, energy utilities, healthcare, banking and financial, manufacturing, travel and hospitality, logistics, publishing, retail and consumer, telecommunication and much more. We are one of the leading outbound call center companies in the business. We have more than 10+ years of experience in providing outbound call center outsourcing services to our clients globally.",
        ],
      },
      tagline: "WINAXIS's wide range of Outbound Call Center Services:",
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
        "Tele Surveys & Customer Acquisition",
      ],
      reasonsToChoose: {
        title:
          "What makes WINAXIS Different from Other Outbound Call Center Companies?",
        cards: [
          {
            icon: "eye",
            text: "Our outbound call center outsourcing services are available 24 X 7. We help in optimizing the call process and reaching maximum customer, improving efficiency, reducing operational cost and increasing the business profitability.",
          },
          {
            icon: "bolt",
            text: "We are an ISO 27001:2013 and 9001:2015 certified company. Our services adhere to strict quality check guidelines and data security norms to deliver high-quality services.",
          },
          {
            icon: "peace",
            text: "WINAXIS has a trained staff that offers reliable services to its clientele. Our team is adept at handling a large volume call efficiently.",
          },
          {
            icon: "diamond",
            text: "Enhanced communication system for multi-channel communication. Our B2B and B2C outbound call center outsourcing services are an efficient way to win customers, develop good customer relationships and improving sales and generating profits.",
          },
        ],
      },
    },
  },

  /* ───────────── Telemarketing ───────────── */
  {
    id: "Telemarketing_Services",
    images: [
      "/assets/imgs/WinAxis/l6.png",
      "/assets/imgs/WinAxis/telemarketing.png",
    ],
    TitleData: {
      heroCta:
        "Outsourced Telemarketing Services to Boost your B2B & B2C Business",
      title:
        "Build Healthier Customer Relationships with Telemarketing Services",
      intro: [
        "Telemarketing is one of the most popular and dynamic marketing strategies. This direct approach can be called word of mouth technique that helps spread the word pertaining to the product or services to the target audience. Telemarketing services act as an extension of your business which helps generate interest in the potential customers about new launches, products, and services.",
        "Efficient telemarketing services helps in boosting sales and business. Handling telemarketing services need expertise and at times difficult to handle in-house. This is why most of the companies have resorted to a better alternative and that is investing in telemarketing outsourcing services.",
      ],
      providerProfile: {
        title: "WINAXIS as a Telemarketing Service Partner",
        intro: [
          "Outsourcing the task of telemarketing services to WINAXIS is sure to prove beneficial. In-store strategic plans are devised carefully so that you gain a competitive edge in the marketing landscape. Our robust inbound telemarketing services ensure that we provide you the audience for your product.",
          "WINAXIS has experience of more than 10+ years; our hands-on experience, satisfied clientele base, and returning customers are a clear testimonial of our optimal outbound telemarketing services.",
        ],
      },
      tagline: "Telemarketing Outsourcing Services Offered by WINAXIS",
      services: [
        "B2B telemarketing services",
        "B2C telemarketing services",
        "Feedback",
        "Prompt response to inquiries",
        "Outbound telemarketing services",
        "Inbound telemarketing services",
        "Customer satisfaction surveys",
        "Appointment setting services",
        "Database selling services",
        "Research surveys and polling",
      ],
      reasonsToChoose: {
        title: "Why Choose WINAXIS for Telemarketing Services?",
        cards: [
          {
            icon: "eye",
            text: "24X7 customer support services to extend a round-the-clock assistance to resolve customer inquiries.",
          },
          {
            icon: "bolt",
            text: "We are a global telemarketing outsource service provider and aim at offering the finest services to our valuable clients.",
          },
          {
            icon: "peace",
            text: "We have a dedicated team of professionals who handle all the B2C and B2B telemarketing campaigns with effectiveness.",
          },
          {
            icon: "diamond",
            text: "With an experience of over a decade, we are proficient in customer handling and have gained prowess to tackle varying issues.",
          },
        ],
      },
    },
  },

  /* ───────────── Chat Support Services ───────────── */
  {
    id: "Chat_Support_Services",
    images: [
      "/assets/imgs/WinAxis/l9.png",
      "/assets/imgs/WinAxis/chat.jpg",
    ],
    TitleData: {
      heroCta:
        "High-Quality Chat Support Services to Stay Connected with Clients",
      title: "Outsource Live Chat Support Services",
      intro: [
        "Chat support services are a boon that helps companies and organizations manage their customers better by imparting them an online platform for support, grievances, and any other related issue to the core task. Chat support service is an effective communication channel that aids as a prominent support tool.",
        "With the help of live chat support outsourcing service, the business marketing conversion rate of prospect leads into revenue-generating customers is increased. No heavy initial investment or high operational expenses are administered on the business.",
      ],
      providerProfile: {
        title: "WINAXIS a Leading Live Chat Support Service Provider",
        intro: [
          "In a digital age, online chat support services are a must-have tool for your business to stay ahead of competitors. It saves company money and time as chat agents can serve more clients than any other medium like phone or email.",
          "WINAXIS holds an abounding experience of 10 years and more. The cost-effective rates of chat support service along with a due-diligent team who understands the work process ensure visitors quickly find the right products and services they are looking for.",
        ],
      },
      tagline: "Chat Support Services by WINAXIS",
      services: [
        "Online Chat",
        "Visitor's Chat Region",
        "Inbound Customer Support",
        "Telemarketing",
        "Products/Services Info Chat",
        "Billing Support",
        "Helpdesk Support",
        "Technical Support",
        "Order Management",
        "Verification",
        "Order Processing Queries",
        "Customer Inquiries",
        "Grievance Resolution Chat",
      ],
      reasonsToChoose: {
        title: "Outsource Chat Support Services to WINAXIS for Maximum Benefit",
        cards: [
          {
            icon: "eye",
            text: "We are an ISO 27001:2013 and 9001:2015 certified company. WINAXIS offers the provision of 100% security of confidential data and information with online chat support outsourcing service.",
          },
          {
            icon: "bolt",
            text: "We extend state-of-the-art infrastructure with high-quality communication tools to offer on-time delivery of services, providing a cost-effective business solution with chat support service.",
          },
          {
            icon: "peace",
            text: "WINAXIS’s live chat support outsourcing services are accessible 24/7. Stay connected with your customers faster than via email or phone.",
          },
          {
            icon: "diamond",
            text: "Weekly or monthly reports are sent to clients to help them monitor progress. Increase reach and maintain long-lasting customer relationships with our outsourced chat support services.",
          },
        ],
      },
    },
  },

  /* ───────────── Customer Care Support ───────────── */
  {
    id: "Customer_Care_Support",
    images: [
      "/assets/imgs/WinAxis/l7.png",
      "/assets/imgs/WinAxis/custom_care_services.jpg",
    ],
    TitleData: {
      heroCta: "Outsource Customer Service the Right Way",
      title: "Quality Customer Care Outsourcing Services",
      intro: [
        "“It is not the employer who pays the wages. Employers only handle the money. It is the customer who pays the wages.” – Henry Ford",
        "The above-mentioned quote clearly emphasizes the importance of customers. In all likelihood, customer satisfaction is something that should find a place in the top priorities of every company. Since it is impossible to satisfy a customer without caring for him, the efficiency of customer care services is definitely of great significance to a business.",
      ],
      providerProfile: {
        title: "Outsource Customer Support Service to WINAXIS",
        intro: [
          "WINAXIS offers a wide and extensive range of customer care outsourcing service solutions which are efficient and effective for company's smooth business operations.",
          "Our outsourced customer care services involve state-of-the-art technology and the latest updated technology. The medium of channels we use consist of chat, email, web and fax support, it is inclusive of sales, marketing and service.",
        ],
      },
      tagline: "WINAXIS's Customer Care Service Inclusions",
      services: [
        "Customer Acquisition",
        "Tech Support",
        "Account & Order Management",
        "Retention",
        "Loyalty Management",
        "Survey Management",
      ],
      reasonsToChoose: {
        title: "Reason to Outsource Customer Support Services to WINAXIS",
        cards: [
          {
            icon: "eye",
            text: "We offer 24 X 7 support and competent services that ensure overall customer assistance.",
          },
          {
            icon: "bolt",
            text: "We have a skilled staff that works incessantly to increase the revenue of your business.",
          },
          {
            icon: "peace",
            text: "As a leading outsource customer service company, providing quality customer care services is our top priority.",
          },
          {
            icon: "diamond",
            text: "We are an ISO 27001:2013 and 9001:2015 certified company providing outsourcing customer service to B2B and B2C companies.",
          },
        ],
      },
    },
  },

  /* ───────────── Email Support ───────────── */
  {
    id: "Email_Support",
    images: [
      "/assets/imgs/WinAxis/l8.png",
      "/assets/imgs/WinAxis/email.jpg",
    ],
    TitleData: {
      heroCta:
        "Outsource Email Support Services for Easy and Quick Communication",
      title: "Email Support Services",
      intro: [
        "Email support services are essential to handle all the technical issues and other important operational tasks. Email saves a great amount of time and manpower, by sending across issues and resolutions or follow ups on mails. All the troubleshooting process or clients guideline instructions can be sent over mail with ease. It is imperative that the email support service for any business is strong and prompt, since businesses take important decision on basis of the emails.",
        "They are even necessary for internal communication of the business. Hence, businesses look to outsource email support services to an expert company. Business can save time and money by using email services for marketing and sales and even support and services to clients globally. With effective email support services businesses can reach out important goals and make business more profitable.",
      ],
      providerProfile: {
        title: "WINAXIS - Email Support Customer Service",
        intro: [
          "WINAXIS customer email support service offers quick fixes and accurate solutions with standard, highly reliable procedures.",
          "We have been providing email support services for more than 10+ years with an expert team of professionals.",
        ],
      },
      tagline: "WINAXIS provides a wide range of email support services",
      services: [
        "Customer support",
        "Technical support",
        "Query resolution",
        "Verification",
        "Escalation Management",
        "Information & Product queries",
        "Cross selling & upselling emails",
        "After sales queries",
        "Non technical support",
      ],
      reasonsToChoose: {
        title: "Reason to choose WINAXIS for Email Support Services",
        cards: [
          {
            icon: "eye",
            text: "We extend 24 X 7 services to provide you ease and best quality of work.",
          },
          {
            icon: "bolt",
            text: "WINAXIS offers cost-effective email support outsourcing service.",
          },
          {
            icon: "peace",
            text: "Our team of experienced & trained professionals is adept at delivering flawless and abounding results every day.",
          },
          {
            icon: "diamond",
            text: "We are an ISO 27001:2013 and 9001:2015 certified company. Client and company privacy is our utmost priority.",
          },
        ],
      },
    },
  },

  /* ───────────── Tech Support ───────────── */
  {
    id: "Tech_Support",
    images: [
      "/assets/imgs/WinAxis/tech_banner.jpg",
      "/assets/imgs/WinAxis/tech.jpg",
    ],
    TitleData: {
      heroCta: "Outsource Tech Support Services for business operations",
      title: "Tech Support Outsourcing Company",
       intro: [
         "WINAXIS offers a wide and extensive range of customer care outsourcing service solution which is efficient and effective for company’s smooth business operations. We have due diligent team employed to handle your business tasks well.",
            "We understand that a customer is prime important to business hence, our team works to the best of their capability to ensure high-level customer interaction and satisfaction.",
        ],
      
        
  
      reasonsToChoose: {
        title: "Reason to choose WINAXIS for Tech Support",
        cards: [
          {
            icon: "eye",
            text: "We offer 24 X 7 customer care support care with 100% operational accuracy and transparency. .",
          },
          {
            icon: "bolt",
            text: "We have due diligent team employed to handle your business tasks well. We understand that a customer is prime important to business hence, our team works to the best of their capability to ensure high-level customer interaction and satisfaction.",
          },
          {
            icon: "peace",
            text: "Our partnerships with industry leading technologies and team of highly experienced in-house professionals help us to deliver most efficient and profitable solutions.",
          },
          {
            icon: "diamond",
            text: "We are an ISO 27001:2013 and 9001:2015 certified company. Our services adhere to strict quality check guidelines and data security norms to deliver high-quality services. We provide solutions with advanced technology like, self-service, multilevel IVR and intelligent routing, etc.",
          },
        ],
      },
    },
  },

  /* ───────────── Customer Acquisition & Retention ───────────── */
  {
    id: "Customer_Acquisition_Retention",
    images: [
      "/assets/imgs/WinAxis/l10.png",
      "/assets/imgs/WinAxis/customer_aquisition.jpg",
    ],
    TitleData: {
      heroCta:
        "Customer acquisition and retention services for more revenue and business growth",
      title: "Outsource Customer Acquisition & Retention Services",
      intro: [
        "Companies strive to gain new customers with the help of customer acquisition and ensure the existing customers are retained with the help of customer retention, this combined together is known as customer acquisition and retention. The acquisition can be a typical process which requires marketing excellence to help turn potential customers into revenue-generating identities. It is in hopes of the customer adding value & enhancing the overall profit numbers of the company that businesses outsource customer acquisition services",
        "Customer retention refers to ensuring that once a customer connects with you, the person doesn’t lose faith in your business. When it is time for you to outsource customer acquisition services you must use the right tactics that help you save both time as well as money. To save you from experimenting & losing valuable time trying out different things, customer acquisition outsourcing services by Winaxis is sure to help you.",
      ],
      providerProfile: {
        title:
          "Generate More Business with Customer Acquisition and Retention Services",
        intro: [
          "We offer an in-house team of experts who work on the latest technology and specialized tools & infrastructure to ensure optimum customer satisfaction.",
          "Access to the latest technology, digitally advanced tools, and interactive CRM systems helps increase the efficiency of customer acquisition & retention outsourcing services.",
        ],
      },
      reasonsToChoose: {
        title: "Why choose WINAXIS Customer Acquisition & Retention Service?",
        cards: [
          {
            icon: "eye",
            text: "We extend 24X7 support which makes us available for our customers at all times. WINAXIS help you find, acquire, and retain customers across multiple channels for more business profitability.",
          },
          {
            icon: "bolt",
            text: "We are an ISO 27001:2013 and 9001:2015 certified company with 10+ years of experience in delivering customer acquisition and retention services to companies worldwide.",
          },
          {
            icon: "peace",
            text: "We have an experienced team of professional in handling customer’s services pertaining to acquisition and retention of clients in lead generation and increasing customer base.",
          },
          {
            icon: "diamond",
            text: "We work on a set standard & ensure to uphold the same. Our body of work is more streamlined and maintained better with latest tools and techniques for efficiency.",
          },
        ],
      },
    },
  },

  /* ───────────── Loyalty Management ───────────── */
  {
    id: "Loyalty_Management",
    images: [
      "/assets/imgs/WinAxis/Loyalty_Management.png",
      "/assets/imgs/WinAxis/loyalty.jpeg",
    ],
    TitleData: {
      heroCta: "Loyalty Management Services",
      title: "Outsource Loyalty Management Services",
      intro: [
        "A brand’s credibility is measured by the count of its satisfied customers. It is brand’s prime responsibility to improve customer care effectiveness and help companies minimize the overhead cost and enhance the customer satisfactions. It is significantly important to offer a support service to customers to avert any inconvenience the customers may face.",
        "The task of comprehensive customer care support is not always possible to be managed in-house. Therefore, one must outsource this hefty task to a professional customer care outsourcing companies. Customer care outsourcing helps you focus on your business and enhances the relationship between the customers and the brand. Our team works to the best of their capability to ensure high-level customer interaction and satisfaction.",
      ],
      reasonsToChoose: {
        title: "Why choose WINAXIS for Loyalty Management?",
        cards: [
          {
            icon: "eye",
            text: "We extend 24X7 support which makes us available for our customers at all times. WINAXIS help you find, acquire, and retain customers across multiple channels for more business profitability.",
          },
          {
            icon: "bolt",
            text: "We are an ISO 27001:2013 and 9001:2015 certified company with 10+ years of experience in delivering loyalty management services to companies worldwide.",
          },
          {
            icon: "peace",
            text: "We have an experienced team of professional in your business and enhances the relationship between the customers and the brand and increasing customer base.",
          },
          {
            icon: "diamond",
            text: "We work on a set standard & ensure to uphold the same. Our body of work is more streamlined and maintained better with latest tools and techniques for efficiency.",
          },
        ],
      },
    },
  },
];

const CallCenterServices = () => {
  const searchParams = useSearchParams();
  const serviceId = searchParams.get("id") || "Lead_Generation";
  const service = services.find((s) => s.id === serviceId) || services[0];
  console.log(service, "service");
  const currentIndex = services.findIndex((s) => s.id === serviceId);
  const prevService =
    services[currentIndex - 1] || services[services.length - 1];
  const nextService = services[currentIndex + 1] || services[0];

  return (
    <Layout>
      {  serviceId !=="Inbound_Call_Center" &&  serviceId !=="Outbound_Call_Center" &&  serviceId !=="Telemarketing_Services" &&  serviceId !=="Customer_Care_Support" && serviceId !=="Email_Support" && serviceId !=="Chat_Support_Services" && serviceId !=="Tech_Support" && serviceId !=="Customer_Acquisition_Retention" && serviceId !=="Loyalty_Management" &&  (
      <section className="section-page-header py-10 fix position-relative">
					<div className="container position-relative z-1">
						<div className="text-start">
							<h3>Lead Generation</h3>
							<div className="d-flex">
								<Link href="#">
									<p className="mb-0 text-900">Home</p>
								</Link>
								<svg className="mx-3 mt-1" xmlns="http://www.w3.org/2000/svg" width={8} height={13} viewBox="0 0 8 13" fill="none">
									<path className="stroke-dark" d="M1 1.5L6.5 6.75L1 12" stroke="#111827" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
								</svg>
								<p className="b mb-0">What we do</p>
							</div>
						</div>
					</div>
					<img className="position-absolute bottom-0 start-0 end-0 top-0 z-0" src="/assets/imgs/page-header/bg-line.png" alt="winaxis" />
					<div className="bouncing-blobs-container">
						<div className="bouncing-blobs-glass" />
						<div className="bouncing-blobs">
							<div className="position-absolute top-0 start-0 translate-middle-y bouncing-blob--green" />
							<div className="position-absolute top-0 end-0 bouncing-blob--primary" />
						</div>
					</div>
				</section> )}   
        {  serviceId !=="Lead_Generation" &&  serviceId !=="Outbound_Call_Center" &&  serviceId !=="Telemarketing_Services" &&  serviceId !=="Customer_Care_Support" && serviceId !=="Email_Support" && serviceId !=="Chat_Support_Services" && serviceId !=="Tech_Support" && serviceId !=="Customer_Acquisition_Retention" && serviceId !=="Loyalty_Management" &&  (
        <section className="section-page-header py-10 fix position-relative">
					<div className="container position-relative z-1">
						<div className="text-start">
							<h3>Inbound Call Center</h3>
							<div className="d-flex">
								<Link href="#">
									<p className="mb-0 text-900">Home</p>
								</Link>
								<svg className="mx-3 mt-1" xmlns="http://www.w3.org/2000/svg" width={8} height={13} viewBox="0 0 8 13" fill="none">
									<path className="stroke-dark" d="M1 1.5L6.5 6.75L1 12" stroke="#111827" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
								</svg>
								<p className="b mb-0">What we do</p>
							</div>
						</div>
					</div>
					<img className="position-absolute bottom-0 start-0 end-0 top-0 z-0" src="/assets/imgs/page-header/bg-line.png" alt="winaxis" />
					<div className="bouncing-blobs-container">
						<div className="bouncing-blobs-glass" />
						<div className="bouncing-blobs">
							<div className="position-absolute top-0 start-0 translate-middle-y bouncing-blob--green" />
							<div className="position-absolute top-0 end-0 bouncing-blob--primary" />
						</div>
					</div>
				</section> )} 
        {  serviceId !=="Lead_Generation" &&  serviceId !=="Inbound_Call_Center" && (
              <section>
          <div
            className="position-relative py-188"
            style={{
              backgroundImage: `url(${service?.images[0]})`,
    backgroundRepeat: "no-repeat",
    backgroundSize: "cover",       
    backgroundPosition: "center",  
    height: "100vh",               
    width: "100%",                 
    display: "flex",              
    alignItems: "center",
    justifyContent: "center"
            }}
          >
          <div className="container position-relative z-2">
            <div className="row">
              <div className="col-lg-6">
                <div 
                  className="p-8 position-relative rounded-3"
                  style={{
                    background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.75) 0%, rgba(0, 0, 0, 0.6) 50%, rgba(0, 0, 0, 0.7) 100%)',
                    backdropFilter: 'blur(5px)'
                  }}
                >
                  <div className="bg-white bg-opacity-50 border border-primary-soft d-inline-flex rounded-pill px-4 py-1">
                    <span className="tag-spacing fs-6 text-primary">
                      🚀 Welcome to Winaxis
                    </span>
                  </div >

                  <h3 className="head-1 ds-5 my-3 text-white">{service?.TitleData?.heroCta}</h3>
                </div>
              </div>
            </div>
          </div>
          <div className="position-absolute top-0 start-0 z-0">
            <img src="/assets/imgs/hero-5/img-bg-line.png" alt="winaxis" />
          </div>
        </div>
      </section>)}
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
                <p className="mb-5">{service?.TitleData?.intro[1]}</p> 
              </div>
            </div>
          </div>
        </div>
      </section>
      {serviceId !== "Lead_Generation" &&  serviceId !=="Tech_Support" && serviceId != "Customer_Acquisition_Retention"  && serviceId != "Loyalty_Management"  && (
        <section className="section-logo-cloud section-logo-cloud-5 position-relative">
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
      )}
      {serviceId ==="Customer_Acquisition_Retention"  && (
        <section className="section-feature-13 border-bottom border-top bg-1 section-padding "   style={{backgroundImage: `url(/assets/imgs/WinAxis/hp1-price-bg-3.jpg)`, backgroundRepeat: "no-repeat",
      backgroundSize: "cover",
      }}>
        <div className="text-center container" >
            
            <h4 className="">
            
Generate More Business with Customer Acquisition and Retention Services
            
            </h4>
           <p>We offer an in-house team of experts who work on the latest technology & work on specialized tools & infrastructure to ensure optimum customer satisfaction. When you outsource Customer Acquisition & Retention Services to us you will have the best results for your business. We have a clear idea of how exclusive sales & customer acquisition outsourcing service is, this makes us the right candidates to handle your businesses’ acquisition & retention task, & how a conversation can turn the tables.</p>
           <p>Hence, our team which boasts of higher conversion rates with smooth conversation ensures meaningful personal interaction with customers. We access to the latest technology with digitally advanced tools & interactive CRM systems which help increase the efficiency of customer acquisition & retention outsourcing services.</p>
           {/* <div className="container mt-8">
                <div className="d-flex">
                    <div className="zoom-img rounded-3 me-2">
                        <img src="/assets/imgs/features-13/img-1.png" alt="winaxis" />
                    </div>
                    <div className="zoom-img rounded-3 ms-2">
                        <img src="/assets/imgs/features-13/img-2.png" alt="winaxis" />
                    </div>
                </div>
            </div>*/}
        </div>
        
    </section>
      )
        
      }
{serviceId !=="Tech_Support"  && serviceId != "Customer_Acquisition_Retention"  &&  serviceId != "Loyalty_Management"  && (
 <section>
 <div className="container-fluid position-relative bg-primary-light section-padding">
   <div className="container">
     <div className="flex row  gap-6">
       <div className="  mb-lg-0 mb-8 position-relative z-1">
         <img
           src="/assets/imgs/features-2/icon-1.svg"
           alt="winaxis"
           className="hover-up"
         />
         <h5 className="text-white mt-3 mb-4 fw-medium hover-up">
           {service?.TitleData?.tagline}
         </h5>
         <ul className="list-unstyled phase-items">
           <li>
             {service?.TitleData?.services?.map((tag, index) => (
               <Link
                 href="#"
                 className="phase-item d-flex align-items-center mb-3"
                 key={index}
               >
                 <svg
                   xmlns="http://www.w3.org/2000/svg"
                   width={23}
                   height={24}
                   viewBox="0 0 23 24"
                   fill="none"
                 >
                   <path
                     d="M22.5 12C22.5 12.96 21.3206 13.7512 21.0844 14.6362C20.8406 15.5512 21.4575 16.8263 20.9944 17.6269C20.5238 18.4406 19.1081 18.5381 18.4481 19.1981C17.7881 19.8581 17.6906 21.2738 16.8769 21.7444C16.0763 22.2075 14.8012 21.5906 13.8862 21.8344C13.0012 22.0706 12.21 23.25 11.25 23.25C10.29 23.25 9.49875 22.0706 8.61375 21.8344C7.69875 21.5906 6.42375 22.2075 5.62313 21.7444C4.80938 21.2738 4.71187 19.8581 4.05188 19.1981C3.39188 18.5381 1.97625 18.4406 1.50563 17.6269C1.0425 16.8263 1.65938 15.5512 1.41563 14.6362C1.17938 13.7512 0 12.96 0 12C0 11.04 1.17938 10.2487 1.41563 9.36375C1.65938 8.44875 1.0425 7.17375 1.50563 6.37313C1.97625 5.55938 3.39188 5.46187 4.05188 4.80188C4.71187 4.14188 4.80938 2.72625 5.62313 2.25563C6.42375 1.7925 7.69875 2.40938 8.61375 2.16563C9.49875 1.92938 10.29 0.75 11.25 0.75C12.21 0.75 13.0012 1.92938 13.8862 2.16563C14.8012 2.40938 16.0763 1.7925 16.8769 2.25563C17.6906 2.72625 17.7881 4.14188 18.4481 4.80188C19.1081 5.46187 20.5238 5.55938 20.9944 6.37313C21.4575 7.17375 20.8406 8.44875 21.0844 9.36375C21.3206 10.2487 22.5 11.04 22.5 12Z"
                     fill="white"
                   />
                   <path
                     d="M14.5013 8.64754L10.2188 12.93L7.99875 10.7119C7.51688 10.23 6.735 10.23 6.25313 10.7119C5.77125 11.1938 5.77125 11.9757 6.25313 12.4575L9.36751 15.5719C9.83626 16.0407 10.5975 16.0407 11.0663 15.5719L16.245 10.3932C16.7269 9.91129 16.7269 9.12941 16.245 8.64754C15.7631 8.16566 14.9831 8.16566 14.5013 8.64754Z"
                     fill="#A38CFF"
                   />
                 </svg>
                 <p className="text-white mb-0 ms-3">{tag}</p>
               </Link>
             ))}
           </li>
         </ul>
       </div>
     </div>
   </div>
 </div>
</section>
)}
     
      <section className="section-team-1 position-relative fix section-padding">
        <div className="container position-relative z-2">
          <div className="text-center">
            <div
              className="d-flex align-items-center justify-content-center bg-primary-soft border border-2 border-white d-inline-flex rounded-pill px-4 py-2"
              data-aos="zoom-in"
              data-aos-delay={100}
            >
              <img src="/assets/imgs/features-1/dots.png" alt="winaxis" />
              <span className="tag-spacing fs-7 fw-bold text-color ms-2 text-uppercase">
                What we offers
              </span>
            </div>
            <h2>{service?.TitleData?.reasonsToChoose?.title}</h2>
          </div>
          <div className="row mt-6 position-relative">
            <div className="col-lg-6 col-md-6">
              <div className="p-2 rounded-4 shadow-1 bg-white position-relative z-1 hover-up mb-4">
                <div className="card-service bg-white p-6 border rounded-4 text-center">
                  <div className="bg-primary-soft icon-flip position-relative icon-shape icon-xxl rounded-3 me-5">
                    <div className="icon">
                      <img
                        src="/assets/imgs/service-2/icon-1.svg"
                        alt="winaxis"
                      />
                    </div>
                  </div>

                  <p className="mb-6">
                    {service?.TitleData?.reasonsToChoose?.cards[0]?.text}
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-md-6">
              <div className="p-2 rounded-4 shadow-1 bg-white position-relative z-1 hover-up mb-4">
                <div className="card-service bg-white p-6 border rounded-4 text-center">
                  <div className="bg-primary-soft icon-flip position-relative icon-shape icon-xxl rounded-3 me-5">
                    <div className="icon">
                      <img
                        src="/assets/imgs/service-2/icon-2.svg"
                        alt="winaxis"
                      />
                    </div>
                  </div>

                  <p className="mb-6">
                    {service?.TitleData?.reasonsToChoose?.cards[1]?.text}
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-md-6">
              <div className="p-2 rounded-4 shadow-1 bg-white position-relative z-1 hover-up mb-4">
                <div className="card-service bg-white p-6 border rounded-4 text-center">
                  <div className="bg-primary-soft icon-flip position-relative icon-shape icon-xxl rounded-3 me-5">
                    <div className="icon">
                      <img
                        src="/assets/imgs/service-2/icon-3.svg"
                        alt="winaxis"
                      />
                    </div>
                  </div>

                  <p className="mb-6">
                    {service?.TitleData?.reasonsToChoose?.cards[2]?.text}
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-md-6">
              <div className="p-2 rounded-4 shadow-1 bg-white position-relative z-1 hover-up mb-4">
                <div className="card-service bg-white p-6 border rounded-4 text-center">
                  <div className="bg-primary-soft icon-flip position-relative icon-shape icon-xxl rounded-3 me-5">
                    <div className="icon">
                      <img
                        src="/assets/imgs/service-2/icon-4.svg"
                        alt="winaxis"
                      />
                    </div>
                  </div>

                  <p className="mb-6">
                    {service?.TitleData?.reasonsToChoose?.cards[3]?.text}
                  </p>
                </div>
              </div>
            </div>

            <svg
              className="position-absolute top-50 start-50 translate-middle z-0"
              xmlns="http://www.w3.org/2000/svg"
              width={828}
              height={609}
              viewBox="0 0 828 699"
              fill="none"
            >
              <path
                className="fill-primary-soft"
                d="M0 130.481C0 110.236 15.1267 93.1822 35.2276 90.7667L783.228 0.880261C807.04 -1.98124 828 16.611 828 40.5945V533.155C828 552.691 813.888 569.369 794.622 572.603L46.6224 698.173C22.2271 702.269 0 683.462 0 658.725V130.481Z"
                fill="#F5EEFF"
              />
            </svg>
          </div>
          <div className="text-center mt-6 d-flex flex-wrap justify-content-center align-items-center gap-3"></div>
        </div>
        <div className="position-absolute top-0 start-50 translate-middle-x z-0">
          <img src="/assets/imgs/service-2/bg-line.png" alt="winaxis" />
        </div>
        <div className="rotate-center ellipse-rotate-success position-absolute z-1" />
        <div className="rotate-center-rev ellipse-rotate-primary position-absolute z-1" />
      </section>
      <section className="section-contact-3 position-relative section-padding fix">
        <div className="container position-relative z-1">
          <div className="text-center">
            <div
              className="d-flex align-items-center justify-content-center bg-primary-soft border border-2 border-white d-inline-flex rounded-pill px-4 py-2"
              data-aos="zoom-in"
              data-aos-delay={100}
            >
              <img src="/assets/imgs/features-1/dots.png" alt="winaxis" />
              <span className="tag-spacing fs-7 fw-bold text-color ms-2 text-uppercase">
                Get in Tourch
              </span>
            </div>
            <h2 className="ds-3 mt-3 mb-3">Feel free to talk to us</h2>
            <p className="fs-7 aligh-right">
            Queries, Concerns, Doubts? We're here to listen! WINAXIS strives to offer the best possible service to every contact. Our support team makes sure that you get the best advice and guidance regarding whatever queries you have. We help you out from your very primary question to the most complex inquiries. <br />
            Email us with any questions or inquiries. We would be happy to answer your questions and set up a meeting with you.
            </p>
          </div>
          <div className="row mt-8">
            <div className="col-lg-10 mx-lg-auto">
              <div className="row">
                <div className="col-lg-6 ps-lg-0 pb-5 pb-lg-0">
                  <h4>Get in touch</h4>
                  <p>Let’s talk about your project</p>
                  <form action="#">
                    <div className="row mt-5">
                      <div className="col-md-6">
                        <div className="input-group d-flex align-items-center">
                          <div className="icon-input border border-end-0 rounded-2 rounded-end-0 ps-3">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width={24}
                              height={24}
                              viewBox="0 0 24 24"
                              fill="none"
                            >
                              <path
                                className="stroke-dark"
                                d="M12 11.25C13.7949 11.25 15.25 9.79493 15.25 8C15.25 6.20507 13.7949 4.75 12 4.75C10.2051 4.75 8.75 6.20507 8.75 8C8.75 9.79493 10.2051 11.25 12 11.25Z"
                                stroke="black"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                              <path
                                className="stroke-dark"
                                d="M6.84723 19.25H17.1522C18.2941 19.25 19.1737 18.2681 18.6405 17.2584C17.856 15.7731 16.0677 14 11.9997 14C7.93174 14 6.1434 15.7731 5.35897 17.2584C4.8257 18.2681 5.70531 19.25 6.84723 19.25Z"
                                stroke="black"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </div>
                          <input
                            type="text"
                            className="form-control ms-0 border rounded-2 rounded-start-0"
                            name="name"
                            placeholder="Your name *"
                            aria-label="username"
                          />
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="input-group d-flex align-items-center mt-4 mt-md-0">
                          <div className="icon-input border border-end-0 rounded-2 rounded-end-0 ps-3">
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
                                stroke="black"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </div>
                          <input
                            type="text"
                            className="form-control ms-0 border rounded-2 rounded-start-0"
                            name="name"
                            placeholder="info@"
                            aria-label="email"
                          />
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="input-group d-flex align-items-center mt-4">
                          <div className="icon-input border border-end-0 rounded-2 rounded-end-0 ps-3">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width={24}
                              height={24}
                              viewBox="0 0 24 24"
                              fill="none"
                            >
                              <path
                                className="stroke-dark"
                                d="M4.75 7.75C4.75 6.64543 5.64543 5.75 6.75 5.75H17.25C18.3546 5.75 19.25 6.64543 19.25 7.75V16.25C19.25 17.3546 18.3546 18.25 17.25 18.25H6.75C5.64543 18.25 4.75 17.3546 4.75 16.25V7.75Z"
                                stroke="black"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                              <path
                                className="stroke-dark"
                                d="M5.5 6.5L12 12.25L18.5 6.5"
                                stroke="black"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </div>
                          <input
                            type="text"
                            className="form-control ms-0 border rounded-2 rounded-start-0"
                            name="name"
                            placeholder="Phone"
                            aria-label="phone"
                          />
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="input-group d-flex align-items-center mt-4">
                          <div className="icon-input border border-end-0 rounded-2 rounded-end-0 ps-3">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width={24}
                              height={24}
                              viewBox="0 0 24 24"
                              fill="none"
                            >
                              <path
                                className="stroke-dark"
                                d="M6.75 19.25H17.25C18.3546 19.25 19.25 18.3546 19.25 17.25V9.75001L12 4.75L4.75 9.75001V17.25C4.75 18.3546 5.64544 19.25 6.75 19.25Z"
                                stroke="black"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                              <path
                                className="stroke-dark"
                                d="M9.75 15.749C9.75 14.6444 10.6455 13.749 11.75 13.749H12.25C13.3546 13.749 14.25 14.6444 14.25 15.749V19.249H9.75V15.749Z"
                                stroke="black"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </div>
                          <input
                            type="text"
                            className="form-control ms-0 border rounded-2 rounded-start-0"
                            name="name"
                            placeholder="Subject"
                            aria-label="subject"
                          />
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="input-group d-flex mt-4">
                          <div className="icon-input pt-2 ps-3 align-items-start border border-end-0 rounded-1 rounded-end-0">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width={18}
                              height={18}
                              viewBox="0 0 18 18"
                              fill="none"
                            >
                              <path
                                className="stroke-dark"
                                d="M5.5 2.14844H3C1.89543 2.14844 1 3.04387 1 4.14844V14.6484C1 15.753 1.89543 16.6484 3 16.6484H13.5C14.6046 16.6484 15.5 15.753 15.5 14.6484V12.1484"
                                stroke="black"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                              <path
                                className="stroke-dark"
                                d="M17.3285 1.20344L16.4448 0.319749C16.0185 -0.106583 15.3248 -0.106583 14.8984 0.319749L7.82915 7.38907C7.76373 7.45449 7.71914 7.53782 7.70096 7.62854L7.2591 9.83772C7.22839 9.99137 7.27647 10.1502 7.38729 10.261C7.47605 10.3498 7.59561 10.3983 7.71864 10.3983C7.74923 10.3983 7.77997 10.3953 7.81053 10.3892L10.0197 9.94732C10.1104 9.92917 10.1938 9.88455 10.2592 9.81913L17.3285 2.74984C17.3285 2.74984 17.3286 2.74984 17.3286 2.74981C17.7549 2.32351 17.7549 1.6298 17.3285 1.20344ZM9.69678 9.05607L8.31606 9.33225L8.59224 7.95153L14.3461 2.19754L15.4507 3.30214L9.69678 9.05607ZM16.6658 2.0871L16.1135 2.6394L15.0089 1.53479L15.5612 0.982524C15.6221 0.921601 15.7212 0.92157 15.7821 0.982493L16.6658 1.86618C16.7267 1.92707 16.7267 2.0262 16.6658 2.0871Z"
                                fill="black"
                              />
                            </svg>
                          </div>
                          <textarea
                            className="form-control border border-start-0 ms-0 rounded-start-0 rounded-1 pb-10"
                            name="name"
                            placeholder="Describe Your Project in Short"
                            aria-label="With textarea"
                          />
                        </div>
                      </div>
                     
                      <div className="col-12">
                        <button
                          type="submit"
                          className="btn bg-primary text-white hover-up mt-4"
                        >
                          Send Message
                          <svg
                            className="ms-2"
                            xmlns="http://www.w3.org/2000/svg"
                            width={24}
                            height={24}
                            viewBox="0 0 24 24"
                            fill="none"
                          >
                            <path
                              className="stroke-white"
                              d="M21.1059 12.2562H0.5V11.7443H21.1059H22.313L21.4594 10.8907L17.0558 6.48705L17.4177 6.12508L23.2929 12.0002L17.4177 17.8754L17.0558 17.5134L21.4594 13.1098L22.313 12.2562H21.1059Z"
                              fill="black"
                              stroke="white"
                            />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
                <div className="col-lg-6">
                  <div className="ps-lg-6">
                    <h6>Chat with us</h6>
                    <p className="text-500">
                      The support team is always available 24/7
                    </p>
                    <div className="d-flex mb-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={20}
                        height={20}
                        viewBox="0 0 20 20"
                        fill="none"
                      >
                        <g clipPath="url(#clip0_602_10655)">
                          <path
                            d="M15.0051 12.0403L13.9452 10.9803C13.656 10.6912 13.2563 10.5462 12.8494 10.5828C12.4421 10.6194 12.0749 10.833 11.8418 11.1689L11.4726 11.701C10.9704 11.6115 9.99908 11.3584 9.3201 10.6793C8.64084 10 8.38771 9.02824 8.29842 8.52687L8.8306 8.15761C9.16654 7.92449 9.38017 7.55719 9.41662 7.14992C9.45314 6.74265 9.30822 6.34328 9.01912 6.05422L7.9592 4.99429C7.53326 4.5684 6.89127 4.46675 6.36158 4.74121C5.43283 5.22238 4.82275 6.12433 4.64353 7.2809C4.35162 9.16523 5.22275 11.3883 6.91693 13.0825C8.39451 14.56 10.2742 15.4115 11.9808 15.4115C12.231 15.4115 12.4776 15.3932 12.7185 15.3559C13.8751 15.1768 14.777 14.5666 15.2582 13.6379C15.5326 13.1081 15.431 12.4661 15.0051 12.0403ZM14.1797 13.0791C13.7974 13.8172 13.0729 14.0719 12.5326 14.1556C11.0468 14.3857 9.17963 13.6274 7.77576 12.2236C6.37197 10.8198 5.61361 8.95265 5.84377 7.46683C5.92744 6.92644 6.1822 6.20207 6.92025 5.81965C6.94025 5.80933 6.96236 5.80429 6.98478 5.80429C7.02603 5.80429 7.06838 5.82129 7.10025 5.85312L8.16021 6.91308C8.20424 6.95719 8.20986 7.00726 8.20677 7.04152C8.20369 7.07582 8.18931 7.1241 8.13806 7.15965L7.30084 7.74058C7.12576 7.86207 7.02713 8.06652 7.04107 8.27918C7.04634 8.35949 7.18447 10.2614 8.46119 11.5381C9.73791 12.8148 11.6398 12.953 11.7201 12.9582C11.9326 12.9719 12.1372 12.8736 12.2587 12.6984L12.8397 11.8612C12.8752 11.81 12.9235 11.7956 12.9578 11.7925C12.9921 11.7894 13.0421 11.7951 13.0863 11.8391L14.1462 12.899C14.1954 12.9482 14.2092 13.0223 14.1797 13.0791Z"
                            fill="#6B7280"
                          />
                          <path
                            d="M17.0709 2.92906C15.1821 1.0402 12.6708 0 9.99959 0C7.32834 0 4.81709 1.0402 2.92826 2.92902C1.32291 4.53438 0.303771 6.65902 0.0584589 8.9116C-0.173455 11.0411 0.289357 13.2086 1.36311 15.046L0.320998 18.9352C0.264826 19.1447 0.324748 19.3684 0.478225 19.5218C0.631623 19.6752 0.855334 19.7351 1.06479 19.679L4.95393 18.6369C6.48143 19.5296 8.23725 20 10.0096 20C10.369 20 10.7292 19.9807 11.0883 19.9415C13.3409 19.6962 15.4656 18.6771 17.0709 17.0717C18.9598 15.1829 20 12.6716 20 10.0004C20 7.32922 18.9597 4.81789 17.0709 2.92906ZM16.2121 16.2128C13.3085 19.1164 8.84877 19.6323 5.36686 17.4677C5.26967 17.4073 5.15846 17.3761 5.04615 17.3761C4.99358 17.3761 4.94076 17.383 4.88901 17.3968L1.76647 18.2335L2.60319 15.111C2.64662 14.9488 2.62096 14.7758 2.53233 14.6332C0.3676 11.1511 0.883615 6.69141 3.78709 3.78789C7.21272 0.362344 12.7865 0.362344 16.2121 3.78789C19.6376 7.21344 19.6376 12.7873 16.2121 16.2128Z"
                            fill="#6B7280"
                          />
                        </g>
                        <defs>
                          <clipPath>
                            <rect width={20} height={20} fill="white" />
                          </clipPath>
                        </defs>
                      </svg>
                      <Link
                        className="ms-2 text-decoration-underline text-900 fs-7"
                        href="#"
                      >
                        Chat via Whatsapp
                      </Link>
                    </div>
                    <div className="d-flex mb-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={20}
                        height={20}
                        viewBox="0 0 20 20"
                        fill="none"
                      >
                        <g clipPath="url(#clip0_602_10664)">
                          <path
                            d="M13.0462 10.4449C12.692 10.0905 12.2195 9.89537 11.7159 9.89537C11.2122 9.89537 10.7397 10.0906 10.3854 10.445L10.1182 10.7122C10.054 10.7765 9.96759 10.8118 9.87497 10.8118C9.78239 10.8118 9.69607 10.7765 9.63189 10.7123L7.79083 8.87127C7.65903 8.73943 7.65903 8.5167 7.79068 8.38506L8.05833 8.1176C8.79185 7.38396 8.79181 6.19037 8.05829 5.45682L7.52341 4.92205C7.16907 4.56768 6.69657 4.37256 6.19302 4.37256C5.68946 4.37256 5.217 4.56772 4.86294 4.92186L4.78997 4.99475C3.94462 5.84025 3.63767 7.09893 3.92571 8.539C4.1965 9.89299 4.97044 11.2635 6.10497 12.3983C7.53482 13.8279 9.35622 14.6815 10.9772 14.6816H10.9776C11.9999 14.6816 12.8752 14.3468 13.5092 13.7128L13.5813 13.6406C14.3147 12.9071 14.3148 11.7135 13.5812 10.9799L13.0462 10.4449ZM12.7521 12.8123L12.6801 12.8845C12.2711 13.2935 11.6824 13.5097 10.9775 13.5097C10.9775 13.5097 10.9773 13.5097 10.9773 13.5097C9.66017 13.5096 8.14849 12.7843 6.93357 11.5696C5.96083 10.5967 5.30071 9.43877 5.07478 8.30916C4.86607 7.26561 5.05923 6.38279 5.61841 5.82354L5.69138 5.75064C5.82435 5.61764 6.00251 5.54439 6.19302 5.54439C6.38357 5.54439 6.56173 5.61764 6.69478 5.75068L7.22966 6.28545C7.5063 6.56209 7.5063 7.01225 7.22978 7.28885L6.96212 7.55635C6.3713 8.14729 6.3713 9.10889 6.9622 9.6999L8.80325 11.5409C9.08876 11.8265 9.46939 11.9837 9.87505 11.9837C10.2806 11.9837 10.6613 11.8265 10.947 11.5408L11.2142 11.2735C11.3472 11.1405 11.5254 11.0672 11.7159 11.0672C11.9065 11.0672 12.0846 11.1405 12.2176 11.2735L12.7526 11.8085C13.0292 12.0851 13.0292 12.5353 12.7521 12.8123Z"
                            fill="#6B7280"
                          />
                          <path
                            d="M9.77246 8.15234C10.0912 8.15234 10.3505 8.4116 10.3505 8.73027C10.3505 9.05387 10.6128 9.31621 10.9364 9.31621C11.26 9.31621 11.5223 9.05387 11.5223 8.73027C11.5223 7.76543 10.7373 6.98047 9.77246 6.98047C9.44887 6.98047 9.18652 7.24281 9.18652 7.56641C9.18652 7.89 9.44883 8.15234 9.77246 8.15234Z"
                            fill="#6B7280"
                          />
                          <path
                            d="M9.77246 5.82426C10.5486 5.82426 11.2783 6.12652 11.8271 6.67535C12.3759 7.22422 12.6782 7.95395 12.6781 8.73012C12.6781 9.05371 12.9404 9.31605 13.264 9.31605C13.5876 9.31605 13.85 9.05371 13.85 8.73012C13.85 7.64094 13.4259 6.61687 12.6557 5.84672C11.8856 5.07652 10.8616 4.65234 9.77246 4.65234C9.44887 4.65234 9.18652 4.91469 9.18652 5.23828C9.18652 5.56188 9.44883 5.82426 9.77246 5.82426Z"
                            fill="#6B7280"
                          />
                          <path
                            d="M9.77246 2.32471C9.44887 2.32471 9.18652 2.58705 9.18652 2.91064C9.18652 3.23424 9.44887 3.49658 9.77246 3.49658C12.6582 3.49658 15.006 5.84439 15.006 8.73018C15.006 9.05377 15.2684 9.31611 15.592 9.31611C15.9155 9.31611 16.1779 9.05377 16.1779 8.73018C16.1779 5.19818 13.3044 2.32471 9.77246 2.32471Z"
                            fill="#6B7280"
                          />
                          <path
                            d="M17.2174 1.99879C15.9284 0.709844 14.2211 0 12.4099 0H7.58953C5.7784 0 4.07105 0.709844 2.78207 1.99879C1.49305 3.28777 0.783203 4.99504 0.783203 6.80617V10.2C0.783203 11.5888 1.2034 12.9271 1.99836 14.0704C2.6966 15.0744 3.63684 15.865 4.73434 16.375V18.6055C4.73434 19.9328 5.57172 20 5.73957 20C6.10824 20 6.47406 19.7891 6.82688 19.3732L8.83422 17.0062H12.41C14.2212 17.0062 15.9285 16.2963 17.2174 15.0074C18.5064 13.7184 19.2162 12.0112 19.2162 10.2V6.80621C19.2162 4.99504 18.5064 3.28773 17.2174 1.99879ZM18.0443 10.2C18.0443 13.3067 15.5167 15.8343 12.4099 15.8343H8.56281C8.39066 15.8343 8.22727 15.91 8.11594 16.0412L5.93316 18.6152C5.9241 18.6259 5.91523 18.6361 5.90664 18.6458C5.90637 18.6329 5.90621 18.6195 5.90621 18.6055V15.9892C5.90621 15.7487 5.75926 15.5326 5.53555 15.4442C3.39395 14.5982 1.95508 12.4907 1.95508 10.1999V6.80613C1.95508 3.69941 4.48266 1.17188 7.58953 1.17188H12.4099C15.5167 1.17188 18.0443 3.69941 18.0443 6.80617V10.2Z"
                            fill="#6B7280"
                          />
                        </g>
                        <defs>
                          <clipPath>
                            <rect width={20} height={20} fill="white" />
                          </clipPath>
                        </defs>
                      </svg>
                      <Link
                        className="ms-2 text-decoration-underline text-900 fs-7"
                        href="#"
                      >
                        Chat via Viber
                      </Link>
                    </div>
                    <div className="d-flex mb-2 mb-5">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={20}
                        height={20}
                        viewBox="0 0 20 20"
                        fill="none"
                      >
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M10.0003 1.4585C14.962 1.4585 18.9587 5.1185 18.9587 9.5835C18.9587 14.0485 14.962 17.7085 10.0003 17.7085C8.83533 17.7085 7.72199 17.506 6.70199 17.1393L4.02949 18.476C3.82199 18.5793 3.57449 18.5602 3.38533 18.4243C3.19699 18.2893 3.09949 18.0602 3.13116 17.8302L3.50283 15.176C1.97449 13.716 1.04199 11.746 1.04199 9.5835C1.04199 5.1185 5.03866 1.4585 10.0003 1.4585ZM10.0003 2.7085C5.76283 2.7085 2.29199 5.77016 2.29199 9.5835C2.29199 11.4977 3.17199 13.226 4.58033 14.4693C4.73783 14.6077 4.81533 14.816 4.78616 15.0243L4.53366 16.826L6.38783 15.8993C6.54616 15.8202 6.73116 15.8118 6.89616 15.8768C7.84699 16.251 8.89699 16.4585 10.0003 16.4585C14.2378 16.4585 17.7087 13.3968 17.7087 9.5835C17.7087 5.77016 14.2378 2.7085 10.0003 2.7085Z"
                          fill="#6B7280"
                        />
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M6.15499 12.227C6.05915 12.302 5.92249 12.2961 5.83332 12.2145C5.74332 12.132 5.72582 11.997 5.79165 11.8945C6.54999 10.7136 7.66999 8.97195 8.29165 8.00445C8.41249 7.81695 8.60415 7.68529 8.82249 7.63945C9.04165 7.59362 9.26915 7.63779 9.45499 7.76195C9.89749 8.05695 10.4525 8.42695 10.8275 8.67695C11.0867 8.84945 11.4217 8.86362 11.6942 8.71195C12.2842 8.38445 13.3392 7.79779 14.0983 7.37612C14.1992 7.32029 14.3258 7.34029 14.4042 7.42529C14.4817 7.51029 14.4917 7.63695 14.4283 7.73362C13.7667 8.72529 12.6933 10.3353 12.0983 11.2278C11.855 11.5928 11.3717 11.707 10.9917 11.4895C10.4542 11.182 9.71415 10.7595 9.23415 10.4853C8.94165 10.3178 8.57582 10.3436 8.30915 10.5511C7.78332 10.9603 6.88415 11.6603 6.15499 12.227Z"
                          fill="#6B7280"
                        />
                      </svg>
                      <Link
                        className="ms-2 text-decoration-underline text-900 fs-7"
                        href="#"
                      >
                        Chat via Messager
                      </Link>
                    </div>
                    <h6>Send us an email</h6>
                    <p className="text-500">
                      Our team will respond promptly to your inquiries
                    </p>
                    <div className="d-flex mb-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={20}
                        height={20}
                        viewBox="0 0 20 20"
                        fill="none"
                      >
                        <path
                          d="M18.2422 2.96875H1.75781C0.786602 2.96875 0 3.76023 0 4.72656V15.2734C0 16.2455 0.792383 17.0312 1.75781 17.0312H18.2422C19.2053 17.0312 20 16.2488 20 15.2734V4.72656C20 3.76195 19.2165 2.96875 18.2422 2.96875ZM17.996 4.14062C17.6369 4.49785 11.4564 10.6458 11.243 10.8581C10.9109 11.1901 10.4695 11.3729 10 11.3729C9.53047 11.3729 9.08906 11.1901 8.75594 10.857C8.61242 10.7142 2.50012 4.63414 2.00398 4.14062H17.996ZM1.17188 15.0349V4.96582L6.23586 10.0031L1.17188 15.0349ZM2.00473 15.8594L7.06672 10.8296L7.9284 11.6867C8.48176 12.2401 9.21746 12.5448 10 12.5448C10.7825 12.5448 11.5182 12.2401 12.0705 11.6878L12.9333 10.8296L17.9953 15.8594H2.00473ZM18.8281 15.0349L13.7641 10.0031L18.8281 4.96582V15.0349Z"
                          fill="#6B7280"
                        />
                      </svg>
                      <Link
                        className="ms-2 text-decoration-underline text-900 fs-7"
                        href="#"
                      >
                        info@winaxis.com
                      </Link>
                    </div>
                    
                    <h6>For more inquiry</h6>
                    <p className="text-500">
                      Reach out for immediate assistance
                    </p>
                    <div className="d-flex mb-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={20}
                        height={20}
                        viewBox="0 0 20 20"
                        fill="none"
                      >
                        <g clipPath="url(#clip0_602_10701)">
                          <path
                            d="M15.8064 12.3892C15.397 11.9628 14.9031 11.7349 14.3797 11.7349C13.8605 11.7349 13.3624 11.9586 12.936 12.385L11.6022 13.7146C11.4924 13.6555 11.3827 13.6006 11.2771 13.5458C11.1252 13.4698 10.9816 13.398 10.8592 13.3221C9.60978 12.5285 8.47429 11.4943 7.38524 10.1562C6.8576 9.48926 6.50302 8.92785 6.24553 8.358C6.59166 8.04141 6.91247 7.71216 7.22484 7.39558C7.34303 7.27739 7.46122 7.15497 7.57941 7.03678C8.46585 6.15034 8.46585 5.00219 7.57941 4.11576L6.42704 2.96338C6.29619 2.83253 6.16111 2.69745 6.03447 2.56238C5.78121 2.30067 5.51527 2.03051 5.2409 1.77725C4.83145 1.37202 4.3418 1.15674 3.82682 1.15674C3.31184 1.15674 2.81375 1.37202 2.39163 1.77725C2.38741 1.78147 2.38741 1.78147 2.38319 1.78569L0.948004 3.23354C0.407699 3.77384 0.099556 4.43234 0.0320178 5.19637C-0.0692895 6.42894 0.293728 7.57709 0.572323 8.32845C1.25615 10.1731 2.27766 11.8826 3.80149 13.7146C5.65035 15.9223 7.87489 17.6656 10.416 18.894C11.3869 19.3541 12.6828 19.8986 14.1306 19.9914C14.2193 19.9957 14.3121 19.9999 14.3965 19.9999C15.3716 19.9999 16.1905 19.6495 16.8321 18.9531C16.8364 18.9446 16.8448 18.9404 16.849 18.9319C17.0685 18.666 17.3218 18.4254 17.5877 18.1679C17.7692 17.9949 17.955 17.8133 18.1365 17.6234C18.5544 17.1886 18.7739 16.6821 18.7739 16.1629C18.7739 15.6395 18.5501 15.1371 18.1238 14.715L15.8064 12.3892ZM17.3176 16.834C17.3134 16.834 17.3134 16.8383 17.3176 16.834C17.153 17.0113 16.9841 17.1717 16.8026 17.349C16.5282 17.6107 16.2496 17.8851 15.9879 18.1932C15.5616 18.6491 15.0593 18.8644 14.4008 18.8644C14.3375 18.8644 14.2699 18.8644 14.2066 18.8602C12.9529 18.78 11.7879 18.2903 10.9141 17.8724C8.52495 16.7158 6.42704 15.0738 4.68371 12.9928C3.2443 11.2579 2.28188 9.65389 1.64449 7.93166C1.25193 6.8806 1.10841 6.0617 1.17172 5.28923C1.21394 4.79536 1.40389 4.38591 1.75424 4.03555L3.19365 2.59615C3.40049 2.40197 3.61998 2.29645 3.83526 2.29645C4.10119 2.29645 4.31647 2.45685 4.45155 2.59192C4.45577 2.59615 4.45999 2.60037 4.46421 2.60459C4.7217 2.84519 4.96653 3.09424 5.22402 3.36017C5.35487 3.49525 5.48995 3.63032 5.62502 3.76962L6.77739 4.92199C7.22483 5.36943 7.22483 5.7831 6.77739 6.23055C6.65498 6.35296 6.53679 6.47537 6.41438 6.59356C6.0598 6.95658 5.72211 7.29427 5.35487 7.62352C5.34643 7.63196 5.33799 7.63618 5.33377 7.64463C4.97075 8.00764 5.03829 8.36222 5.11427 8.60282C5.11849 8.61549 5.12271 8.62815 5.12693 8.64081C5.42663 9.36685 5.84874 10.0507 6.49036 10.8654L6.49458 10.8696C7.65961 12.3048 8.88796 13.4234 10.2429 14.2803C10.416 14.39 10.5933 14.4786 10.7621 14.5631C10.9141 14.639 11.0576 14.7108 11.18 14.7868C11.1969 14.7952 11.2138 14.8079 11.2307 14.8163C11.3742 14.8881 11.5093 14.9219 11.6486 14.9219C11.9989 14.9219 12.2184 14.7024 12.2902 14.6306L13.7338 13.187C13.8773 13.0435 14.1053 12.8704 14.3712 12.8704C14.6329 12.8704 14.8482 13.035 14.9791 13.1785C14.9833 13.1828 14.9833 13.1828 14.9875 13.187L17.3134 15.5128C17.7481 15.9434 17.7481 16.3866 17.3176 16.834Z"
                            fill="#6B7280"
                          />
                          <path
                            d="M10.8089 4.7574C11.9148 4.94313 12.9195 5.46656 13.7215 6.26857C14.5235 7.07059 15.0427 8.07522 15.2327 9.18116C15.2791 9.45975 15.5197 9.65392 15.7941 9.65392C15.8278 9.65392 15.8574 9.6497 15.8912 9.64548C16.2035 9.59483 16.4104 9.29935 16.3597 8.98698C16.1318 7.64888 15.4986 6.42898 14.5319 5.46233C13.5653 4.49569 12.3454 3.86252 11.0073 3.63458C10.6949 3.58393 10.4037 3.79076 10.3488 4.09891C10.2939 4.40705 10.4965 4.70675 10.8089 4.7574Z"
                            fill="#6B7280"
                          />
                          <path
                            d="M19.9766 8.82242C19.6009 6.61899 18.5625 4.61395 16.9669 3.01836C15.3714 1.42277 13.3663 0.384369 11.1629 0.00868772C10.8547 -0.0461871 10.5635 0.16487 10.5086 0.473013C10.4579 0.785377 10.6648 1.07664 10.9771 1.13151C12.9442 1.46498 14.7382 2.39785 16.1649 3.82037C17.5917 5.24712 18.5203 7.0411 18.8538 9.00815C18.9002 9.28675 19.1408 9.48092 19.4152 9.48092C19.449 9.48092 19.4785 9.4767 19.5123 9.47248C19.8204 9.42604 20.0315 9.13056 19.9766 8.82242Z"
                            fill="#6B7280"
                          />
                        </g>
                        <defs>
                          <clipPath>
                            <rect width={20} height={20} fill="white" />
                          </clipPath>
                        </defs>
                      </svg>
                      <Link
                        className="ms-2 text-decoration-underline text-900 fs-7"
                        href="#"
                      >
                        +91 22-35955831
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="rotate-center ellipse-rotate-success position-absolute z-0" />
        <div className="rotate-center-rev ellipse-rotate-primary position-absolute z-0" />
        <div className="rotate-center-rev ellipse-rotate-info position-absolute z-0" />
      </section>
    </Layout>
  );
};

export default CallCenterServices;
