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
   return (<>
      <Header />
      <ImageSection image={ServicesBannerImage} backgroundOpacity={0.5}>
         <div className="box full dfb column gap-10 pd-2">
            <div className="text-xxb full text-left color-white bold-700">Oil & Gas Operations</div>
         </div>
      </ImageSection>
      <CustomSection 
         textColor="black" bgColor="#ffffff"
         customSectionConfig={{ title: "", titleSize: "l", type: "version-1", align: "left" }}
      >
         <div className="text-s full pd-05 line-height-15">
            The oil and gas is broken down into three segments: upstream, midstream, and downstream. Upstream, find reservoirs and drill oil and gas wells.
         </div>
         <div className="text-s full pd-05 line-height-15">
            Midstream Organizations are responsible for transportation from the wells to refineries Downstream Organizations are responsible for refining and the sale of the finished products.
         </div>
         <div className="text-s full pd-05 line-height-15">
            Organizations involved in energy extraction must protect a complex infrastructure in remote locations, both on land and offshore by Integrated cybersecurity and secure networking
         </div>
         <div className="text-s full pd-05 line-height-15">
            Training in this segment includes refining processes, ensuring the safe and efficient distribution of products like gasoline and diesel. Oil spill response training is also integrated into downstream operations, focusing on spill prevention and emergency response at refineries.
         </div>
         <Spacing />
         <div className="text-xxl bold-700 full pd-05">Training</div>
         <div className="box full dfb column gap-5 pd-1">
            <div className='text-s full dfb gap-5 pd-1'><CircleCheck size={18} /> Oil and Gas Reservoir Management</div>
            <div className='text-s full dfb gap-5 pd-1'><CircleCheck size={18} /> Oil Spillage Response</div>
            <div className='text-s full dfb gap-5 pd-1'><CircleCheck size={18} /> HSE Audit and Hazard Management in Oil and Gas Exploration and Production Operations</div>
            <div className='text-s full dfb gap-5 pd-1'><CircleCheck size={18} /> Clustered Oil &amp; Gas Fields: Directional and Multilateral Drilling</div>
            <div className='text-s full dfb gap-5 pd-1'><CircleCheck size={18} /> Essentials of Oil and Gas Production Technology</div>
            <div className='text-s full dfb gap-5 pd-1'><CircleCheck size={18} /> Oil and Gas Security and Risk Assessment</div>
            <div className='text-s full dfb gap-5 pd-1'><CircleCheck size={18} /> Gas Oil and Gas Project Management</div>
            <div className='text-s full dfb gap-5 pd-1'><CircleCheck size={18} /> Subsea Technology and Pipeline Management</div>
            <div className='text-s full dfb gap-5 pd-1'><CircleCheck size={18} /> Gas and Liquid Chromatography and Troubleshooting</div>
            <div className='text-s full dfb gap-5 pd-1'><CircleCheck size={18} /> Applied Gas Chromatography</div>
            <div className='text-s full dfb gap-5 pd-1'><CircleCheck size={18} /> Essentials of Petroleum Technology</div>
            <div className='text-s full dfb gap-5 pd-1'><CircleCheck size={18} /> Oil and Gas Process Safety Engineering and Management</div>
            <div className='text-s full dfb gap-5 pd-1'><CircleCheck size={18} /> Crude Oil Vessels – Managing Accounts and Reconciliation</div>
            <div className='text-s full dfb gap-5 pd-1'><CircleCheck size={18} /> Essentials of Oil and Gas Business</div>
            <div className='text-s full dfb gap-5 pd-1'><CircleCheck size={18} /> Oil and Gas Business - Legal and Taxation Perspective</div>
            <div className='text-s full dfb gap-5 pd-1'><CircleCheck size={18} /> Corrosion Control in Oil and Gas Exploration Industry</div>
            <div className='text-s full dfb gap-5 pd-1'><CircleCheck size={18} /> Refinery Process Yields Optimisation</div>
            <div className='text-s full dfb gap-5 pd-1'><CircleCheck size={18} /> Managing Project Risks in the Oil and Gas Sector</div>
            <div className='text-s full dfb gap-5 pd-1'><CircleCheck size={18} /> Process Plant Optimisation, Revamping and Debottlenecking</div>
         </div>
      </CustomSection>
      <Faqs />
      <Footer />  
   </>)
}
