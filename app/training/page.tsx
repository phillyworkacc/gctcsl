'use client'
import Card from '@/components/Card/Card'
import CustomSection from '@/components/CustomSection/CustomSection'
import Footer from '@/components/Footer/Footer'
import Header from '@/components/Header'
import ImageSection from '@/components/ImageSection/ImageSection'
import Spacing from '@/components/Spacing/Spacing'
import TrainingBannerImage from '@/public/training-banner.jpg'

import TrainingCardImage1 from '@/public/training/card-1.jpg'
import TrainingCardImage2 from '@/public/training/card-2.jpg'
import TrainingCardImage3 from '@/public/training/card-3.jpg'
import TrainingCardImage4 from '@/public/training/card-4.jpg'
import TrainingCardImage5 from '@/public/training/card-5.jpg'
import TrainingCardImage6 from '@/public/training/card-6.jpg'
import TrainingCardImage7 from '@/public/training/card-7.jpg'
import TrainingCardImage8 from '@/public/training/card-8.jpg'
import Link from 'next/link'

type TrainingCardProps = {
   number: number;
   title: string;
   subtitle: string;
}

function TrainingCard ({ number, title, subtitle }: TrainingCardProps) {
   const imgs: Record<number, string> = {
      1: TrainingCardImage1.src,
      2: TrainingCardImage2.src,
      3: TrainingCardImage3.src,
      4: TrainingCardImage4.src,
      5: TrainingCardImage5.src,
      6: TrainingCardImage6.src,
      7: TrainingCardImage7.src,
      8: TrainingCardImage8.src
   }
   return <Card
      styles={{ padding: "15px", width: "100%", maxWidth: "385px" }}
   >
      <div className="text-sm grey-4 bold-600 text-right">0{number}</div>
      <div className="box full pd-15">
         <img 
            src={imgs[number]}
            alt="training card image"
            style={{ borderRadius: "10px" }}
         />
      </div>
      <div className="text-ml bold-700 pd-05">{title}</div>
      <div className="text-sm grey-5">{subtitle}</div>
      <Spacing />
   </Card>
}

export default function TrainingPage () {
   const trainingCards = [
      {
         "title": "Oil & Gas Operations",
         "subtitle": "The oil and gas is broken down into three segments: up",
         "href": "/oil-gas-operations"
      },
      {
         "title": "Financial Crimes",
         "subtitle": "Financial crime ranges from basic theft or fraud commi",
         "href": "/financial-crimes"
      },
      {
         "title": "Regulatory Risk Reporting",
         "subtitle": "High-functioning banking systems rely on the timely an",
         "href": "/regulatory-risk-reporting"
      },
      {
         "title": "Governance, Risk and Compliance",
         "subtitle": "Governance describes a set of rules created by executi",
         "href": "/governance-and-compliance"
      },
      {
         "title": "Engineering and ICT Services",
         "subtitle": "Technology is rapidly evolving with the widespread and",
         "href": "/engineering-and-ict-services"
      },
      {
         "title": "Management and Leadership",
         "subtitle": "Our Management and Leadership services are crafted wit",
         "href": "/management-and-leadership"
      },
      {
         "title": "Defence and Space",
         "subtitle": "We deliver cutting-edge military technology solutions",
         "href": "/defence-and-space"
      },
      {
         "title": "Enterprise Risk Management",
         "subtitle": "Elevate your organization's resilience & strategic dec",
         "href": "/enterprise-risk-management"
      }
   ]

   return (<>
      <Header />
      <ImageSection image={TrainingBannerImage} backgroundOpacity={0.5}>
         <div className="box full dfb column gap-10 pd-2">
            <div className="text-xxb full text-left color-white bold-700">Training</div>
         </div>
      </ImageSection>
      <CustomSection 
         textColor="black" bgColor="#efefef"
         customSectionConfig={{ title: "", titleSize: "l", type: "version-1", align: "left" }}
      >
         <div className="box full dfb wrap gap-20">
            {trainingCards.map((tc, index) => (
               <Link key={index} href={`/services/${tc.href}`} className='fit'>
                  <TrainingCard
                     
                     number={index+1}
                     title={tc.title}
                     subtitle={tc.subtitle}
                  />
               </Link>
            ))}
         </div>
      </CustomSection>
      <Footer />  
   </>)
}
