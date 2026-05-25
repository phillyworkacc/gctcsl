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
      "Managing Sanctions Risk Awareness and Assessment",
      "Financial Crime Risk in Mobile Financial Services",
      "Financial Crime Risk and New Technology",
      "Financial Crime in Digital Societies",
      "Combating the Financing of Terrorism",
      "Regulatory and Financial Crime Compliance",
      "Managing SARs Investigation - Best Practice Guide",
      "Money Laundering Risk in Betting and Gaming Industry",
      "Essential and Practical of KYC/CDD",
      "Financial Crime Compliance"
   ];


   return (<>
      <Header />
      <ImageSection image={ServicesBannerImage} backgroundOpacity={0.5}>
         <div className="box full dfb column gap-10 pd-2">
            <div className="text-xxb full text-left color-white bold-700">Governance, Risk and Compliance</div>
         </div>
      </ImageSection>
      <CustomSection 
         textColor="black" bgColor="#ffffff"
         customSectionConfig={{ title: "Governance, Risk Management, and Compliance (GRC)", titleSize: "l", type: "version-1", align: "left" }}
      >
         <div className="text-s full pd-1 line-height-15">
            Governance refers to the ethical management of an organization by its leaders in accordance with approved business plans and strategies.
         </div>
         <div className="text-s full pd-1 line-height-15">
            Risk management refers to an organization's process for identifying, categorizing, assessing and enacting strategies to minimize risks that would hinder its operations and to control risks that enhance operations.
         </div>
         <div className="text-s full pd-1 line-height-15">
            Compliance refers to the level of adherence an organization has to the standards, regulations and best practices mandated by the business and by relevant governing bodies and laws.
         </div>
         <Spacing />
         <div className="text-xxl bold-700 full pd-05">Governance Vs. Compliance</div>
         <div className="text-s full pd-1 line-height-15">
            Governance describes a set of rules created by executives and the board of directors in order to set the ethical tone for their company, as well as avoid and manage risk. Each company can decide on a way to deal with of government mandates. In most cases, consequences for this include termination or demotion.
         </div>
         <div className="text-s full pd-1 line-height-15">
            However, compliance policies are not optional. They represent requirements that your organization must meet in order to stay within the bounds of the law. If you don’t have them, you could face legal action, fines, and penalties. It’s important to separate governance and compliance. Although they’re designed to protect against the same risks, they are different. While corporate governance determines what the company’s attitude towards business practices and risk will be, compliance ensures the attitude is within the bounds of compliance ensures the attitude is within the bounds of the law.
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
