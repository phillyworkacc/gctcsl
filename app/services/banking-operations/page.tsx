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
            <div className="text-xxb full text-left color-white bold-700">Banking Operations</div>
         </div>
      </ImageSection>
      <CustomSection 
         textColor="black" bgColor="#ffffff"
         customSectionConfig={{ title: "Banking With Ease and Security", titleSize: "l", type: "version-1", align: "left" }}
      >
         <div className="text-s full pd-1 line-height-15">
            Banking operations involve the practices and procedures that a bank uses to ensure that customers' transactions are completed accurately and appropriately. For example, if a customer wishes to purchase stock shares, the bank ensures that the money and the stock are ready to be traded.
         </div>
         <div className="text-s full pd-1 line-height-15">
            The bank will oversee the actual transfer of the stock and funds, and it will ensure that any reporting requirements regarding the transaction are recorded. Throughout the process, the bank focuses on protecting its clientele and looking for any potential threats to the client's finances.
         </div>
         <Spacing />
         <div className="text-xxl bold-700 full pd-05">Categories of Banking Operations</div>         
         <div className="box full dfb column gap-5">
            <div className="text-s full pd-05">Retail Banking</div>
            <div className="text-s full pd-05">Business Banking</div>
            <div className="text-s full pd-05">Private Banking</div>
            <div className="text-s full pd-05">Investment Banking</div>
         </div>
      </CustomSection>
      <Faqs />
      <Footer />  
   </>)
}
