'use client'
import Link from "next/link";
import { Logo } from "../Icons/Icon";
import { websiteConfig } from "@/app/page";

export default function Footer () {
   const { accentColor, name } = websiteConfig;
   return (
      <section 
         className="footer"
         style={{ backgroundColor: `${accentColor}4d`, color: "black" }}
      >
         <div className="page-container">
            <div className="box full dfb column gap-10">
               <Logo size={60} />
               <div className="text-m pd-2 bold-500 full">
                  &copy; {new Date().getFullYear()} Copyright {name}
               </div>
               <div className="box full pd-05">
                  <div className="horizontal-convertible gap-10">
                     <div className="box full dfb column gap-10">
                        <div className="text-s bold-700">Company</div>
                        <Link href='/' className="text-xs fit"><div className="text-xs fit visible-link">Home</div></Link>
                        <Link href='/gallery' className="text-xs fit"><div className="text-xs fit visible-link">Gallery</div></Link>
                        <Link href='/contact' className="text-xs fit"><div className="text-xs fit visible-link">Contact</div></Link>
                        <Link href='/review-us' className="text-xs fit"><div className="text-xs fit visible-link">Review Us</div></Link>
                     </div>
                     <div className="box full dfb column gap-10">
                        <div className="text-s bold-700">Do you have any questions ?</div>
                        <div className="text-s bold-700">Call us</div>
                        <Link href='tel:+442080950642' className="text-xs fit">
                           <button className="xs pd-1 pdx-15 whitespace-nowrap outline-accent-color bold-600">+44 2080 950642</button>
                        </Link>
                        <Link href='tel:+442080950642' className="text-xs fit">
                           <button className="xs pd-1 pdx-15 whitespace-nowrap outline-accent-color bold-600">+44 7846 752866</button>
                        </Link>
                        <Link href='tel:+442080950642' className="text-xs fit">
                           <button className="xs pd-1 pdx-15 whitespace-nowrap outline-accent-color bold-600">+234 7025 087144</button>
                        </Link>
                        <Link href='tel:+442080950642' className="text-xs fit">
                           <button className="xs pd-1 pdx-15 whitespace-nowrap outline-accent-color bold-600">+234 9080 036453</button>
                        </Link>
                        <div className="text-s bold-700 mt-1">Visit us</div>
                        <Link href='https://maps.app.goo.gl/PAxkX8GT9quGC3gw8' target="_blank" className="text-xs fit">
                           <div className="text-xs fit visible-link">
                              <b>{"Operation Address".toUpperCase()}:</b> 1st Floor, North Westgate House, Harlow, Essex, England, CM20 1YS
                           </div>
                        </Link>
                        <Link href='https://maps.app.goo.gl/iypnNbMr7zbjDBDg7' target="_blank" className="text-xs fit">
                           <div className="text-xs fit visible-link">
                              Greenlaw Works, 6 Greenlaw Way, Suite 1.05, Newton Mearns. G77 6EF.
                           </div>
                        </Link>
                        <Link href='https://maps.app.goo.gl/TG5rFPSH4dUys3hm6' target="_blank" className="text-xs fit">
                           <div className="text-xs fit visible-link">
                              95 Mortimer Street, London, England, W1W 7GB
                           </div>
                        </Link>
                        <Link href='https://maps.app.goo.gl/1jStQZeaPRDwe5Ta7' target="_blank" className="text-xs fit">
                           <div className="text-xs fit visible-link">
                              AACSL House: 5/7 Isheri Road, Berger, Lagos, Nigeria.
                           </div>
                        </Link>
                        <div className="text-s bold-700 mt-1">Mail us</div>
                        <Link href={`mailto:${websiteConfig.email}`} target="_blank" className="text-xs fit">
                           <div className="text-xs fit visible-link">{websiteConfig.email}</div>
                        </Link>
                     </div>
                     <div className="box full dfb column gap-10">
                        <div className="text-s bold-700">Services</div>
                        {websiteConfig.services.map(service => (
                           <Link key={service.href} href={service.href} className="text-xs fit">
                              <div className="text-xs fit visible-link">{service.name}</div>
                           </Link>
                        ))}
                     </div>
                  </div>
               </div>
               <div className="box full dfb align-center gap-20 wrap pd-15 mt-1">
                  <Link href='/privacy-policy' className="text-s fit">
                     <div className="text-xs fit visible-link">Privacy Policy</div>
                  </Link>
                  <Link href='/terms' className="text-s fit">
                     <div className="text-xs fit visible-link">Terms and Conditions</div>
                  </Link>
               </div>
            </div>
         </div>
      </section>
   )
}
