"use client"
import CustomSection from '@/components/CustomSection/CustomSection'
import Faqs from '@/components/Faqs'
import Footer from '@/components/Footer/Footer'
import Header from '@/components/Header'
import ImageSection from '@/components/ImageSection/ImageSection'
import Spacing from '@/components/Spacing/Spacing'
import ServicesBannerImage from '@/public/services-banner.jpg'
import { CircleCheck } from 'lucide-react'

export default function page() {
   const training = [
      "Information Security Management",
      "Network Security Management",
      "Computer Forensics and Incident Response Techniques",
      "Security Risk Analysis: Investigation and Industrial Security",
      "The Power of Artificial Intelligence for Business Growth",
      "Security Intelligence Gathering and Analysis",
      "Cyber Security and Risk Management",
      "Cyber Incident Management and Disaster Recovery",
      "Cyber Security for Compliance Professionals"
   ];


   return (<>
      <Header />
      <ImageSection image={ServicesBannerImage} backgroundOpacity={0.5}>
         <div className="box full dfb column gap-10 pd-2">
            <div className="text-xxb full text-left color-white bold-700">Engineering and ICT Services</div>
         </div>
      </ImageSection>
      <CustomSection 
         textColor="black" bgColor="#ffffff"
         customSectionConfig={{ title: "Governance, Risk Management, and Compliance (GRC)", titleSize: "l", type: "version-1", align: "left" }}
      >
         <div className="text-s full pd-1 line-height-15">
            Technology is rapidly evolving with the widespread and use of computer, tablets, smartphones and cloud computing, this is in-turn, putting immense pressure on those responsible for safeguarding data security systems from cyber-criminals. Glencrown Training & Consulting Services' Limited understands the present day data & cyber-security requirements and have methods in place for safe-guarding systems connected to the internet, our methods can protect data, software, networks and several other devices.
         </div>
         <div className="text-s full pd-1 line-height-15">
            Glencrown Training & Consulting Services' Limited not only safe-guards data and systems from risks, we also present you with other advantages such as lowering the possibility of your site going down, safeguarding customers, acquiring customer confidence and improving productivity.
         </div>
         <Spacing />
         <div className="text-xxl bold-700 full pd-05">Training</div>
         <div className="box full dfb column gap-5 pd-1">
            {training.map((trainingText, index) => (
               <div key={index} className='text-s full dfb gap-5 pd-1'><CircleCheck size={18} /> {trainingText}</div>
            ))}
         </div>
      </CustomSection>
      <Faqs />
      <Footer />  
   </>)
}
