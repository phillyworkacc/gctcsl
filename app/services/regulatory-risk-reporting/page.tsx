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
            <div className="text-xxb full text-left color-white bold-700">Regulatory Risk Reporting</div>
         </div>
      </ImageSection>
      <CustomSection 
         textColor="black" bgColor="#ffffff"
         customSectionConfig={{ title: "Improving Financial Services By Technology", titleSize: "l", type: "version-1", align: "left" }}
      >
         <div className="text-s full pd-05 line-height-15" style={{ color: "red" }}>
            High-functioning banking systems rely on the timely and accurate filing of report data. The data collected from these regulatory reports facilitates early identification of problems that can threaten the safety and soundness of institutions and ensures timely implementation of legal corrective actions.
         </div>
         <div className="text-s full pd-05 line-height-15" style={{ color: "red" }}>
            Regulatory reporting is a critical activity for financial institutions and requires a concerted effort from risk, finance, and IT. Many financial organizations have expressed frustration with the high level of redundancy, dependence on manual processes, and opacity of their regulatory reporting processes.
         </div>
         <div className="text-s full pd-05 line-height-15" style={{ color: "red" }}>
            Automation and technology-enabled data management are critical elements of an agile, robust reporting function that will allow financial services companies to be more proactive as new requirements arise.
         </div>
         <Spacing />
      </CustomSection>
      <Faqs />
      <Footer />  
   </>)
}
