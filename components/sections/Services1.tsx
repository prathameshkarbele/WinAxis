import Link from "next/link"
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Keyboard, Navigation, Pagination } from 'swiper/modules'

// Define the interface for ServiceCard props
interface ServiceCardProps {
	title: string;
	points: string[];
	icon: string;
	delay: number;
}
const swiperOptions = {
	slidesPerView: 4,
	spaceBetween: 30,
	slidesPerGroup: 1,
	centeredSlides: false,
	loop: true,
	autoplay: {
		delay: 4000,
	},
	breakpoints: {
		1200: {
			slidesPerView: 4,
		},
		992: {
			slidesPerView: 3,
		},
		768: {
			slidesPerView: 2,
		},
		576: {
			slidesPerView: 1,
		},
		0: {
			slidesPerView: 1,
		},
	},
	navigation: {
		nextEl: '.swiper-button-next',
		prevEl: '.swiper-button-prev',
	},
}

export default function Services1() {
	return (
		<>
			<section className="section-padding">
  <div className="container">
    {/* header */}
    <div className="text-center">
      <div
        className="d-flex align-items-center justify-content-center bg-primary-soft border border-2 border-white d-inline-flex rounded-pill px-4 py-2"
        data-aos="zoom-in"
        data-aos-delay={100}
      >
        <img src="/assets/imgs/features-1/dots.png" alt="winaxis" />
        <span className="tag-spacing fs-7 fw-bold text-color ms-2 text-uppercase">
          What we offer
        </span>
      </div>
      <h3
        className="orange-1 ds-3 my-3"
        data-aos="fade-zoom-in"
        data-aos-delay={300}
      >
        Our Cybersecurity <span>Services</span>
      </h3>
    </div>

    {/* cards */}
    <div className="row g-4 mt-6">
      <div className="col-lg-4" data-aos="fade-up" data-aos-delay={100}>
        <ServiceCard
          title="1. AI-Driven Threat Detection & Response"
          points={[
            "Real-time threat monitoring using AI & ML",
            "Behavioral analytics to detect anomalies",
            "Automated incident response systems (SOAR)",
            "Threat hunting & cyber forensics",
          ]}
          icon="/assets/imgs/service-1/icon-1.svg"
          delay={100}
        />
      </div>

      <div className="col-lg-4" data-aos="fade-up" data-aos-delay={200}>
        <ServiceCard
          title="2. Network Security & Zero-Trust Architecture"
          points={[
            "Next-gen firewall implementation",
            "Intrusion detection & prevention systems (IDS/IPS)",
            "Zero-trust frameworks to secure access at every layer",
            "VPN, secure tunneling, and encryption services",
          ]}
          icon="/assets/imgs/service-1/icon-4.svg"
          delay={200}
        />
      </div>

      <div className="col-lg-4" data-aos="fade-up" data-aos-delay={300}>
        <ServiceCard
          title="3. Cloud Security"
          points={[
            "Secure configuration for AWS, Azure, GCP",
            "Cloud access security broker (CASB) integration",
            "API security, cloud workload protection",
            "Computer Vision & Image Processing",
          ]}
          icon="/assets/imgs/service-1/icon-2.svg"
          delay={300}
        />
      </div>

      <div className="col-lg-4" data-aos="fade-up" data-aos-delay={100}>
        <ServiceCard
          title="4. Data Privacy & Protection"
          points={[
            "Data encryption (at rest & in transit)",
            "Identity & access management (IAM)",
            "Data Loss Prevention (DLP) solutions",
            "GDPR, HIPAA, and SOC2 compliance strategies",
          ]}
          icon="/assets/imgs/service-1/icon-5.svg"
          delay={100}
        />
      </div>

      <div className="col-lg-4" data-aos="fade-up" data-aos-delay={200}>
        <ServiceCard
          title="5. Penetration Testing & Vulnerability Assessments"
          points={[
            "Black-box, white-box, and gray-box testing",
            "Business Intelligence Dashboards",
            "Web, mobile, and API security assessments",
            "Social engineering simulations",
            "Red Team vs. Blue Team exercises",
          ]}
          icon="/assets/imgs/service-1/icon-3.svg"
          delay={200}
        />
      </div>

      <div className="col-lg-4" data-aos="fade-up" data-aos-delay={300}>
        <ServiceCard
          title="6. Endpoint Security & Mobile Device Management (MDM)"
          points={[
            "AI-powered antivirus & anti-malware",
            "Secure BYOD & mobile device governance",
            "Endpoint detection & response (EDR)",
          ]}
          icon="/assets/imgs/service-1/icon-6.svg"
          delay={300}
        />
      </div>

      <div className="col-lg-4" data-aos="fade-up" data-aos-delay={100}>
        <ServiceCard
          title="7. Ransomware Protection & Backup Recovery"
          points={[
            "Proactive ransomware detection",
            "Immutable backups & fast disaster recovery",
            "Business continuity planning",
          ]}
          icon="/assets/imgs/service-1/icon-6.svg"
          delay={100}
        />
      </div>
    </div>
  </div>
</section>

				<section className="section-services-3  section-padding">
					<div className="container position-relative z-2">
						<div className="text-center">
							<div className="d-flex align-items-center justify-content-center bg-primary-soft border border-2 border-white d-inline-flex rounded-pill px-4 py-2" data-aos="zoom-in" data-aos-delay={100}>
								<img src="/assets/imgs/features-1/dots.png" alt="winaxis" />
								<span className="tag-spacing fs-7 fw-bold text-color ms-2 text-uppercase">What we offers</span>
							</div>
							<h3 className="orange-1 ds-3 my-3 fw-Bold">Industries <span> We Secure</span></h3>
						</div>
						<div className="row mt-6 position-relative">
							<Swiper {...swiperOptions}
								className="swiper slider-2 px-1"
								modules={[Keyboard, Autoplay, Pagination, Navigation]}
							>
								<div className="swiper-wrapper">
									<SwiperSlide className="swiper-slide">
										<div className="h1 card-service-4 position-relative bg-white p-6 border rounded-3 text-center shadow-1 hover-up mt-2">
											<div className="bg-primary-soft icon-flip position-relative icon-shape icon-xxl rounded-3 me-5">
												<div className="icon">
													<img src="/assets/imgs/service-3/icon-1.svg" alt="winaxis" />
												</div>
											</div>
											<h5 className="my-3">BFSI (Banking, Financial Services & Insurance)
											</h5>
											<p className="mb-6">Securing sensitive financial data and transactions is non-negotiable for trust and compliance. We protect against sophisticated fraud, data breaches, and ransomware, ensuring regulatory adherence and unwavering customer confidence.</p>
											<Link href="#" className="text-primary fs-7 fw-bold">
												Learm More
												<svg className=" ms-2 " xmlns="http://www.w3.org/2000/svg" width={19} height={18} viewBox="0 0 19 18" fill="none">
													<g clipPath="url(#clip0_399_9647)">
														<path d="M13.5633 4.06348L12.7615 4.86529L16.3294 8.43321H0.5V9.56716H16.3294L12.7615 13.135L13.5633 13.9369L18.5 9.00015L13.5633 4.06348Z" fill="#111827" />
													</g>
													<defs>
														<clipPath>
															<rect width={18} height={18} fill="white" transform="translate(0.5)" />
														</clipPath>
													</defs>
												</svg>
											</Link>
											<div className="rectangle position-absolute bottom-0 start-50 translate-middle-x" />
										</div>
									</SwiperSlide>
									<SwiperSlide className="swiper-slide">
										<div className="h1 card-service-4 position-relative bg-white p-6 border rounded-3 text-center shadow-1 hover-up mt-2">
											<div className="bg-primary-soft icon-flip position-relative icon-shape icon-xxl rounded-3 me-5">
												<div className="icon">
													<img src="/assets/imgs/service-3/icon-2.svg" alt="winaxis" />
												</div>
											</div>
											<h5 className="my-3">Healthcare & Pharma
											</h5>
											<p className="mb-6">Safeguarding patient data and critical medical research is paramount for both compliance and trust. We secure sensitive health information (PHI) and medical infrastructure against cyber threats, ensuring privacy and continuous care delivery.</p>
											<Link href="#" className="text-primary fs-7 fw-bold">
												Learm More
												<svg className=" ms-2 " xmlns="http://www.w3.org/2000/svg" width={19} height={18} viewBox="0 0 19 18" fill="none">
													<g clipPath="url(#clip0_399_9647)">
														<path d="M13.5633 4.06348L12.7615 4.86529L16.3294 8.43321H0.5V9.56716H16.3294L12.7615 13.135L13.5633 13.9369L18.5 9.00015L13.5633 4.06348Z" fill="#111827" />
													</g>
													<defs>
														<clipPath>
															<rect width={18} height={18} fill="white" transform="translate(0.5)" />
														</clipPath>
													</defs>
												</svg>
											</Link>
											<div className="rectangle position-absolute bottom-0 start-50 translate-middle-x" />
										</div>
									</SwiperSlide>
									<SwiperSlide className="swiper-slide">
										<div className="h1 card-service-4 position-relative bg-white p-6 border rounded-3 text-center shadow-1 hover-up mt-2">
											<div className="bg-primary-soft icon-flip position-relative icon-shape icon-xxl rounded-3 me-5">
												<div className="icon">
													<img src="/assets/imgs/service-3/icon-3.svg" alt="winaxis" />
												</div>
											</div>
											<h5 className="my-3">Government & Defense
											</h5>
											<p className="mb-6">Protecting national security and critical infrastructure requires impenetrable defenses. We safeguard classified information, secure vital systems, and ensure operational resilience against sophisticated state-sponsored threats.</p>
											<Link href="#" className="text-primary fs-7 fw-bold">
												Learm More
												<svg className=" ms-2 " xmlns="http://www.w3.org/2000/svg" width={19} height={18} viewBox="0 0 19 18" fill="none">
													<g clipPath="url(#clip0_399_9647)">
														<path d="M13.5633 4.06348L12.7615 4.86529L16.3294 8.43321H0.5V9.56716H16.3294L12.7615 13.135L13.5633 13.9369L18.5 9.00015L13.5633 4.06348Z" fill="#111827" />
													</g>
													<defs>
														<clipPath>
															<rect width={18} height={18} fill="white" transform="translate(0.5)" />
														</clipPath>
													</defs>
												</svg>
											</Link>
											<div className="rectangle position-absolute bottom-0 start-50 translate-middle-x" />
										</div>
									</SwiperSlide>
									<SwiperSlide className="swiper-slide">
										<div className="h1 card-service-4 position-relative bg-white p-6 border rounded-3 text-center shadow-1 hover-up mt-2">
											<div className="bg-primary-soft icon-flip position-relative icon-shape icon-xxl rounded-3 me-5">
												<div className="icon">
													<img src="/assets/imgs/service-3/icon-1.svg" alt="winaxis" />
												</div>
											</div>
											<h5 className="my-3">Retail & eCommerce
											</h5>
											<p className="mb-6">Protecting customer data and ensuring secure transactions are vital for brand reputation and loyalty. We defend against payment fraud, data breaches, and service disruptions, securing the entire digital shopping experience.</p>
											<Link href="#" className="text-primary fs-7 fw-bold">
												Learm More
												<svg className=" ms-2 " xmlns="http://www.w3.org/2000/svg" width={19} height={18} viewBox="0 0 19 18" fill="none">
													<g clipPath="url(#clip0_399_9647)">
														<path d="M13.5633 4.06348L12.7615 4.86529L16.3294 8.43321H0.5V9.56716H16.3294L12.7615 13.135L13.5633 13.9369L18.5 9.00015L13.5633 4.06348Z" fill="#111827" />
													</g>
													<defs>
														<clipPath>
															<rect width={18} height={18} fill="white" transform="translate(0.5)" />
														</clipPath>
													</defs>
												</svg>
											</Link>
											<div className="rectangle position-absolute bottom-0 start-50 translate-middle-x" />
										</div>
									</SwiperSlide>
									<SwiperSlide className="swiper-slide">
										<div className="h1 card-service-4 position-relative bg-white p-6 border rounded-3 text-center shadow-1 hover-up mt-2">
											<div className="bg-primary-soft icon-flip position-relative icon-shape icon-xxl rounded-3 me-5">
												<div className="icon">
													<img src="/assets/imgs/service-3/icon-1.svg" alt="winaxis" />
												</div>
											</div>
											<h5 className="my-3">EdTech & Online Learning
											</h5>
											<p className="mb-6">Ensuring a safe and private learning environment is essential for students, educators, and data integrity. We secure online platforms, protect student information, and maintain learning continuity against cyber disruptions.</p>
											<Link href="#" className="text-primary fs-7 fw-bold">
												Learm More
												<svg className=" ms-2 " xmlns="http://www.w3.org/2000/svg" width={19} height={18} viewBox="0 0 19 18" fill="none">
													<g clipPath="url(#clip0_399_9647)">
														<path d="M13.5633 4.06348L12.7615 4.86529L16.3294 8.43321H0.5V9.56716H16.3294L12.7615 13.135L13.5633 13.9369L18.5 9.00015L13.5633 4.06348Z" fill="#111827" />
													</g>
													<defs>
														<clipPath>
															<rect width={18} height={18} fill="white" transform="translate(0.5)" />
														</clipPath>
													</defs>
												</svg>
											</Link>
											<div className="rectangle position-absolute bottom-0 start-50 translate-middle-x" />
										</div>
									</SwiperSlide>
									<SwiperSlide className="swiper-slide">
										<div className="h1 card-service-4 position-relative bg-white p-6 border rounded-3 text-center shadow-1 hover-up mt-2">
											<div className="bg-primary-soft icon-flip position-relative icon-shape icon-xxl rounded-3 me-5">
												<div className="icon">
													<img src="/assets/imgs/service-3/icon-2.svg" alt="winaxis" />
												</div>
											</div>
											<h5 className="my-3">Manufacturing & Supply Chain
											</h5>
											<p className="mb-6">Securing operational technology and interconnected supply chains is vital for uninterrupted production and intellectual property protection. We defend against ransomware, data manipulation, and disruptions, ensuring resilience from factory floor to global distribution.</p>
											<Link href="#" className="text-primary fs-7 fw-bold">
												Learm More
												<svg className=" ms-2 " xmlns="http://www.w3.org/2000/svg" width={19} height={18} viewBox="0 0 19 18" fill="none">
													<g clipPath="url(#clip0_399_9647)">
														<path d="M13.5633 4.06348L12.7615 4.86529L16.3294 8.43321H0.5V9.56716H16.3294L12.7615 13.135L13.5633 13.9369L18.5 9.00015L13.5633 4.06348Z" fill="#111827" />
													</g>
													<defs>
														<clipPath>
															<rect width={18} height={18} fill="white" transform="translate(0.5)" />
														</clipPath>
													</defs>
												</svg>
											</Link>
											<div className="rectangle position-absolute bottom-0 start-50 translate-middle-x" />
										</div>
									</SwiperSlide>
									<SwiperSlide className="swiper-slide">
										<div className="h1 card-service-4 position-relative bg-white p-6 border rounded-3 text-center shadow-1 hover-up mt-2">
											<div className="bg-primary-soft icon-flip position-relative icon-shape icon-xxl rounded-3 me-5">
												<div className="icon">
													<img src="/assets/imgs/service-3/icon-3.svg" alt="winaxis" />
												</div>
											</div>
											<h5 className="my-3">Software Dev</h5>
											<p className="mb-6">Protecting source code and intellectual property throughout the development lifecycle is crucial for innovation and security. We secure CI/CD pipelines, prevent vulnerabilities, and safeguard proprietary assets from internal and external threats.</p>
											<Link href="#" className="text-primary fs-7 fw-bold">
												Learm More
												<svg className=" ms-2 " xmlns="http://www.w3.org/2000/svg" width={19} height={18} viewBox="0 0 19 18" fill="none">
													<g clipPath="url(#clip0_399_9647)">
														<path d="M13.5633 4.06348L12.7615 4.86529L16.3294 8.43321H0.5V9.56716H16.3294L12.7615 13.135L13.5633 13.9369L18.5 9.00015L13.5633 4.06348Z" fill="#111827" />
													</g>
													<defs>
														<clipPath>
															<rect width={18} height={18} fill="white" transform="translate(0.5)" />
														</clipPath>
													</defs>
												</svg>
											</Link>
											<div className="rectangle position-absolute bottom-0 start-50 translate-middle-x" />
										</div>
									</SwiperSlide>
									<SwiperSlide className="swiper-slide">
										<div className="h1 card-service-4 position-relative bg-white p-6 border rounded-3 text-center shadow-1 hover-up mt-2">
											<div className="bg-primary-soft icon-flip position-relative icon-shape icon-xxl rounded-3 me-5">
												<div className="icon">
													<img src="/assets/imgs/service-3/icon-2.svg" alt="winaxis" />
												</div>
											</div>
											<h5 className="my-3">IT Training</h5>
											<p className="mb-6">Securing learning platforms and sensitive student data is crucial for maintaining trust and educational integrity. We protect against unauthorized access and data breaches, ensuring a secure environment for skill development and knowledge transfer.</p>
											<Link href="#" className="text-primary fs-7 fw-bold">
												Learm More
												<svg className=" ms-2 " xmlns="http://www.w3.org/2000/svg" width={19} height={18} viewBox="0 0 19 18" fill="none">
													<g clipPath="url(#clip0_399_9647)">
														<path d="M13.5633 4.06348L12.7615 4.86529L16.3294 8.43321H0.5V9.56716H16.3294L12.7615 13.135L13.5633 13.9369L18.5 9.00015L13.5633 4.06348Z" fill="#111827" />
													</g>
													<defs>
														<clipPath>
															<rect width={18} height={18} fill="white" transform="translate(0.5)" />
														</clipPath>
													</defs>
												</svg>
											</Link>
											<div className="rectangle position-absolute bottom-0 start-50 translate-middle-x" />
										</div>
									</SwiperSlide>
								</div>
							</Swiper>
							<div className="swiper-button-prev d-none d-lg-flex shadow-2 position-absolute top-50 translate-middle-y bg-white ms-lg-7">
								<i className="bi bi-arrow-left" />
							</div>
							<div className="swiper-button-next d-none d-lg-flex shadow-2 position-absolute top-50 translate-middle-y bg-white">
								<i className="bi bi-arrow-right" />
							</div>
						</div>
					</div>
				</section>
				<section>
					<div className="container-fluid position-relative bg-primary-light section-padding mt-5">
						<div className="container">
							<div className="row align-items-center">
								<div className="col-lg-4 col-md-6 mb-lg-0 mb-8 position-relative z-1">
									<img src="/assets/imgs/features-2/icon-1.svg" alt="winaxis" className="hover-up" />
									<h2 className="text-white mt-3 mb-4 fw-regular hover-up" style={{whiteSpace:"wrap"}}>Why Winaxis 
									<span className="fw-bold  " style={{marginLeft:"20px"}} >Cybersecurity?</span></h2>
									<ul className="list-unstyled phase-items">
										<li>
											<Link href="#" className="phase-item d-flex align-items-center mb-3">
												<svg xmlns="http://www.w3.org/2000/svg" width={23} height={24} viewBox="0 0 23 24" fill="none">
													<path d="M22.5 12C22.5 12.96 21.3206 13.7512 21.0844 14.6362C20.8406 15.5512 21.4575 16.8263 20.9944 17.6269C20.5238 18.4406 19.1081 18.5381 18.4481 19.1981C17.7881 19.8581 17.6906 21.2738 16.8769 21.7444C16.0763 22.2075 14.8012 21.5906 13.8862 21.8344C13.0012 22.0706 12.21 23.25 11.25 23.25C10.29 23.25 9.49875 22.0706 8.61375 21.8344C7.69875 21.5906 6.42375 22.2075 5.62313 21.7444C4.80938 21.2738 4.71187 19.8581 4.05188 19.1981C3.39188 18.5381 1.97625 18.4406 1.50563 17.6269C1.0425 16.8263 1.65938 15.5512 1.41563 14.6362C1.17938 13.7512 0 12.96 0 12C0 11.04 1.17938 10.2487 1.41563 9.36375C1.65938 8.44875 1.0425 7.17375 1.50563 6.37313C1.97625 5.55938 3.39188 5.46187 4.05188 4.80188C4.71187 4.14188 4.80938 2.72625 5.62313 2.25563C6.42375 1.7925 7.69875 2.40938 8.61375 2.16563C9.49875 1.92938 10.29 0.75 11.25 0.75C12.21 0.75 13.0012 1.92938 13.8862 2.16563C14.8012 2.40938 16.0763 1.7925 16.8769 2.25563C17.6906 2.72625 17.7881 4.14188 18.4481 4.80188C19.1081 5.46187 20.5238 5.55938 20.9944 6.37313C21.4575 7.17375 20.8406 8.44875 21.0844 9.36375C21.3206 10.2487 22.5 11.04 22.5 12Z" fill="white" />
													<path d="M14.5013 8.64754L10.2188 12.93L7.99875 10.7119C7.51688 10.23 6.735 10.23 6.25313 10.7119C5.77125 11.1938 5.77125 11.9757 6.25313 12.4575L9.36751 15.5719C9.83626 16.0407 10.5975 16.0407 11.0663 15.5719L16.245 10.3932C16.7269 9.91129 16.7269 9.12941 16.245 8.64754C15.7631 8.16566 14.9831 8.16566 14.5013 8.64754Z" fill="#A38CFF" />
												</svg>
												<p className="text-white mb-0 ms-3">AI & ML-Powered Security Intelligence

												</p>
											</Link>
										</li>
										<li>
											<Link href="#" className="phase-item d-flex align-items-center mb-3">
												<svg xmlns="http://www.w3.org/2000/svg" width={23} height={24} viewBox="0 0 23 24" fill="none">
													<path d="M22.5 12C22.5 12.96 21.3206 13.7512 21.0844 14.6362C20.8406 15.5512 21.4575 16.8263 20.9944 17.6269C20.5238 18.4406 19.1081 18.5381 18.4481 19.1981C17.7881 19.8581 17.6906 21.2738 16.8769 21.7444C16.0763 22.2075 14.8012 21.5906 13.8862 21.8344C13.0012 22.0706 12.21 23.25 11.25 23.25C10.29 23.25 9.49875 22.0706 8.61375 21.8344C7.69875 21.5906 6.42375 22.2075 5.62313 21.7444C4.80938 21.2738 4.71187 19.8581 4.05188 19.1981C3.39188 18.5381 1.97625 18.4406 1.50563 17.6269C1.0425 16.8263 1.65938 15.5512 1.41563 14.6362C1.17938 13.7512 0 12.96 0 12C0 11.04 1.17938 10.2487 1.41563 9.36375C1.65938 8.44875 1.0425 7.17375 1.50563 6.37313C1.97625 5.55938 3.39188 5.46187 4.05188 4.80188C4.71187 4.14188 4.80938 2.72625 5.62313 2.25563C6.42375 1.7925 7.69875 2.40938 8.61375 2.16563C9.49875 1.92938 10.29 0.75 11.25 0.75C12.21 0.75 13.0012 1.92938 13.8862 2.16563C14.8012 2.40938 16.0763 1.7925 16.8769 2.25563C17.6906 2.72625 17.7881 4.14188 18.4481 4.80188C19.1081 5.46187 20.5238 5.55938 20.9944 6.37313C21.4575 7.17375 20.8406 8.44875 21.0844 9.36375C21.3206 10.2487 22.5 11.04 22.5 12Z" fill="white" />
													<path d="M14.5013 8.64754L10.2188 12.93L7.99875 10.7119C7.51688 10.23 6.735 10.23 6.25313 10.7119C5.77125 11.1938 5.77125 11.9757 6.25313 12.4575L9.36751 15.5719C9.83626 16.0407 10.5975 16.0407 11.0663 15.5719L16.245 10.3932C16.7269 9.91129 16.7269 9.12941 16.245 8.64754C15.7631 8.16566 14.9831 8.16566 14.5013 8.64754Z" fill="#A38CFF" />
												</svg>
												<p className="text-white mb-0 ms-3"> 24/7 Managed Security Operations Center (SOC)

												</p>
											</Link>
										</li>
										<li>
											<Link href="#" className="phase-item d-flex align-items-center mb-3">
												<svg xmlns="http://www.w3.org/2000/svg" width={23} height={24} viewBox="0 0 23 24" fill="none">
													<path d="M22.5 12C22.5 12.96 21.3206 13.7512 21.0844 14.6362C20.8406 15.5512 21.4575 16.8263 20.9944 17.6269C20.5238 18.4406 19.1081 18.5381 18.4481 19.1981C17.7881 19.8581 17.6906 21.2738 16.8769 21.7444C16.0763 22.2075 14.8012 21.5906 13.8862 21.8344C13.0012 22.0706 12.21 23.25 11.25 23.25C10.29 23.25 9.49875 22.0706 8.61375 21.8344C7.69875 21.5906 6.42375 22.2075 5.62313 21.7444C4.80938 21.2738 4.71187 19.8581 4.05188 19.1981C3.39188 18.5381 1.97625 18.4406 1.50563 17.6269C1.0425 16.8263 1.65938 15.5512 1.41563 14.6362C1.17938 13.7512 0 12.96 0 12C0 11.04 1.17938 10.2487 1.41563 9.36375C1.65938 8.44875 1.0425 7.17375 1.50563 6.37313C1.97625 5.55938 3.39188 5.46187 4.05188 4.80188C4.71187 4.14188 4.80938 2.72625 5.62313 2.25563C6.42375 1.7925 7.69875 2.40938 8.61375 2.16563C9.49875 1.92938 10.29 0.75 11.25 0.75C12.21 0.75 13.0012 1.92938 13.8862 2.16563C14.8012 2.40938 16.0763 1.7925 16.8769 2.25563C17.6906 2.72625 17.7881 4.14188 18.4481 4.80188C19.1081 5.46187 20.5238 5.55938 20.9944 6.37313C21.4575 7.17375 20.8406 8.44875 21.0844 9.36375C21.3206 10.2487 22.5 11.04 22.5 12Z" fill="white" />
													<path d="M14.5013 8.64754L10.2188 12.93L7.99875 10.7119C7.51688 10.23 6.735 10.23 6.25313 10.7119C5.77125 11.1938 5.77125 11.9757 6.25313 12.4575L9.36751 15.5719C9.83626 16.0407 10.5975 16.0407 11.0663 15.5719L16.245 10.3932C16.7269 9.91129 16.7269 9.12941 16.245 8.64754C15.7631 8.16566 14.9831 8.16566 14.5013 8.64754Z" fill="#A38CFF" />
												</svg>
												<p className="text-white mb-0 ms-3">Global Compliance Expertise (GDPR, HIPAA, ISO 27001)

												</p>
											</Link>
										</li>
										<li>
											<Link href="#" className="phase-item d-flex align-items-center mb-3">
												<svg xmlns="http://www.w3.org/2000/svg" width={23} height={24} viewBox="0 0 23 24" fill="none">
													<path d="M22.5 12C22.5 12.96 21.3206 13.7512 21.0844 14.6362C20.8406 15.5512 21.4575 16.8263 20.9944 17.6269C20.5238 18.4406 19.1081 18.5381 18.4481 19.1981C17.7881 19.8581 17.6906 21.2738 16.8769 21.7444C16.0763 22.2075 14.8012 21.5906 13.8862 21.8344C13.0012 22.0706 12.21 23.25 11.25 23.25C10.29 23.25 9.49875 22.0706 8.61375 21.8344C7.69875 21.5906 6.42375 22.2075 5.62313 21.7444C4.80938 21.2738 4.71187 19.8581 4.05188 19.1981C3.39188 18.5381 1.97625 18.4406 1.50563 17.6269C1.0425 16.8263 1.65938 15.5512 1.41563 14.6362C1.17938 13.7512 0 12.96 0 12C0 11.04 1.17938 10.2487 1.41563 9.36375C1.65938 8.44875 1.0425 7.17375 1.50563 6.37313C1.97625 5.55938 3.39188 5.46187 4.05188 4.80188C4.71187 4.14188 4.80938 2.72625 5.62313 2.25563C6.42375 1.7925 7.69875 2.40938 8.61375 2.16563C9.49875 1.92938 10.29 0.75 11.25 0.75C12.21 0.75 13.0012 1.92938 13.8862 2.16563C14.8012 2.40938 16.0763 1.7925 16.8769 2.25563C17.6906 2.72625 17.7881 4.14188 18.4481 4.80188C19.1081 5.46187 20.5238 5.55938 20.9944 6.37313C21.4575 7.17375 20.8406 8.44875 21.0844 9.36375C21.3206 10.2487 22.5 11.04 22.5 12Z" fill="white" />
													<path d="M14.5013 8.64754L10.2188 12.93L7.99875 10.7119C7.51688 10.23 6.735 10.23 6.25313 10.7119C5.77125 11.1938 5.77125 11.9757 6.25313 12.4575L9.36751 15.5719C9.83626 16.0407 10.5975 16.0407 11.0663 15.5719L16.245 10.3932C16.7269 9.91129 16.7269 9.12941 16.245 8.64754C15.7631 8.16566 14.9831 8.16566 14.5013 8.64754Z" fill="#A38CFF" />
												</svg>
												<p className="text-white mb-0 ms-3">  Certified Ethical Hackers (CEH, CISSP, OSCP)



</p>
											</Link>
										</li>
										
									</ul>
								</div>
								<div className="col-lg-8 col-md-6 mb-lg-0 mb-8">
									<div className="position-relative d-inline-block z-2  hover-up" style={{marginLeft:"34%"}}>
										<img className="rounded-3 border border-3 border-white" style={{height:"418px"}} src="/assets/imgs/WinAxis/l21.png" alt="winaxis" />
										
									</div>
								</div>
								{/* <div className="col-lg-4 mb-lg-0 mb-8">
									<div className="px-lg-8">
										<img src="/assets/imgs/features-2/icon-2.svg" alt="winaxis" className="hover-up" />
										<div data-aos="fade-zoom-in" data-aos-delay={100}>
											<h5 className="text-white mt-3 mb-3">Efficiency Experts</h5>
											<p className="text-white border-bottom pb-3">A business consultant provides expert advice and guidance to businesses on various aspects.</p>
										</div>
										<div data-aos="fade-zoom-in" data-aos-delay={4200}>
											<h5 className="text-white mt-8 mb-3">Strategic Solutions</h5>
											<p className="text-white">Discover why hundreds of millions people use winaxis to chat and call every day.</p>
										</div>
									</div>
								</div> */}
							</div>
						</div>
						<div className="position-absolute bg-rotate z-0">
							<img className="rotate-center" src="/assets/imgs/features-2/bg-img-favicon.png" alt="winaxis" />
						</div>
						<div className="position-absolute top-0 end-0 z-1 p-8">
							<div className="bloom" />
						</div>
					</div>
				</section>
				<section className="howitwork-1 section-padding position-relative fix">
					{/* <div className="container position-relative z-1">
						<div className="text-center mb-8">
							<div className="d-flex align-items-center position-relative z-2 justify-content-center bg-primary-soft d-inline-flex rounded-pill border border-2 border-white px-3 py-1" data-aos="zoom-in" data-aos-delay={200}>
								<img src="/assets/imgs/features-1/dots.png" alt="winaxis" />
								<span className="tag-spacing fs-7 fw-bold text-linear-2 ms-2 text-uppercase">What we offers</span>
							</div>
							<h3 className="ds-3 my-3 fw-regular" data-aos="fade-zoom-in" data-aos-delay={100}>We make <span className="fw-bold">things easy <br /> for</span> your business</h3>
							<p className="fs-5 mb-0" data-aos="fade-zoom-in" data-aos-delay={200}>Meet the talented and passionate team members who drive our <br /> company forward every day.</p>
						</div>
					</div>
					<div className="position-absolute top-0 start-50 translate-middle-x z-0">
						<img src="/assets/imgs/howitwork-1/img-bg-line.png" alt="winaxis" />
					</div> */}
					<div className="container position-relative z-1">
						<div className="position-relative">
							<div className="position-lg-absolute top-0 start-0 bottom-0 w-lg-50 d-flex flex-column justify-content-between m-lg-10 pb-lg-0 pb-5 z-1">
								<div className="d-flex feature-item">
									<div className="bg-primary-soft-keep icon-flip position-relative icon-shape icon-xxl rounded-3 me-5">
										<div className="icon">
											<img src="/assets/imgs/howitwork-1/icon-1.svg" alt="winaxis" />
										</div>
									</div>
									<div data-aos="fade-zoom-in" data-aos-delay={100}>
										<h5 className="text-lg-white text-900">01. Stay 10 Steps Ahead of Hackers</h5>
										<p className="text-lg-white text-900 opacity-75">Whether you’re a startup, enterprise, or government agency — we help you build cyber resilience into your DNA. <br /> advice and guidance to businesses on <br /> various aspects.</p>
									</div>
								</div>
								<div className="d-flex feature-item position-relative z-1">
									<div className="bg-primary-soft-keep icon-flip position-relative icon-shape icon-xxl rounded-3 me-5">
										<div className="icon">
											<img src="/assets/imgs/howitwork-1/icon-2.svg" alt="winaxis" />
										</div>
									</div>
									<div data-aos="fade-zoom-in" data-aos-delay={200}>
										<h5 className="text-lg-white text-900">02. Secure Digital Transformation with Confidence</h5>
										<p className="text-lg-white text-900 opacity-75">Don’t let security slow down innovation. Winaxis helps you accelerate growth — securely and confidently.</p>
									</div>
								</div>
								<div className="d-flex feature-item">
									<div className="bg-primary-soft-keep icon-flip position-relative icon-shape icon-xxl rounded-3 me-5">
										<div className="icon">
											<img src="/assets/imgs/howitwork-1/icon-3.svg" alt="winaxis" />
										</div>
									</div>
									<div data-aos="fade-zoom-in" data-aos-delay={300}>
										<h5 className="text-lg-white text-900">03. 📞 Request a Free Cybersecurity Assessment Today</h5>
										{/* <p className="text-lg-white text-900 opacity-75">A business consultant provides expert <br /> advice and guidance to businesses on <br /> various aspects.</p> */}
									</div>
								</div>
								<div className="dashed-line-1 d-none d-lg-block" />
								<div className="dashed-line-2 d-none d-lg-block" />
							</div>
							<div className="position-relative d-inline-block">
								<img className="rounded-3 w-100 img-fluid" src="/assets/imgs/howitwork-1/img-bg.png" alt="winaxis" />
								<div className="bg-linear-primary rounded-3 position-absolute top-0 start-0 w-75 h-100" />
								<div className="position-absolute bottom-0 end-0 m-md-8 m-4">
									<div className="d-flex align-items-center justify-content-center">
										{/* <Link href="#" onClick={() => setOpen(true)} scroll={false} className="mb-md-0 mb-3 d-inline-flex align-items-center rounded-4 text-nowrap backdrop-filter px-3 py-2 align-self-stretch popup-video hover-up me-3">
											<span className="backdrop-filter me-2 icon-shape icon-md rounded-circle">
												<svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
													<path className="stroke-dark" d="M5.0978 3.31244L12.0958 6.80342C13.077 7.29449 13.0767 8.69249 12.0954 9.18316L5.09734 12.6927C4.21074 13.136 3.16687 12.4925 3.16687 11.5027L3.16687 4.50219C3.16687 3.51217 4.2112 2.86872 5.0978 3.31244Z" stroke="#111827" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
												</svg>
											</span>
											<span className="fw-bold fs-7 text-900">
												Video Guide
											</span>
										</Link> */}
										{/* <ModalVideo channel='youtube' isOpen={isOpen} videoId="gXFATcwrO-U" onClose={() => setOpen(false)} /> */}

										<Link href="#" className="a btn btn-gradient d-none d-md-block rounded-4">
										Schedule a Consultation
											<svg className="ms-2" xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none">
												<path className="stroke-white" d="M17.25 15.25V6.75H8.75" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
												<path className="stroke-white" d="M17 7L6.75 17.25" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
											</svg>
										</Link>
									</div>
								</div>
							</div>
						</div>
					</div>
					<div className="rotate-center ellipse-rotate-success position-absolute z-0" />
					<div className="rotate-center-rev ellipse-rotate-primary position-absolute z-0" />
				</section>

		</>
	)
}

// Use the interface in the ServiceCard component
function ServiceCard({ title, points, icon, delay }: ServiceCardProps) {
	return (
		<div className={`p-2 mt-5 rounded-4 shadow-1 bg-white position-relative z-1 hover-up`} data-aos="fade-zoom-in" data-aos-delay={delay}>
			<div className="card-service bg-white p-6 border rounded-3">
				<img src={icon} alt="service icon" />
				<h6 className="my-3">{title}</h6>
				{points.map((pt, index) => <p className="mb-2" key={index}>{pt}</p>)}
				<Link href="#" className="rounded-pill border icon-shape d-inline-flex gap-3 icon-learn-more mt-3">
					<span className="fw-bold fs-7 text-900">Learn More</span>
				</Link>
			</div>
		</div>
	)
}