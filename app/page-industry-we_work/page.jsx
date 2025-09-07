import React from 'react'
import Layout from '@/components/layout/Layout'
import Link from "next/link"

const industry_We_Work = () => {
  const industries = [
    { imageSrc: '/assets/imgs/WinAxis/agriculture-1.png', title: 'Agriculture, Forestry, Fishing and Mining' },
    { imageSrc: '/assets/imgs/WinAxis/bank.png', title: 'Automotive & Aviation' },
    { imageSrc: '/assets/imgs/WinAxis/helmet.png', title: 'Construction & Real-estate' },
    { imageSrc: '/assets/imgs/WinAxis/oil-rig.png', title: 'Energy, Oil, Gas & Utilities' },
    { imageSrc: '/assets/imgs/WinAxis/healthcare.png', title: 'Healthcare & Care service' },
    { imageSrc: '/assets/imgs/WinAxis/hand.png', title: 'Software and Technologies' },
    { imageSrc: '/assets/imgs/WinAxis/travel-and-tourism.png', title: 'Travel, Transportation & Logistics Services' },
    { imageSrc: '/assets/imgs/WinAxis/microorganism.png', title: 'Life Sciences (Bio-tech, Medical Devices & Pharmaceuticals)' },
    { imageSrc: '/assets/imgs/WinAxis/data-analysis-1.png', title: 'Automotive & Aviation' },
    { imageSrc: '/assets/imgs/WinAxis/hr-manager.png', title: 'Consulting & Professional Services' },
    { imageSrc: '/assets/imgs/WinAxis/storefront.png', title: 'Consumer Goods, Food, Retail & Wholesale' },
    { imageSrc: '/assets/imgs/WinAxis/government.png', title: 'Government, Non-profit & Education' },
    { imageSrc: '/assets/imgs/WinAxis/recruitment.png', title: 'Staffing, Recruiting and Human resources' },
    { imageSrc: '/assets/imgs/WinAxis/factory.png', title: 'Manufacturing (Discrete & Process)' },
    { imageSrc: '/assets/imgs/WinAxis/network.png', title: 'Telecom, Media & Entertainment' },
  ];

  return (
    <Layout>
      <section className="section-page-header py-10 fix position-relative">
        <div className="container position-relative z-1">
          <div className="text-start">
            <h3>Industry We Work With</h3>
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
              <p className="b mb-0">About Us</p>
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

      <section>
        <div className="container mt-10">
          <div className="row">
            <div className="col-md-10 mx-auto my-7">
              <img className="rounded-4" src="/assets/imgs/blog-details/img-2.png" alt="winaxis" />
            </div>

            <div className="col-md-10 mx-auto">
              <h5 className="orange-1 mb-3 fw-bold fs-3">Industries We <span> Work In</span></h5>
            </div>

            {/* Industry Grid */}
            <div className="d-flex col-md-10 mx-auto mb-4" >
              <div className="flex flex-wrap gap-4" style={{width: '100%',display: 'flex',flexWrap:'wrap'}}>
                {industries.map((industry, index) => (
                  <div key={index} className="Industries_Work items-center gap-2 p-4 border rounded-lg shadow-md bg-white" style={{display: 'flex', margin: 'auto'}}>
                    <img src={industry.imageSrc} alt={industry.title} className="h-16 w-16 object-contain" />
                    <div className="fw-medium fs-5  font-semibold">{industry.title}</div>
                  </div>
                ))}
              </div>
           
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default industry_We_Work;
