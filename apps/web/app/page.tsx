import { Announcement } from "@/components/sections/00-announcement";
import { Nav } from "@/components/sections/01-nav";
import { Hero } from "@/components/sections/02-hero";
import { Agents } from "@/components/sections/03-agents";
import { Shift } from "@/components/sections/04-shift";
import { Problem } from "@/components/sections/05-problem";
import { Insight } from "@/components/sections/06-insight";
import { How } from "@/components/sections/07-how";
import { Product } from "@/components/sections/08-product";
import { Report } from "@/components/sections/09-report";
import { Install } from "@/components/sections/10-install";
import { WhyNow } from "@/components/sections/11-why-now";
import { ForTeams } from "@/components/sections/12-for-teams";
import { Trust } from "@/components/sections/13-trust";
import { Pricing } from "@/components/sections/14-pricing";
import { Manifesto } from "@/components/sections/15-manifesto";
import { Faq } from "@/components/sections/16-faq";
import { GetReport } from "@/components/sections/17-get-report";
import { Footer } from "@/components/sections/18-footer";

export default function Home() {
  return (
    <div id="top">
      <Announcement />
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Agents />
        {/* Hidden until real logos or quotes arrive with written permission. See SOCIAL_PROOF in content/placeholders.ts. */}
        {/* <SocialProof /> */}
        <Shift />
        <Problem />
        <Insight />
        <How />
        <Product />
        <Report />
        <Install />
        <WhyNow />
        <ForTeams />
        <Trust />
        <Pricing />
        <Manifesto />
        <Faq />
        <GetReport />
      </main>
      <Footer />
    </div>
  );
}
