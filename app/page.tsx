import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { WhyChooseUs } from "@/components/why-choose-us"
import { Academics } from "@/components/academics"
import { CampusLife } from "@/components/campus-life"
import { Testimonials } from "@/components/testimonials"
import { AdmissionProcess } from "@/components/admission-process"
import { ContactAdmissions } from "@/components/contact"
import { Footer } from "@/components/footer"
import PrincipalMessage from "@/components/Principalmessage";
import { StickyApplyButton } from "@/components/sticky-apply-button"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <Testimonials />
      <WhyChooseUs />
      <PrincipalMessage/>
      <Academics />
      <CampusLife />
      
      <AdmissionProcess />
      <ContactAdmissions />
      <Footer />
      <StickyApplyButton />
      <WhatsAppButton />
    </main>
  )
}
