"use client"
import CustomSection from '@/components/CustomSection/CustomSection'
import Faqs from '@/components/Faqs'
import Footer from '@/components/Footer/Footer'
import Header from '@/components/Header'
import { CustomImgIcon } from '@/components/Icons/Icon'
import ImageSection from '@/components/ImageSection/ImageSection'
import Spacing from '@/components/Spacing/Spacing'
import ServicesBannerImage from '@/public/services-banner.jpg'
import { CircleCheck } from 'lucide-react'

export default function page() {
   const training = [
      "Managing Financial Crime Risks in the Financial Service Sector - Best Practices & New Technologies",
      "Financial and Economic Crime Risk (Managing Compliance)",
      "Managing Internal Control of an Organisation",
      "Governance, Risk and Compliance in an Organisation",
      "Combating Insider Dealing and Market Manipulation",
      "Business Ethics and Corporate Governance",
      "Combating Fraud in Government, Business and Civil Society Organisations"
   ];


   return (<>
      <Header />
      <ImageSection image={ServicesBannerImage} backgroundOpacity={0.5}>
         <div className="box full dfb column gap-10 pd-2">
            <div className="text-xxb full text-left color-white bold-700">Financial Crimes</div>
         </div>
      </ImageSection>
      <CustomSection 
         textColor="black" bgColor="#ffffff"
         customSectionConfig={{ title: "Ensuring Security In Financial Transactions", titleSize: "l", type: "version-1", align: "left" }}
      >
         <div className="text-s full pd-05 line-height-15">
            Financial crime ranges from basic theft or fraud committed by ill-intentioned individuals to large-scale operations masterminded by organized criminals with a foot on every continent. These are serious criminal activities whose importance should not be minimized as, over and beyond their social and economic impact, they are often closely linked to violent crime and even terrorism.
         </div>
         <div className="box full dfb align-center gap-10 pd-2">
            <CustomImgIcon url='/assets/fc-image.jpg' size={100} />
            <div className="text-xs full h-full">
               We are all impacted by financial crime which has taken on a whole new dimension with the rapid advancement of digital technology.
            </div>
         </div>
         <div className="text-l bold-700 full pd-05">Main Types of Financial Crime</div>
         <div className="box full dfb column gap-5">
            <div className="text-s full pd-05">Fraud</div>
            <div className="text-s full pd-05">Cyber Crime</div>
            <div className="text-s full pd-05">Money Laundering</div>
            <div className="text-s full pd-05">Terrorist Financing</div>
            <div className="text-s full pd-05">Bribery and Corruption</div>
            <div className="text-s full pd-05">Market Abuse and Insider Dealing</div>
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
