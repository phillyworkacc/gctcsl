'use client'
import CustomSection from '@/components/CustomSection/CustomSection'
import Footer from '@/components/Footer/Footer'
import Header from '@/components/Header'
import ImageSection from '@/components/ImageSection/ImageSection'
import AboutUsImage from '@/public/about-us-banner.jpg'
import Spacing from '@/components/Spacing/Spacing'

export default function AboutPage () {
   return (<>
      <Header />
      <ImageSection image={AboutUsImage} backgroundOpacity={0.5}>
         <div className="box full dfb column gap-10 pd-2">
            <div className="text-xxb full text-left color-white bold-700">About Us</div>
         </div>
      </ImageSection>
      <CustomSection 
         textColor="black" bgColor="#fcfcfc"
         customSectionConfig={{
            title: "Glencrown Training and Consulting Services Limited".toUpperCase(),
            titleSize: "l", type: "version-1", align: "left"
         }}
      >
         <div className="text-m pd-1 mt-1 full line-height-15">
            We are a leading global provider of consulting services to both the public sector and commercial markets, with broad capabilities in compliance, management, technology, space and defence management, oil & gas, and risk consulting. By combining our public and private sector expertise, we help clients address their most complex challenges and navigate significant regulatory pressures focusing on transformational change, business resiliency, and technology-driven innovation.
         </div>
         <Spacing />
         <div className="text-m pd-1 full line-height-15">
            We are a leading global provider of consulting services to both the public sector and commercial markets, with broad capabilities in compliance, management, technology, space and defence management, oil & gas, and risk consulting. By combining our public and private sector expertise, we help clients address their most complex challenges and navigate significant regulatory pressures focusing on transformational change, business resiliency, and technology-driven innovation.
         </div>
      </CustomSection>
      <CustomSection 
         textColor="#ed1b24" bgColor="accent-color-10"
         customSectionConfig={{
            title: "Vision", titleSize: "l", type: "version-1", align: "left"
         }}
      >
         <div className="text-m pd-1 mt-1 full line-height-15" style={{ color: "black" }}>
            We aim to contribute to the growth of organisations by adding value and helping them gain a competitive advantage within the industry they operate. We align strategy with business objectives.
         </div>
         <Spacing />
      </CustomSection>
      <CustomSection 
         textColor="#ed1b24" bgColor="accent-color-10"
         customSectionConfig={{
            title: "Mission", titleSize: "l", type: "version-1", align: "left"
         }}
      >
         <div className="text-m pd-1 mt-1 full line-height-15" style={{ color: "black" }}>
            Our Mission is to offer excellent service in all our professional disciplines and helps people, organisations and governments to achieve their goals through effective learning.
         </div>
         <Spacing />
      </CustomSection>
      <CustomSection 
         textColor="#ed1b24" bgColor="#ffffff"
         customSectionConfig={{
            title: "Our Core Values", titleSize: "l", type: "version-1", align: "left"
         }}
      >
         <div className="text-m pd-1 mt-1 full line-height-15" style={{ color: "black" }}>
            <ul>
               <li className='text-m pd-05'>Integrity</li>
               <li className='text-m pd-05'>Efficiency</li>
               <li className='text-m pd-05'>Excellence</li>
               <li className='text-m pd-05'>Acessibility</li>
               <li className='text-m pd-05'>Mutual Respect</li>
               <li className='text-m pd-05'>Continuous Learning</li>
            </ul>
         </div>
         <Spacing />
      </CustomSection>
      <Footer />  
   </>)
}
