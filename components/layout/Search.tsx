import Link from 'next/link'
import { useState, useEffect } from 'react'

// Define interface for menu items to fix TypeScript errors
interface MenuItem {
	id: string;
	title: string;
	url: string;
	category?: string;
	parent?: string;
}

export default function Search({ isSearch, handleSearch }: any) {
	const [searchTerm, setSearchTerm] = useState('');
	const [searchResults, setSearchResults] = useState<MenuItem[]>([]);
	const [noResults, setNoResults] = useState(false);
	
	// Menu structure based on Menu.tsx
	const menuItems: MenuItem[] = [
		// Home
		{ id: 'home', title: 'Home', url: '/' },
		
		// About Us section
		{ id: 'about', title: 'About Us', url: '#', category: 'about' },
		{ id: 'about-company', title: 'Company', url: '/page-about', parent: 'about' },
		{ id: 'about-achievement', title: 'Our Achievement', url: '/page-achivement', parent: 'about' },
		{ id: 'about-process', title: 'Our Process', url: '/page-process', parent: 'about' },
		{ id: 'about-case-study', title: 'Case Study', url: '/page-case-study-details', parent: 'about' },
		{ id: 'about-industry', title: 'Industry We Work With', url: '/page-industry-we_work', parent: 'about' },
		
		// Services section
		{ id: 'services', title: 'Services', url: '#', category: 'services' },
		{ id: 'services-it-ai', title: 'IT & AI Solutions', url: '/section-AI_and_IT_Solution', parent: 'services' },
		{ id: 'services-cyber', title: 'Cyber Security', url: '/section-cyber_security', parent: 'services' },
		
		// Staffing & Recruiting
		{ id: 'services-staffing', title: 'Staffing & Recruiting', url: '#', parent: 'services', category: 'staffing' },
		{ id: 'services-us-it', title: 'US IT and non IT solutions', url: '/section-Us_IT_and_Non_IT', parent: 'services-staffing' },
		{ id: 'services-canada-it', title: 'Canada IT and non IT solutions', url: '/section-Canada_IT_Non_IT', parent: 'services-staffing' },
		
		// Job Types
		{ id: 'services-job-types', title: 'Job Types', url: '#', parent: 'services', category: 'job-types' },
		{ id: 'services-w2-fulltime', title: 'W2 Full time', url: '/W2-Fulltime', parent: 'services-job-types' },
		{ id: 'services-w2-contract', title: 'W2 Contract (Short & Long)', url: '/W2-Contract', parent: 'services-job-types' },
		{ id: 'services-c2c-corp', title: 'C2C Corp to Corp', url: '/C2C-Corp', parent: 'services-job-types' },
		{ id: 'services-c2h', title: 'C2H Contract to Hire', url: '/C2C-hire', parent: 'services-job-types' },
		
		// Administrative Services
		{ id: 'services-admin', title: 'Administrative Services', url: '#', parent: 'services', category: 'admin' },
		{ id: 'services-resume', title: 'Resume Formatting', url: '/Resume-Formating', parent: 'services-admin' },
		{ id: 'services-market-profile', title: 'Market Your Profile (Short & Long)', url: '/page-market-your-profile', parent: 'services-admin' },
		{ id: 'services-interview', title: 'Interview Training', url: '/Interview-Training', parent: 'services-admin' },
		{ id: 'services-background', title: 'Background Check & Onboarding', url: '/Background-check', parent: 'services-admin' },
		
		// Alumni
		{ id: 'services-alumni', title: 'Alumni', url: '/page-Alumni', parent: 'services' },
		
		// AOG
		{ id: 'aog', title: 'AOG', url: '/page-AoG' },
		
		// Careers
		{ id: 'careers', title: 'Careers', url: '/page-Careers' },
		
		// Contact
		{ id: 'contact', title: 'Contact', url: '/page-contact-1' }
	];

	// Handle search input change
	const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const value = e.target.value;
		setSearchTerm(value);
		
		// Filter results based on search term
		if (value.trim() === '') {
			setSearchResults([]);
			setNoResults(false);
		} else {
			const filtered = menuItems.filter(item => 
				item.title.toLowerCase().includes(value.toLowerCase()) ||
				(item.category && item.category.toLowerCase().includes(value.toLowerCase()))
			);
			setSearchResults(filtered);
			setNoResults(filtered.length === 0);
		}
	};

	// Handle search submission
	const handleSearchSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		if (searchResults.length > 0) {
			// Navigate to the first result
			window.location.href = searchResults[0].url;
		}
	};

	// Group results by category for better organization
	const groupedResults = searchResults.reduce((groups: Record<string, MenuItem[]>, item) => {
		// Skip parent items that are just categories
		if (item.url === '#' && !item.parent) return groups;
		
		// Determine the category
		let category = 'Other';
		if (item.parent === 'about') category = 'About Us';
		else if (item.parent === 'services') category = 'Services';
		else if (item.parent === 'services-staffing') category = 'Staffing & Recruiting';
		else if (item.parent === 'services-job-types') category = 'Job Types';
		else if (item.parent === 'services-admin') category = 'Administrative Services';
		
		// Add to the appropriate group
		if (!groups[category]) {
			groups[category] = [];
		}
		groups[category].push(item);
		return groups;
	}, {});

	return (
		<>
			{/* Offcanvas search */}
			<div className={`offcanvas offcanvas-top offcanvasTop h-50 ${isSearch ? 'show' : ''}`} tabIndex={-1}>
				<div className="offcanvas-header">
					<button className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close" onClick={handleSearch} />
				</div>
				<div className="offcanvas-body">
					<div className="container">
						<div className="row py-md-5 py-2">
							<div className="col-12 col-lg-8 mx-auto">
								<h4 className="mb-2 fs-sm-5">What are you looking for?</h4>
								<p className="text-500 fs-6 mb-5">Explore our services and discover how we can help you achieve your goals</p>
								<form onSubmit={handleSearchSubmit}>
									<div className="input-group" data-aos="zoom-in">
										<input 
											type="text" 
											className="form-control ps-5 rounded-start-pill" 
											name="search" 
											placeholder="Enter Your Keywords" 
											value={searchTerm}
											onChange={handleSearchChange}
										/>
										<button type="submit" className="btn btn-primary rounded-end-pill">
											<svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none">
												<path d="M19.25 19.25L15.5 15.5M4.75 11C4.75 7.54822 7.54822 4.75 11 4.75C14.4518 4.75 17.25 7.54822 17.25 11C17.25 14.4518 14.4518 17.25 11 17.25C7.54822 17.25 4.75 14.4518 4.75 11Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
											</svg>
										</button>
									</div>
								</form>
								
								{/* Search Results */}
								{searchTerm && (
									<div className="search-results mt-3 p-3 bg-light rounded">
										{noResults ? (
											<div className="text-center py-4">
												<h6 className="text-danger mb-2">No results found</h6>
												<p className="text-muted">We couldn't find any matches for "{searchTerm}". Try different keywords or browse our suggestions below.</p>
											</div>
										) : (
											<>
												<h6 className="mb-2">Search Results:</h6>
												{Object.keys(groupedResults).map(category => (
													<div key={category} className="mb-3">
														<h6 className="text-primary mb-2">{category}</h6>
														<ul className="list-unstyled">
															{groupedResults[category].map((result: MenuItem) => (
																<li key={result.id} className="mb-2">
																	<Link href={result.url} className="text-decoration-none">
																		{result.title}
																	</Link>
																</li>
															))}
														</ul>
													</div>
												))}
											</>
										)}
									</div>
								)}
								
								<div className="d-flex flex-column flex-lg-row mt-5">
									<h6 className="d-inline me-2">Suggest:</h6>
									<div className="d-flex flex-wrap gap-2">
										<Link href="/section-AI_and_IT_Solution">IT & AI Solutions</Link>
										<Link href="/section-cyber_security">Cyber Security</Link>
										<Link href="/section-Us_IT_and_Non_IT">US IT Solutions</Link>
										<Link href="/W2-Fulltime">W2 Full time</Link>
										<Link href="/page-market-your-profile">Market Your Profile</Link>
										<Link href="/page-contact-1">Contact Us</Link>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	)
}
