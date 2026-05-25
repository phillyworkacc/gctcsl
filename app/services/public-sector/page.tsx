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
      "Public Sector Financial Management",
      "Public Sector Procurement",
      "Public Governance and Accountability",
      "Materials Procurement, Management and Control",
      "Supply Chain Maximization and Management",
      "Anti-bribery and Corruption Risk in Public Sector",
      "Anti-corruption and Corporate Governance"
   ];


   return (<>
      <Header />
      <ImageSection image={ServicesBannerImage} backgroundOpacity={0.5}>
         <div className="box full dfb column gap-10 pd-2">
            <div className="text-xxb full text-left color-white bold-700">Public Sector</div>
         </div>
      </ImageSection>
      <CustomSection 
         textColor="black" bgColor="#ffffff"
         customSectionConfig={{ title: "", titleSize: "l", type: "version-1", align: "left" }}
      >
         <div className="text-s full pd-1 line-height-15">
            The oil and gas is broken down into three segments: upstream, midstream, and downstream. Upstream, find reservoirs and drill oil and gas wells.
         </div>
         <div className="text-s full pd-1 line-height-15">
            Midstream Organizations are responsible for transportation from the wells to refineries Downstream Organizations are responsible for refining and the sale of the finished products.
         </div>
         <div className="text-s full pd-1 line-height-15">
            Organizations involved in energy extraction must protect a complex infrastructure in remote locations, both on land and offshore by Integrated cybersecurity and secure networking.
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
