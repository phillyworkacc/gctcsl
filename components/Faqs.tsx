"use client"
import Card from "./Card/Card"
import CustomSection from "./CustomSection/CustomSection"

export default function Faqs() {
   const faqCardStyles: React.CSSProperties = {
      padding: "20px 25px"
   }

   const faqQuestions = [
      {
         question: "Oil & Gas Operations",
         answer: "Glencrown training and consulting limited offer assistance and initiative to our clients in the Oil and Gas Sector by focusing on exploration, data acquisition, development, drilling, production, gathering, refining, distribution and transportation. As well as Oil and Gas Security and Risk Assessment."
      },
      {
         question: "Financial Crimes",
         answer: "We are all impacted by financial crime which has taken on a whole new dimension with the rapid advancement of digital technology. At Glencrown training and consulting limited we help ensuring Security In Financial Transactions and offer training on managing Financial Crime Risks in the Financial Service Sector."
      },
      {
         question: "Regulatory Risk Reporting",
         answer: "Regulatory reporting is a critical activity for financial institutions and requires a concerted effort from risk, finance, and IT."
      },
      {
         question: "Governance, Risk and Compliance",
         answer: "Governance describes a set of rules created by executives and the board of directors in order to set the ethical tone for their company. While compliance describes policies that are not are not optional, they represent requirements that your organization must meet in order to stay within the bounds of the law."
      },
      {
         question: "Defence and Space",
         answer: "Militaries protect and defend nations, their people, territories and allies. Various systems and technologies underpin the capabilities required to achieve this objective across the five military domains. The space and cyber domains are encompassing of the maritime, air and land domains and critical capabilities are required to effectively support military operations successfully."
      }
   ]

   return (
      <CustomSection 
         textColor="black" bgColor="accent-color-10"
         customSectionConfig={{
            title: "", titleSize: "l", type: "version-1", align: "left"
         }}
      >
         <div className="text-xxxl bold-700 full">Frequently Asked Questions</div>
         <div className="box full dfb gap-10 wrap mt-2">
            {faqQuestions.map((faqQuestion, index) => (
               <Card styles={faqCardStyles} key={index}>
                  <div className="text-m bold-500 full">{faqQuestion.question}</div>
                  <div className="text-xs pd-1 grey-5 full line-height-14">{faqQuestion.answer}</div>
               </Card>
            ))}
         </div>
      </CustomSection>
   )
}
