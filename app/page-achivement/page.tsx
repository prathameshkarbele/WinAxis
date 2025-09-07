import Layout from '@/components/layout/Layout'
import Link from "next/link"
import React from 'react'

const Achievement = () => {
  return (
  <Layout>
    <section className="section-page-header py-5 fix position-relative">
					<div className="container position-relative z-1">
						<div className="text-start">
							<h3>Our Achievement</h3>
							<div className="d-flex">
								<Link href="#">
									<p className="mb-0 text-900">Home</p>
								</Link>
								<svg className="mx-3 mt-1" xmlns="http://www.w3.org/2000/svg" width={8} height={13} viewBox="0 0 8 13" fill="none">
									<path className="stroke-dark" d="M1 1.5L6.5 6.75L1 12" stroke="#111827" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
								</svg>
								<p className="b mb-0">About Us</p>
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
				</section>
				{/* <section className="" style={{margin:"auto", maxWidth:"1024px"}}>
					<img className="bg-white  hover-up mt-5 p-6 position-relative z-1" style={{ }} src="https://winaxisstaffing.com/wp-content/uploads/2023/04/achievents.png" alt="winaxis" />
				</section> */}
				 <section className="section-feature-13 border-bottom border-top  section-padding">
					<div className="text-center container">
						{/* <div className="d-flex align-items-center justify-content-center bg-primary-soft border border-2 border-white d-inline-flex rounded-pill px-4 py-2" data-aos="zoom-in" data-aos-delay={100}>
							<img src="/assets/imgs/features-1/dots.png" alt="winaxis" />
							<span className="tag-spacing fs-7 fw-bold text-linear-2 ms-2 text-uppercase">Meet Our Team</span>
						</div>
						<h5 className="ds-5 mb-3 mt-4">
							We bring a rich variety of <br />
							experience from multiple fields.
						</h5> */}
						{/* <p className="text-500">
							Leveraging Extensive Experience: Comprehensive Solutions Crafted <br />
							from Diverse Professional Backgrounds
						</p> */}
						<div className=" mt-0">
							<div className="">
								<div className="zoom-img rounded-3  " style={{ maxWidth:"1024px", margin:"auto"}}>
									<img src="/assets/imgs/WinAxis/achievents.png" alt="winaxis" />
								</div>
								{/* <div className="zoom-img rounded-3 ms-2">
									<img src="/assets/imgs/features-13/img-2.png" alt="winaxis" />
								</div> */}
							</div>
						</div>
					</div>
				</section> 
				 <section className="section-feature-13 border-bottom border-top  section-padding">
					
					<div className="text-center container">
						
					<h5 className='fw-bold fs-2 mb-6'>The Kind Of Placement We Provide to Our Candidates</h5>
						<div className=" mt-0">
							<div className="">
								<div className="zoom-img rounded-3  " style={{ maxWidth:"1024px", margin:"auto"}}>
									<img src="/assets/imgs/WinAxis/placement.png" alt="winaxis" />
								</div>
								{/* <div className="zoom-img rounded-3 ms-2">
									<img src="/assets/imgs/features-13/img-2.png" alt="winaxis" />
								</div> */}
							</div>
						</div>
					</div>
				</section> 
  </Layout>
  )
}

export default Achievement
