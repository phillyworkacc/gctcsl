'use client'
import Card from '@/components/Card/Card'
import CustomSection from '@/components/CustomSection/CustomSection'
import Footer from '@/components/Footer/Footer'
import Header from '@/components/Header'
import ImageSection from '@/components/ImageSection/ImageSection'
import ServicesBannerImage from '@/public/services-banner.jpg'
import Spacing from '@/components/Spacing/Spacing'
import Link from 'next/link'

import ServiceCardImage1 from '@/public/services/risk-management.jpg'
import ServiceCardImage2 from '@/public/services/defense-space.jpg'
import ServiceCardImage3 from '@/public/services/bank-ops.jpg'
import ServiceCardImage4 from '@/public/services/public-sector.jpg'
import ServiceCardImage5 from '@/public/services/management-leadership.jpg'
import ServiceCardImage6 from '@/public/services/engineering-ict-services.jpg'
import ServiceCardImage7 from '@/public/services/governance-risk-comp.jpg'
import ServiceCardImage8 from '@/public/services/regulatory-risk.jpg'
import ServiceCardImage9 from '@/public/services/financial-crimes.jpg'
import { websiteConfig } from '../page'

type ServiceCardProps = {
   number: number;
   title: string;
   subtitle: string;
   hrefLink: string;
}

function ServiceCard ({ number, title, subtitle, hrefLink }: ServiceCardProps) {
   const imgs: Record<number, string> = {
      1: ServiceCardImage1.src,
      2: ServiceCardImage2.src,
      3: ServiceCardImage3.src,
      4: ServiceCardImage4.src,
      5: ServiceCardImage5.src,
      6: ServiceCardImage6.src,
      7: ServiceCardImage7.src,
      8: ServiceCardImage8.src,
      9: ServiceCardImage9.src
   }
   return <Card
      styles={{ padding: "15px", width: "100%", maxWidth: "385px" }}
   >
      <div className="box full pd-15">
         <img 
            src={imgs[number]}
            alt="training card image"
            style={{ borderRadius: "10px" }}
            height={200}
         />
      </div>
      <div className="text-ml bold-700 pd-05">{title}</div>
      <div className="text-sm grey-5">{subtitle}</div>
      <div className="box pd-1">
         <Link 
            href={hrefLink}
            className='text-s fit visible-link accent-color'   
         >Read More</Link>
      </div>
      <Spacing />
   </Card>
}

export default function ServicePage () {

   return (<>
      <Header />
      <ImageSection image={ServicesBannerImage} backgroundOpacity={0.5}>
         <div className="box full dfb column gap-10 pd-2">
            <div className="text-xxb full text-left color-white bold-700">Services</div>
         </div>
      </ImageSection>
      <CustomSection 
         textColor="black" bgColor="#efefef"
         customSectionConfig={{ title: "", titleSize: "l", type: "version-1", align: "left" }}
      >
         <div className="box full dfb wrap gap-20">
            {websiteConfig.services.map((sc, index) => (
               <ServiceCard
                  key={index}
                  number={index+1}
                  title={sc.name?.toString()!}
                  subtitle={sc.description?.toString()!}
                  hrefLink={sc.href}
               />
            ))}
         </div>
      </CustomSection>
      <Footer />  
   </>)
}
