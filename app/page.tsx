'use client'
import CustomSection from "@/components/CustomSection/CustomSection";
import Footer from "@/components/Footer/Footer";
import Header from "@/components/Header"
import Hero from "@/components/Hero/Hero"
import ImageGallery from "@/components/ImageGallery/ImageGallery";
import TrustBar from "@/components/TrustBar/TrustBar";
import GetFreeQuoteForm from "@/forms/GetFreeQuoteForm";
import { Clock, MapPin, MessageCircleHeart, Phone, Star, UserRound, UserStar } from "lucide-react";
import type { ServiceList } from "@/types";

import GoogleMap from "@/components/GoogleMap/GoogleMap";
import Services from "@/components/Services/Services";
import Link from "next/link";
import { useRouter } from "next/navigation";

import ServiceCardImage1 from '@/public/services/risk-management.jpg';
import ServiceCardImage2 from '@/public/services/defense-space.jpg';
import ServiceCardImage3 from '@/public/services/bank-ops.jpg';
import ServiceCardImage4 from '@/public/services/public-sector.jpg';
import ServiceCardImage5 from '@/public/services/management-leadership.jpg';
import ServiceCardImage6 from '@/public/services/engineering-ict-services.jpg';
import ServiceCardImage7 from '@/public/services/governance-risk-comp.jpg';
import ServiceCardImage8 from '@/public/services/regulatory-risk.jpg';
import ServiceCardImage9 from '@/public/services/financial-crimes.jpg';

import ClientImage1 from '@/public/clients/client1.png';
import ClientImage2 from '@/public/clients/client2.png';
import ClientImage3 from '@/public/clients/client3.png';
import ClientImage4 from '@/public/clients/client4.png';
import ClientImage5 from '@/public/clients/client5.png';
import ClientImage6 from '@/public/clients/client6.png';
import ClientImage7 from '@/public/clients/client7.png';
import ClientImage8 from '@/public/clients/client8.png';
import ClientImage9 from '@/public/clients/client9.png';
import ClientImage10 from '@/public/clients/client10.png';
import ClientImage11 from '@/public/clients/client11.png';
import ClientImage12 from '@/public/clients/client12.png';
import Spacing from "@/components/Spacing/Spacing";

export const websiteConfig = {
	minwebBusinessId: "3f4f4b4b719d4021890cf11825f3378b",
	headerBackgroundColor: "#ffffff",
	headerTextColor: "#000000",
	accentColor: "#ed1b24",
	heroDescription: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit laborum aut minima ipsa veritatis amet, voluptatibus pariatur est? Ipsum voluptatum maxime, eaque aspernatur laborum, ab deleniti, accusamus beatae odio non exercitationem alias rem molestiae quos inventore vel? Facilis, eius voluptas.",
	businessPlaceId: "ChIJk7cTdl2edkgRMozw8a9cuKk",
	formColors: { background: "#ffc4c7", color: "#000000" },
	email: "info@gctcsl.com",
	phoneNumber: "+447727653159",
	name: "GTCSL - GLENCROWN TRAINING AND CONSULTING SERVICES LIMITED",
	googleMapEmbedUrl: "https://www.google.com/maps/place/52+Adeyemo+Akapo+St,+Isheri,+Ikeja+101233,+Lagos,+Nigeria/@6.6363698,3.3551733,17z/data=!3m1!4b1!4m6!3m5!1s0x103b93eb60721ae7:0x82030bb0434caaca!8m2!3d6.6363645!4d3.3577482!16s%2Fg%2F11q8417p_4!5m2!1e4!1e2?coh=277534&entry=tts&g_ep=EgoyMDI2MDIwNC4wIPu8ASoKLDEwMDc5MjA3MUgBUAM%3D&skid=1ca7369a-78e2-45d6-bb99-a9cadd6a0595",
	address: "52 Adeyemo Akapo St, Isheri, Ikeja 101233, Lagos, Nigeria",
	services: [
      {
         name: "Enterprise Risk Management",
         description: "Elevate your organization's resilience & strategic decision-making with our compre...",
			image: ServiceCardImage1,
         href: "/services/enterprise-risk-management"
      },
      {
         name: "Defence and Space",
         description: "We deliver cutting-edge military technology solutions and space capabilities for d...",
			image: ServiceCardImage2,
         href: "/services/defence-and-space"
      },
      {
         name: "Banking Operations",
         description: "Banking operations involve the practices and procedures that a bank uses to ensure...",
			image: ServiceCardImage3,
         href: "/services/banking-operations"
      },
      {
         name: "Public Sector",
         description: "As an organizations we protect complex infrastructure in remote locations, both on...",
			image: ServiceCardImage4,
         href: "/services/public-sector"
      },
      {
         name: "Management and Leadership",
         description: "Our Management and Leadership services are crafted with a focus on transformationa...",
			image: ServiceCardImage5,
         href: "/services/management-and-leadership"
      },
      {
         name: "Engineering and ICT Services",
         description: "Technology is rapidly evolving with the widespread and use of computer, tablets, s...",
			image: ServiceCardImage6,
         href: "/services/engineering-and-ict-services"
      },
      {
         name: "Governance, Risk and Compliance",
         description: "Governance describes a set of rules created by executives and the board of directo...",
			image: ServiceCardImage7,
         href: "/services/governance-and-compliance"
      },
      {
         name: "Regulatory Risk Reporting",
         description: "High-functioning banking systems rely on the timely and accurate filing of report...",
			image: ServiceCardImage8,
         href: "/services/regulatory-risk-reporting"
      },
      {
         name: "Financial Crimes",
         description: "Financial crime ranges from basic theft or fraud committed by ill-intentioned indi...",
			image: ServiceCardImage9,
         href: "/services/financial-crimes"
      }
	] as ServiceList,
	servicesDescriptionCopy: "What we do best",
	openingTimes: {
		'Sunday': 'Closed',
		'Monday': '8:00 am - 7:00 pm',
		'Tuesday': '8:00 am - 7:00 pm',
		'Wednesday': '8:00 am - 7:00 pm',
		'Thursday': '8:00 am - 7:00 pm',
		'Friday': '8:00 am - 7:00 pm',
	},
	landingPageImages: [
		ClientImage1, ClientImage2, ClientImage3, ClientImage4,
		ClientImage5, ClientImage6, ClientImage7, ClientImage8,
		ClientImage9, ClientImage10, ClientImage11, ClientImage12
	],
	galleryImages: [
		ClientImage1, ClientImage2, ClientImage3, ClientImage4,
		ClientImage5, ClientImage6, ClientImage7, ClientImage8,
		ClientImage9, ClientImage10, ClientImage11, ClientImage12
	],
	chatBot: {
		position: "right",
		ctaMessage: "Let us know if you have any questions!",
		ctaMessageTimeout: 10000, // in milliseconds (10 seconds as default)
		inbox: "This text goes straight to my personal phone. I will make sure to get back to you the second I'm free!",
		userInfoLocalStorageId: "mw-agency-testing-painters-user-info"
	}
}

export default function HomePage () {
	const router = useRouter();

	return (<>
		<Header />

		<Hero 
			name={"Helping clients address & navigate complex challenges."}
			description={<>
				GCTCSL is a leading global provider of consulting services to both the public sector and commercial markets, with broad capabilities in compliance, management, technology, space and defense management, oil & gas, and risk consulting.<br /><br />
				As part of its offerings in the oil and gas sector, GCTCSL provides specialized Oil Spill Response Training to ensure that organizations are equipped to handle environmental risks associated with oil spills. This comprehensive training covers rapid spill containment, mitigation strategies, and recovery processes, ensuring that teams are prepared for real-world scenarios both onshore and offshore.<br /><br />
			</>} 
			style="version-2" backgroundOpacity={0.5}
			actions={[]}
			formContent={<div className="box full pdx-1">
				<div className="text-sm">
					The company is led by seasoned professionals, located globally, with proven and diverse expertise in traditional and emerging technologies, markets, and agenda-setting issues driving national and global economies.
				</div><br /><br />
				<div className="box full pdx-3">
					<ul className="text-sm">
						<li>Oil & Gas Operations</li>
						<li>Financial Crimes</li>
						<li>Regulatory Risk Reporting</li>
						<li>Governance, Risk and Compliance</li>
						<li>Defence and Space</li>
						<li>Management and Leadership</li>
						<li>Engineering and ICT Services</li>
						<li>Public Sector</li>
						<li>Banking Operations</li>
						<li>Enterprise Risk Management</li>
					</ul>
				</div>
			</div>}
		/>

		<TrustBar 
			textColor="black" bgColor="accent-color-10"
			trustItems={[
				{ icon: <UserStar />, label: "99% Customer Satisfaction" },
				{ icon: <Star fill="white" />, label: "5 STAR SERVICE" },
				{ icon: <MessageCircleHeart />, label: "750+ REVIEWS" },
			]}
			
		/>

		<CustomSection 
			textColor="white" bgColor="accent-color-70"
			customSectionConfig={{
				title: "Find Out More About Our Services", type: "version-1",
				align: "left", icon: <UserRound size={40} />
			}}
		>
			<div className="text-sm full pd-05">
				Glencrown Training and Consulting Services Limited (GCTCSL) has carved an enviable reputation as a leading provider of corporate training in Oil and Gas, Space & Defence Management, Governance, Risk and Compliance Management, Leadership, Engineering and Information Technology.
			</div>
			<Spacing />
			<div className="text-m bold-600 full pd-05">Improvement</div>
			<div className="text-sm full pd-05">
				We provide creative leadership, management and IT solutions aimed at giving our participants and their employers a competitive edge in an ever-dynamic business world
			</div>
			<Spacing />
			<div className="text-m bold-600 full pd-05">Business Success</div>
			<div className="text-sm full pd-05">
				We help our clients outwit complexity and position them for future growth and success.
			</div>
			<Spacing />
			<div className="text-m bold-600 full pd-05">Consultancy</div>
			<div className="text-sm full pd-05">
				By recommending the best suited solutions to meet your needs we create an exceedingly satisfying experience.
			</div>
			<Spacing />
			<div className="text-m bold-600 full pd-05">Swift Support</div>
			<div className="text-sm full pd-05">
				For contact, enquiries or support, our support team , offer round the clock solutions for your needs.
			</div>
		</CustomSection>
		
		<CustomSection 
			textColor="black" bgColor="accent-color-30"
			customSectionConfig={{
				title: "Our Services".toUpperCase(),
				titleSize: "l", type: "version-1", align: "left"
			}}
		>
			<div className="text-m pd-1 full text-left mb-2">{websiteConfig.servicesDescriptionCopy}</div>
			<Services
				type="style-1"
				services={websiteConfig.services}
				nameSize="m"
			/>
		</CustomSection>
		
		<CustomSection 
			textColor="black" bgColor="white"
			customSectionConfig={{
				title: "Our Clients".toUpperCase(),
				titleSize: "l", type: "version-1", align: "left"
			}}
		>
			<div className="box mt-1">
				<ImageGallery images={websiteConfig.landingPageImages} />
			</div>
		</CustomSection>
		
		{/* <CustomSection 
			textColor="black" bgColor="accent-color-30"
			customSectionConfig={{
				title: <>READY TO TAKE THE NEXT STEP?<br />GET A FREE QUOTE TODAY!</>,
				titleSize: "l", type: "version-1", align: "center"
			}}
		>
			<div className="box full dfb justify-center mt-4">
				<Link href='/get-free-quote'>
					<button className="sm pd-15 pdx-3">GET FREE QUOTE</button>
				</Link>
			</div>
		</CustomSection> */}

		<CustomSection 
			textColor="black" bgColor="#f1f1f1"
			customSectionConfig={{
				title: "OPENING HOURS", titleSize: "xxl", type: "version-1", 
				align: "left", icon: <Clock size={40} />
			}}
		>
			<div className="box full pd-2">
				{Object.keys(websiteConfig.openingTimes).map((key: any) => (
					<div key={key} className="text-sm full pd-1"><b>{key}:</b> {(websiteConfig.openingTimes as any)[key]}</div>
				))}
			</div>
		</CustomSection>

		<Footer />
	</>)
}
