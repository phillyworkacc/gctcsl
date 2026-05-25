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
            <div className="text-xxb full text-left color-white bold-700">Defence and Space</div>
         </div>
      </ImageSection>
      <CustomSection 
         textColor="black" bgColor="#ffffff"
         customSectionConfig={{ title: "", titleSize: "l", type: "version-1", align: "left" }}
      >
         <div className="text-s full pd-05 line-height-15">
            Militaries protect and defend nations, their people, territories and allies. Various systems and technologies underpin the capabilities required to achieve this objective across the five military domains. The space and cyber domains are encompassing of the maritime, air and land domains and critical capabilities are required to effectively support military operations successfully.
         </div>
         <Spacing />
         <div className="text-xxl bold-700 full pd-05">Cutting-Edge Technology</div>
         <div className="text-s full pd-05 line-height-15">
            We deliver cutting-edge military technology solutions and space capabilities for defence and civilian applications. <br />
            These include:
         </div>
         <div className="box full dfb column gap-5 pd-1">
            <div className='text-s full dfb gap-5 pd-1'><CircleCheck size={18} /> Unmanned Aerial Vehicles Solutions (Systems or Subsystems)</div>
            <div className='text-s full dfb gap-5 pd-1'><CircleCheck size={18} /> Wireless Systems</div>
            <div className='text-s full dfb gap-5 pd-1'><CircleCheck size={18} /> Data Management and Operating Centre Infrastructure</div>
            <div className='text-s full dfb gap-5 pd-1'><CircleCheck size={18} /> CIS, Power Systems and Control Systems Solutions</div>
            <div className='text-s full dfb gap-5 pd-1'><CircleCheck size={18} /> Subsystem Design and Development</div>
            <div className='text-s full dfb gap-5 pd-1'><CircleCheck size={18} /> Payload Design and Development</div>
            <div className='text-s full dfb gap-5 pd-1'><CircleCheck size={18} /> MILSATCOM and COMSATCOM (Wideband and Narrowband)</div>
            <div className='text-s full dfb gap-5 pd-1'><CircleCheck size={18} /> Geospatial Intelligence and EO Applications for ISR and Sustainability</div>
            <div className='text-s full dfb gap-5 pd-1'><CircleCheck size={18} /> PNT (Military and Civilian) Applications</div>
            <div className='text-s full dfb gap-5 pd-1'><CircleCheck size={18} /> Ground Segment STTC, User Segment, Earth Stations and Operations Centres</div>
            <div className='text-s full dfb gap-5 pd-1'><CircleCheck size={18} /> Space Research and Development</div>
            <div className='text-s full dfb gap-5 pd-1'><CircleCheck size={18} /> Modelling and Simulation (M&S) and Data Analytics</div>
            <div className='text-s full dfb gap-5 pd-1'><CircleCheck size={18} /> Military Technology Development</div>
            <div className='text-s full dfb gap-5 pd-1'><CircleCheck size={18} /> Training and Development</div>
         </div>
         <div className="text-s full pd-05 line-height-15">
            And many more depending on user requirements
         </div>
      </CustomSection>
      <Faqs />
      <Footer />  
   </>)
}
