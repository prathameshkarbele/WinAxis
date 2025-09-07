'use client'
import { usePathname } from 'next/navigation'
import Layout from "@/components/layout/Layout"
import { useEffect, useState } from 'react'
import Link from 'next/link';

// Define the type for service data
interface ServiceData {
  title: string;
  description: string;
  features: string[];
  image: string;
  // Add other properties as needed
}

// Service data mapping
const servicesData: Record<string, ServiceData> = {
  'ai-it-solutions': {
    title: 'IT & AI Solutions',
    description: 'Comprehensive IT and AI solutions to transform your business operations and drive innovation.',
    features: [
      'Custom AI Solutions Development',
      'Enterprise IT Infrastructure',
      'Cloud Computing Services',
      'Data Analytics & Business Intelligence',
      'Machine Learning Implementation'
    ],
    image: '/assets/imgs/services/it-ai-solutions.jpg'
  },
  'cyber-security': {
    title: 'Cyber Security',
    description: 'Protect your business with our advanced cybersecurity solutions and services.',
    features: [
      'Network Security',
      'Endpoint Protection',
      'Security Assessment',
      'Incident Response',
      'Compliance Management'
    ],
    image: '/assets/imgs/services/cyber-security.jpg'
  },
  'us-it-solutions': {
    title: 'US IT and Non-IT Solutions',
    description: 'Comprehensive staffing solutions for both IT and non-IT positions across the United States.',
    features: [
      'IT Staffing Solutions',
      'Non-IT Staffing Solutions',
      'Contract Staffing',
      'Permanent Placement',
      'Managed Services'
    ],
    image: '/assets/imgs/services/us-it-solutions.jpg'
  },
  'canada-it-solutions': {
    title: 'Canada IT and Non-IT Solutions',
    description: 'Specialized staffing solutions for Canadian businesses in both IT and non-IT sectors.',
    features: [
      'Canadian IT Staffing',
      'Non-IT Canadian Staffing',
      'Contract Staffing',
      'Permanent Placement',
      'Managed Services'
    ],
    image: '/assets/imgs/services/canada-it-solutions.jpg'
  }
};

export default function ServicePage() {
  const pathname = usePathname();
  const [serviceData, setServiceData] = useState<ServiceData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Extract the service slug from the pathname
    const slug = pathname.split('/').pop();
    
    if (slug && servicesData[slug]) {
      setServiceData(servicesData[slug]);
    } else {
      // Handle 404 or redirect to a default page
      setServiceData(null);
    }
    
    setLoading(false);
  }, [pathname]);

  if (loading) {
    return (
      <Layout>
        <div className="container py-5">
          <div className="text-center">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  if (!serviceData) {
    return (
      <Layout>
        <div className="container py-5">
          <div className="text-center">
            <h1>404 - Service Not Found</h1>
            <p>The requested service page could not be found.</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="section-page-header py-10 fix position-relative">
        <div className="container position-relative z-1">
          <div className="text-start">
            <h3>{serviceData.title}</h3>
            <div className="d-flex">
              <Link href="/">
                <p className="mb-0 text-900">Home</p>
              </Link>
              <svg className="mx-3 mt-1" xmlns="http://www.w3.org/2000/svg" width={8} height={13} viewBox="0 0 8 13" fill="none">
                <path className="stroke-dark" d="M1 1.5L6.5 6.75L1 12" stroke="#111827" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <p className="text-primary mb-0">{serviceData.title}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-service-details py-10">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div className="service-image mb-4 mb-lg-0">
                <img src={serviceData.image} alt={serviceData.title} className="img-fluid rounded" />
              </div>
            </div>
            <div className="col-lg-6">
              <h2 className="mb-4">{serviceData.title}</h2>
              <p className="mb-4">{serviceData.description}</p>
              <h4 className="mb-3">Key Features</h4>
              <ul className="list-unstyled">
                {serviceData.features.map((feature, index) => (
                  <li key={index} className="mb-2">
                    <i className="bi bi-check-circle-fill text-primary me-2"></i>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
} 