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
      "Strategies for Leadership Excellence in an Organisation",
      "Strategies Leadership Tools for Managers",
      "Leadership: Problem Solving and Decision-Making Strategies",
      "Leadership and Decision-Making Strategies",
      "Negotiating for Results",
      "Inspirational Leadership and Team Building"
   ];

   return (<>
      <Header />
      <ImageSection image={ServicesBannerImage} backgroundOpacity={0.5}>
         <div className="box full dfb column gap-10 pd-2">
            <div className="text-xxb full text-left color-white bold-700">Management and Leadership</div>
         </div>
      </ImageSection>
      <CustomSection 
         textColor="black" bgColor="#ffffff"
         customSectionConfig={{ title: "", titleSize: "l", type: "version-1", align: "left" }}
      >
         <div className="text-s full pd-1 line-height-15">
            At Glencrown Training and Consulting Services Limited (GCTCSL) , we extend our unwavering commitment to excellence through our Leadership and HR services, seamlessly integrating our extensive experience in consulting across the public and commercial sectors. Our firm is recognized globally for its prowess in compliance, management, technology, space and defence management, oil & gas, and risk consulting. By harnessing a unique synergy of public and private sector expertise, we specialize in helping clients tackle intricate challenges, navigate regulatory landscapes, and achieve transformative change.
         </div>
         <div className="text-s full pd-1 line-height-15">
            Our Management and Leadership services are crafted with a focus on transformational change, business resiliency, and technology-driven innovation. We understand that in the contemporary business landscape, effective leadership and human resource strategies are pivotal for sustainable growth. Whether you're facing workforce challenges, aiming for leadership development, or seeking HR solutions aligned with your organizational objectives, our comprehensive suite of advisory, consulting, and digital services offers scalable and innovative solutions.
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
