"use client"
import CustomSection from '@/components/CustomSection/CustomSection'
import Faqs from '@/components/Faqs'
import Footer from '@/components/Footer/Footer'
import Header from '@/components/Header'
import ImageSection from '@/components/ImageSection/ImageSection'
import Spacing from '@/components/Spacing/Spacing'
import ServicesBannerImage from '@/public/services-banner.jpg'

export default function page() {

   return (<>
      <Header />
      <ImageSection image={ServicesBannerImage} backgroundOpacity={0.5}>
         <div className="box full dfb column gap-10 pd-2">
            <div className="text-xxb full text-left color-white bold-700">Enterprise Risk Management</div>
         </div>
      </ImageSection>
      <CustomSection 
         textColor="black" bgColor="#ffffff"
         customSectionConfig={{ title: "", titleSize: "l", type: "version-1", align: "left" }}
      >
         <div className="text-s full pd-1 line-height-15">
            Elevate your organization's resilience and strategic decision-making with our comprehensive Enterprise Risk Management (ERM) service. In today's dynamic business landscape, uncertainties abound, and proactive risk management is paramount. Our ERM solution goes beyond traditional risk assessment, offering a strategic and integrated approach to identify, assess, and mitigate risks across all facets of your organization.
         </div>
         <div className="text-s full pd-1 line-height-15">
            From operational challenges to compliance considerations and strategic uncertainties, our service provides a robust framework to safeguard your objectives and enhance overall business performance.
         </div>
         <Spacing />
      </CustomSection>
      <Faqs />
      <Footer />  
   </>)
}
