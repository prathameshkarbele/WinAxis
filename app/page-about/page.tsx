"use client"
import Layout from "@/components/layout/Layout"
import Link from "next/link"
import CountUp from 'react-countup'
import { Autoplay, Keyboard, Navigation, Pagination, EffectFade } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

export default function PageAbout() {

	const swiperOptions = {
		slidesPerView: 1,
		spaceBetween: 30,
		slidesPerGroup: 1,
		centeredSlides: false,
		loop: true,
		effect: 'fade',
		fadeEffect: {
			crossFade: true
		},
		autoplay: {
			delay: 5000,
			disableOnInteraction: false,
		},
		pagination: {
			el: '.swiper-pagination',
			clickable: true,
		},
		navigation: {
			nextEl: '.swiper-button-next',
			prevEl: '.swiper-button-prev',
		},
	}

	const coreValues = [
		{
			icon: "/assets/imgs/service-2/about-team-icon-1.png",
			title: "Excellence",
			description: "We deliver world-class quality with precision, passion, and pride—setting new standards every time.",
			gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
		},
		{
			icon: "/assets/imgs/service-2/hp-1-icon-5.png",
			title: "Commitment",
			description: "Relentlessly dedicated to client success, we go beyond expectations—every project, every time.",
			gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
		},
		{
			icon: "/assets/imgs/service-2/about-team-icon-3.png",
			title: "Innovation",
			description: "Fueled by AI and imagination, we create future-ready solutions that transform how businesses grow.",
			gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
		},
		{
			icon: "/assets/imgs/service-2/hp-1-icon-6.png",
			title: "Integrity",
			description: "We act with honesty, transparency, and accountability—earning trust through every decision.",
			gradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"
		}
	]

	const specializations = [
		"B2B Outbound Call Center Services – Lead Generation, Upselling, Cross-selling, Sales Support",
		"Inbound Call Center Solutions – Phone Answering, Back Office Support, Order Processing", 
		"Recruitment & HR Services – End-to-end talent solutions across global markets",
		"Healthcare BPO, Data Entry, and Administrative Services",
		"AI-Driven Solutions & Smart Automation – Enhancing decision-making, personalization, and efficiency",
		"End-to-End IT Services – From enterprise software to agile development",
		"Cybersecurity Solutions – Securing your digital infrastructure with proactive defense mechanisms"
	]

	const stats = [
		{ number: 500, suffix: '+', label: 'Happy Clients', icon: '👥' },
		{ number: 11, suffix: '+', label: 'Years Experience', icon: '🏆' },
		{ number: 50, suffix: '+', label: 'Team Members', icon: '💼' },
		{ number: 99, suffix: '%', label: 'Success Rate', icon: '🎯' }
	]

	return (
		<>
			<Layout>
				{/* Enhanced Hero Section */}
				<section className="section-page-header py-20 fix position-relative overflow-hidden">
					<div className="container position-relative z-3">
						
						<div className="row align-items-center min-vh-50">
							<div className="col-lg-8 mx-auto text-center">
								<div className="mb-4">
									
								</div>
								<h1 className="display-4 fw-bold mb-4 text-gradient">
									Transforming Business Through 
									<span className="text-primary d-block">Innovation & Excellence</span>
								</h1>
								<p className="lead text-600 mb-5 col-lg-10 mx-auto">
									Since 2013, we've been empowering global enterprises with cutting-edge solutions, 
									delivering exceptional results across 500+ successful partnerships worldwide.
								</p>
								<div className="d-flex justify-content-center py-5">
									<Link href="#" className="btn btn-primary btn-lg px-5 py-3 rounded-pill hover-lift me-3">
										<span className="me-2">🚀</span>Get Started
									</Link>
									<Link href="#" className="btn btn-outline-primary btn-lg px-5 py-3 rounded-pill hover-lift">
										<span className="me-2">📞</span>Contact Us
									</Link>
								</div>
							</div>
						</div>
					</div>
					
					{/* Enhanced Background */}
					<div className="position-absolute top-0 start-0 w-100 h-100 z-1">
						<div className="bg-gradient-primary opacity-10 w-100 h-100"></div>
					</div>
					<img className="position-absolute bottom-0 start-0 end-0 top-0 z-0 object-cover" src="/assets/imgs/page-header/bg-line.png" alt="winaxis" />
					
					{/* Floating Elements */}
					<div className="position-absolute top-20 start-10 animate-float">
						<div className="bg-primary rounded-circle p-3 shadow-lg opacity-20">
							<i className="bi bi-cpu text-white fs-4"></i>
						</div>
					</div>
					<div className="position-absolute top-30 end-10 animate-float-delay">
						<div className="bg-success rounded-circle p-3 shadow-lg opacity-20">
							<i className="bi bi-lightning text-white fs-4"></i>
						</div>
					</div>
					
					<div className="bouncing-blobs-container">
						<div className="bouncing-blobs-glass" />
						<div className="bouncing-blobs">
							<div className="position-absolute top-0 start-0 translate-middle-y bouncing-blob--green" />
							<div className="position-absolute top-0 end-0 bouncing-blob--primary" />
						</div>
					</div>
				</section>

				{/* Stats Counter Section */}
				<section className="py-5 bg-white shadow-sm">
					<div className="container">
						<div className="row g-4">
							{stats.map((stat, index) => (
								<div key={index} className="col-lg-3 col-md-6">
									<div className="text-center p-4 hover-up">
										<div className="fs-1 mb-2">{stat.icon}</div>
										<h3 className="fw-bold text-primary mb-1">
											<CountUp end={stat.number} duration={2.5} />
											{stat.suffix}
										</h3>
										<p className="text-600 mb-0 fw-medium">{stat.label}</p>
									</div>
								</div>
							))}
						</div>
					</div>
				</section>

				{/* Enhanced Company Overview Section */}
				<section className="section-padding position-relative overflow-hidden">
					<div className="container">
						<div className="row align-items-center g-5">
							{/* LEFT COLUMN: Text */}
							<div className="col-lg-7">
								<div className="pe-lg-4">
									<div className="mb-4">
										<span className="badge bg-primary-soft text-primary px-3 py-2 rounded-pill fs-8 fw-bold text-uppercase mb-3">
											<i className="bi bi-building me-2"></i>Company Overview
										</span>
									</div>

									<h2 className="display-6 fw-bold text-900 mb-4 lh-sm">
										Pioneering Global Excellence in 
										<span className="text-primary">Business Solutions</span>
									</h2>

									<div className="bg-gradient-light rounded-4 p-4 mb-4 border border-primary border-opacity-10">
										<div className="d-flex align-items-start">
											<div className="bg-primary rounded-circle p-2 me-3 flex-shrink-0">
												<i className="bi bi-award text-white"></i>
											</div>
											<div>
												<h6 className="fw-bold text-800 mb-2">Founded in 2013</h6>
												<p className="fs-6 text-600 mb-0">
													Winaxis Info Solutions Pvt. Ltd. is a globally trusted, Indian-owned business process outsourcing company with strong footprints in North America, Europe, APAC region, the Middle East, and South Asia.
												</p>
											</div>
										</div>
									</div>

									<div className="bg-success-soft rounded-4 p-4 mb-4 border border-success border-opacity-10">
										<div className="d-flex align-items-start">
											<div className="bg-success rounded-circle p-2 me-3 flex-shrink-0">
												<i className="bi bi-shield-check text-white"></i>
											</div>
											<div>
												<h6 className="fw-bold text-800 mb-2">Certified & Compliant</h6>
												<p className="fs-6 text-600 mb-0">
													<span className="badge bg-success me-2">ISO 27001:2013</span>
													<span className="badge bg-success me-2">ISO 9001:2015</span>
													<span className="badge bg-info">HIPAA Compliant</span>
												</p>
											</div>
										</div>
									</div>

									{/* Enhanced Specializations */}
									<div className="mb-4">
										<h5 className="fw-bold text-800 mb-3 d-flex align-items-center">
											<span className="me-2">🎯</span>Our Specializations
										</h5>
										<div className="row g-3">
											{specializations.map((item, idx) => (
												<div key={idx} className="col-12">
													<div className="d-flex align-items-start p-3 bg-light rounded-3 hover-up border border-primary border-opacity-10">
														<div className="bg-primary rounded-circle p-1 me-3 flex-shrink-0" style={{width: '8px', height: '8px'}}></div>
														<span className="fs-7 text-600 lh-base">{item}</span>
													</div>
												</div>
											))}
										</div>
									</div>
								</div>
							</div>

							{/* RIGHT COLUMN: Enhanced Image */}
							<div className="col-lg-5">
								<div className="position-relative">
									<div className="bg-gradient-primary rounded-4 p-1">
										<img
											src="/assets/imgs/WinAxis/company-new.jpg"
											alt="Winaxis Company"
											className="img-fluid rounded-4 shadow-lg hover-up w-100"
											style={{ aspectRatio: '4/5', objectFit: 'cover' }}
										/>
									</div>
									
									{/* Floating Badge */}
									<div className="position-absolute top-0 end-0 translate-middle">
										<div className="bg-success rounded-circle p-3 shadow-lg">
											<i className="bi bi-check-circle-fill text-white fs-4"></i>
										</div>
									</div>
									
									{/* Experience Badge */}
									<div className="position-absolute bottom-4 start-4">
										<div className="bg-white rounded-4 p-3 shadow-lg">
											<div className="d-flex align-items-center">
												<div className="bg-primary rounded-circle p-2 me-3">
													<i className="bi bi-calendar-check text-white"></i>
												</div>
												<div>
													<h6 className="fw-bold mb-0">11+ Years</h6>
													<small className="text-600">Experience</small>
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</section>

				{/* Enhanced Domain Expertise Section */}
				<section className="section-padding bg-gradient-light">
					<div className="container">
						<div className="row align-items-center g-5">
							{/* Left Column - Enhanced Images Grid */}
							<div className="col-lg-6">
								<div className="text-center mb-4">
									<span className="badge bg-primary text-white px-4 py-2 rounded-pill fs-7 fw-bold">
										<i className="bi bi-globe me-2"></i>Global Expertise
									</span>
								</div>

								{/* Enhanced Images Grid with Hover Effects */}
								<div className="position-relative">
									<div className="row g-2">
										{[...Array(9)].map((_, index) => (
											<div key={index} className="col-4">
												<div className="position-relative overflow-hidden rounded-3 hover-zoom">
													<img 
														className="img-fluid w-100 transition-transform" 
														src={`/assets/imgs/newsletter-1/${index < 1 ? 'l1' : `k${index}`}.jpg`} 
														alt="expertise"
														style={{ aspectRatio: '1/1', objectFit: 'cover' }}
													/>
													<div className="position-absolute top-0 start-0 w-100 h-100 bg-primary bg-opacity-80 opacity-0 hover-opacity-100 d-flex align-items-center justify-content-center transition-opacity">
														<i className="bi bi-eye text-white fs-4"></i>
													</div>
												</div>
											</div>
										))}
									</div>
									
									{/* Floating Element */}
									<div className="position-absolute top-50 start-50 translate-middle">
										<div className="bg-white rounded-circle p-4 shadow-lg d-none d-lg-block">
											<i className="bi bi-rocket-takeoff text-primary fs-2"></i>
										</div>
									</div>
								</div>
							</div>

							{/* Right Column - Enhanced Content */}
							<div className="col-lg-6">
								<div className="ps-lg-5">
									<span className="badge bg-success-soft text-success px-3 py-2 rounded-pill fs-8 fw-bold text-uppercase mb-3">
										Our Approach
									</span>
									
									<h2 className="display-6 fw-bold mb-4">
										Empowering Companies Through 
										<span className="text-primary">Multi-Channel Engagement</span>
									</h2>
									
									<p className="fs-6 text-600 mb-4 lh-relaxed">
										We connect your business with prospects through five integrated engagement channels, 
										all backed by intelligent systems and real-time insights.
									</p>

									{/* Channel Tags */}
									<div className="mb-4">
										<div className="d-flex flex-wrap gap-2">
											<span className="badge bg-primary px-3 py-2 fs-7">📞 Voice</span>
											<span className="badge bg-success px-3 py-2 fs-7">📧 Email</span>
											<span className="badge bg-info px-3 py-2 fs-7">📱 Social</span>
											<span className="badge bg-warning px-3 py-2 fs-7">💬 Chat</span>
											<span className="badge bg-danger px-3 py-2 fs-7">🌐 Website</span>
										</div>
									</div>

									{/* Feature List */}
									<div className="row g-3">
										{[
											{ icon: '🎯', title: 'Targeted Outreach', desc: 'Precision-driven lead generation' },
											{ icon: '📊', title: 'Real-time Analytics', desc: 'Data-powered decision making' },
											{ icon: '🤖', title: 'AI Integration', desc: 'Smart automation & insights' }
										].map((feature, idx) => (
											<div key={idx} className="col-12">
												<div className="d-flex align-items-center p-3 bg-white rounded-3 shadow-sm hover-up">
													<div className="fs-3 me-3">{feature.icon}</div>
													<div>
														<h6 className="fw-bold mb-1">{feature.title}</h6>
														<small className="text-600">{feature.desc}</small>
													</div>
												</div>
											</div>
										))}
									</div>
								</div>
							</div>
						</div>
					</div>
				</section>

				{/* Enhanced Vision & Mission Section */}
				<section className="section-padding bg-white">
					<div className="container">
						<div className="text-center mb-5">
							<span className="badge bg-primary-soft text-primary px-4 py-2 rounded-pill fs-7 fw-bold text-uppercase mb-3">
								Our Foundation
							</span>
							<h2 className="display-6 fw-bold">Vision & Mission</h2>
						</div>

						<div className="row align-items-center g-5">
							<div className="col-lg-6">
								<div className="position-relative">
									{/* Swiper for Vision/Mission Images */}
									<Swiper {...swiperOptions} modules={[Autoplay, Navigation, Pagination, EffectFade]} className="rounded-4 shadow-lg overflow-hidden">
										<SwiperSlide>
											<div className="position-relative">
												<img 
													className="img-fluid w-100" 
													src="/assets/imgs/service-2/vision.png" 
													alt="vision" 
													style={{ aspectRatio: '16/10', objectFit: 'cover' }}
												/>
												<div className="position-absolute bottom-0 start-0 w-100 bg-gradient-dark p-4">
													<h5 className="text-white fw-bold mb-0">Our Vision</h5>
												</div>
											</div>
										</SwiperSlide>
										<SwiperSlide>
											<div className="position-relative">
												<img 
													className="img-fluid w-100" 
													src="/assets/imgs/cta-11/l1.png" 
													alt="mission" 
													style={{ aspectRatio: '16/10', objectFit: 'cover' }}
												/>
												<div className="position-absolute bottom-0 start-0 w-100 bg-gradient-dark p-4">
													<h5 className="text-white fw-bold mb-0">Our Mission</h5>
												</div>
											</div>
										</SwiperSlide>
									</Swiper>
									
									{/* Swiper Controls */}
									<div className="swiper-pagination"></div>
									<div className="swiper-button-prev"></div>
									<div className="swiper-button-next"></div>
								</div>
							</div>

							<div className="col-lg-6">
								<div className="ps-lg-4">
									{/* Vision Card */}
									<div className="card border-0 shadow-sm mb-4 hover-up bg-gradient-success-soft">
										<div className="card-body p-4">
											<div className="d-flex align-items-start">
												<div className="bg-success rounded-circle p-3 me-4 flex-shrink-0">
													<i className="bi bi-eye text-white fs-5"></i>
												</div>
												<div>
													<h5 className="fw-bold text-success mb-3">Our Vision</h5>
													<p className="text-600 mb-0 lh-relaxed">
														To empower the world's leading organizations through AI-driven transformation—modernizing technology, reimagining experiences, and solving complex business challenges as their most trusted global partner.
													</p>
												</div>
											</div>
										</div>
									</div>

									{/* Mission Card */}
									<div className="card border-0 shadow-sm hover-up bg-gradient-primary-soft">
										<div className="card-body p-4">
											<div className="d-flex align-items-start">
												<div className="bg-primary rounded-circle p-3 me-4 flex-shrink-0">
													<i className="bi bi-bullseye text-white fs-5"></i>
												</div>
												<div>
													<h5 className="fw-bold text-primary mb-3">Our Mission</h5>
													<p className="text-600 mb-0 lh-relaxed">
														To redefine global business success by delivering intelligent, AI-powered, and human-centered solutions that empower clients to scale efficiently, innovate rapidly, and lead with impact.
													</p>
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</section>

				{/* Enhanced Core Values Section */}
				<section className="section-padding bg-gradient-light">
					<div className="container">
						<div className="text-center mb-5">
							<span className="badge bg-primary text-white px-4 py-2 rounded-pill fs-7 fw-bold text-uppercase mb-3">
								<i className="bi bi-heart me-2"></i>What Drives Us
							</span>
							<h2 className="display-6 fw-bold mb-3">Our Core Values</h2>
							<p className="text-600 col-lg-8 mx-auto">
								These fundamental principles guide every decision we make and every solution we deliver.
							</p>
						</div>

						<div className="row g-4">
							{coreValues.map((value, index) => (
								<div key={index} className="col-lg-6">
									<div className="card h-100 border-0 shadow-lg hover-lift overflow-hidden position-relative">
										{/* Gradient Background */}
										<div 
											className="position-absolute top-0 start-0 w-100 h-100 opacity-10"
											style={{ background: value.gradient }}
										></div>
										
										<div className="card-body p-5 position-relative">
											<div className="d-flex align-items-start">
												<div 
													className="rounded-circle p-3 me-4 flex-shrink-0 shadow-sm"
													style={{ background: value.gradient }}
												>
													<img 
														src={value.icon} 
														alt={value.title} 
														className="filter-white"
														style={{width: '32px', height: '32px'}}
													/>
												</div>
												<div className="flex-grow-1">
													<h5 className="fw-bold mb-3 text-900">{value.title}</h5>
													<p className="text-600 mb-0 lh-relaxed">{value.description}</p>
												</div>
											</div>
											
											{/* Decorative Element */}
											<div className="position-absolute bottom-0 end-0 translate-middle-y me-3">
												<div 
													className="rounded-circle p-2 opacity-20"
													style={{ background: value.gradient, width: '60px', height: '60px' }}
												></div>
											</div>
										</div>
									</div>
								</div>
							))}
						</div>
					</div>
				</section>

				{/* Enhanced Work Atmosphere Section */}
				<section className="section-padding bg-white">
					<div className="container">
						<div className="row align-items-center g-5">
							<div className="col-lg-6">
								<div className="position-relative">
									<div className="zoom-img rounded-4 overflow-hidden shadow-lg">
										<img 
											className="img-fluid w-100 hover-scale" 
											src="/assets/imgs/service-2/pic8.png" 
											alt="work atmosphere"
											style={{ aspectRatio: '4/3', objectFit: 'cover' }}
										/>
									</div>
									
									{/* Floating Elements */}
									<div className="position-absolute top-0 start-0 translate-middle">
										<div className="bg-warning rounded-circle p-3 shadow-lg animate-pulse">
											<i className="bi bi-lightbulb text-white fs-5"></i>
										</div>
									</div>
									<div className="position-absolute bottom-0 end-0 translate-middle-y me-n3">
										<div className="bg-info rounded-4 p-3 shadow-lg text-white text-center">
											<div className="fw-bold fs-4">
												<CountUp end={98} duration={2.5} />%
											</div>
											<small>Employee Satisfaction</small>
										</div>
									</div>
								</div>
							</div>
							
							<div className="col-lg-6">
								<div className="ps-lg-5">
									<span className="badge bg-warning-soft text-primary px-3 py-2 rounded-pill fs-8 fw-bold text-uppercase mb-3">
										<i className="bi bi-people me-2"></i>Our Culture
									</span>
									
									<h2 className="display-6 fw-bold mb-4">
										Where Innovation Flows and 
										<span className="text-primary">People Lead</span>
									</h2>
									
									<p className="fs-6 text-600 mb-4 lh-relaxed">
										At Winaxis, we don't just build solutions—we build people. Our culture thrives on 
										curiosity, collaboration, and a deep respect for individuality.
									</p>

									{/* Culture Features */}
									<div className="row g-3 mb-4">
										{[
											{ icon: '🧠', title: 'Curiosity Driven', color: 'primary' },
											{ icon: '🤝', title: 'Collaborative Spirit', color: 'success' },
											{ icon: '🌟', title: 'Individual Growth', color: 'warning' },
											{ icon: '🎉', title: 'Celebrate Together', color: 'info' }
										].map((item, idx) => (
											<div key={idx} className="col-sm-6">
												<div className={`d-flex align-items-center p-3 bg-${item.color}-soft rounded-3`}>
													<span className="fs-4 me-3">{item.icon}</span>
													<span className={`fw-medium text-${item.color}`}>{item.title}</span>
												</div>
											</div>
										))}
									</div>

									<div className="bg-gradient-primary-soft rounded-4 p-4 border border-primary border-opacity-20">
										<p className="fw-medium text-primary mb-0 text-center">
											<i className="bi bi-quote me-2"></i>
											Growth is not a perk—it's a promise.
											<i className="bi bi-quote ms-2"></i>
										</p>
									</div>
								</div>
							</div>
						</div>
					</div>
				</section>

				{/* Call-to-Action Section */}
				<section className="section-padding bg-gradient-primary text-white">
					<div className="container">
						<div className="row align-items-center g-5">
							<div className="col-lg-8">
								<div className="text-center text-lg-start">
									<h2 className="display-6 fw-bold mb-3">Ready to Transform Your Business?</h2>
									<p className="fs-5 mb-0 opacity-90">
										Join 500+ companies that trust Winaxis for their growth journey. 
										Let's build something extraordinary together.
									</p>
								</div>
							</div>
							<div className="col-lg-4">
								<div className="text-center text-lg-end">
									<Link href="#" className="btn btn-light btn-lg px-5 py-3 rounded-pill hover-lift me-3">
										<span className="me-2">🚀</span>Get Started
									</Link>
									<Link href="#" className="btn btn-outline-light btn-lg px-5 py-3 rounded-pill hover-lift">
										<span className="me-2">📞</span>Schedule Call
									</Link>
								</div>
							</div>
						</div>
					</div>
				</section>

			</Layout>

			<style jsx>{`
				.text-gradient {
					background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
					-webkit-background-clip: text;
					-webkit-text-fill-color: transparent;
					background-clip: text;
				}
				
				// .bg-gradient-primary {
				// 	background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
				// }
				
				.bg-gradient-light {
					background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
				}
				
				.bg-gradient-dark {
					background: linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.8) 100%);
				}
				
				.bg-gradient-primary-soft {
					background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
				}
				
				.bg-gradient-success-soft {
					background: linear-gradient(135deg, rgba(25, 135, 84, 0.1) 0%, rgba(25, 135, 84, 0.05) 100%);
				}
				
				.hover-lift {
					transition: all 0.3s ease;
				}
				
				.hover-lift:hover {
					transform: translateY(-8px);
					box-shadow: 0 15px 35px rgba(0,0,0,0.1);
				}
				
				.hover-up {
					transition: transform 0.3s ease;
				}
				
				.hover-up:hover {
					transform: translateY(-5px);
				}
				
				.hover-scale {
					transition: transform 0.5s ease;
				}
				
				.hover-scale:hover {
					transform: scale(1.05);
				}
				
				.hover-zoom {
					overflow: hidden;
				}
				
				.hover-zoom img {
					transition: transform 0.5s ease;
				}
				
				.hover-zoom:hover img {
					transform: scale(1.1);
				}
				
				.transition-transform {
					transition: transform 0.3s ease;
				}
				
				.transition-opacity {
					transition: opacity 0.3s ease;
				}
				
				.hover-opacity-100:hover {
					opacity: 1 !important;
				}
				
				.animate-float {
					animation: float 6s ease-in-out infinite;
				}
				
				.animate-float-delay {
					animation: float 6s ease-in-out infinite 2s;
				}
				
				.animate-pulse {
					animation: pulse 2s infinite;
				}
				
				@keyframes float {
					0%, 100% { transform: translateY(0px); }
					50% { transform: translateY(-20px); }
				}
				
				@keyframes pulse {
					0%, 100% { opacity: 1; }
					50% { opacity: 0.5; }
				}
				
				.filter-white {
					filter: brightness(0) invert(1);
				}
				
				.tracking-wide {
					letter-spacing: 0.05em;
				}
				
				.lh-relaxed {
					line-height: 1.75;
				}
				
				.object-cover {
					object-fit: cover;
				}
				
				.min-vh-50 {
					min-height: 50vh;
				}
				
				.swiper-button-next,
				.swiper-button-prev {
					color: var(--bs-primary);
					background: white;
					border-radius: 50%;
					width: 40px;
					height: 40px;
					margin-top: -20px;
					box-shadow: 0 4px 12px rgba(0,0,0,0.15);
				}
				
				.swiper-button-next:after,
				.swiper-button-prev:after {
					font-size: 16px;
				}
				
				.swiper-pagination-bullet {
					background: var(--bs-primary);
					opacity: 0.3;
				}
				
				.swiper-pagination-bullet-active {
					opacity: 1;
				}
			`}</style>
		</>
	)
}