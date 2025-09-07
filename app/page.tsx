import Layout from "@/components/layout/Layout"
import Blog1 from "@/components/sections/Blog1"
import Features1 from "@/components/sections/Features1"
import Features2 from "@/components/sections/Features2"
import Features3 from "@/components/sections/Features3"
import Hero1 from "@/components/sections/Hero1"
import LogoCloud1 from "@/components/sections/LogoCloud1"
import Newsletter1 from "@/components/sections/Newsletter1"
import Pricing1 from "@/components/sections/Pricing1"
import Services1 from "@/components/sections/Services1"
import Team1 from "@/components/sections/Team1"
import Testimonial1 from "@/components/sections/Testimonial1"
import PageBlog1 from "./page-blog-1/page"
import PageFeatures1 from "./page-features-1/page"
import PageFeatures2 from "./page-features-2/page"
import Static3 from "@/components/sections/Static3"
import SectionCta from "./section-cta/page"
import PageContact3 from "./page-contact-3/page"
import LogoCloud3 from "@/components/sections/LogoCloud3"
import Services5 from "@/components/sections/Services5"
import Hero4 from "@/components/sections/Hero4"
import Services2 from "@/components/sections/Services2"
import Cta4 from "@/components/sections/Cta4"
export default function Home() {

	return (
		<>

			<Layout>
				<Hero1 />
				{/* <LogoCloud1 /> */}
				{/* <PageBlog1 /> */}
				
				{/* <Services5 /> */}
				<Services2 />
				<Cta4/>
				<Hero4 />
				{/* <Features1 /> */}
				
				{/* <Features2 /> */}
				<PageFeatures1 />
				<PageFeatures2 />
				<Static3 />
				<SectionCta />
				<PageContact3 />
				<LogoCloud3 />
				{/* <Features3 />
			 */}
				{/* <Team1 />
				<Pricing1 />
				// <Testimonial1 />
				<Blog1 />
				<Newsletter1 /> */}

			</Layout>
		</>
	)
}