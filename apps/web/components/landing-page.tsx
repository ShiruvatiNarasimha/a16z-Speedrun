import { AgentViewProvider, type View } from "./agent-view/agent-view-context";
import { AgentViewSwitch } from "./agent-view/agent-view-switch";
import { Announcement } from "./sections/00-announcement";
import { Nav } from "./sections/01-nav";
import { Hero } from "./sections/02-hero";
import { Agents } from "./sections/03-agents";
import { Shift } from "./sections/04-shift";
import { Problem } from "./sections/05-problem";
import { Insight } from "./sections/06-insight";
import { How } from "./sections/07-how";
import { Product } from "./sections/08-product";
import { Report } from "./sections/09-report";
import { Install } from "./sections/10-install";
import { WhyNow } from "./sections/11-why-now";
import { ForTeams } from "./sections/12-for-teams";
import { Trust } from "./sections/13-trust";
import { Pricing } from "./sections/14-pricing";
import { Manifesto } from "./sections/15-manifesto";
import { Faq } from "./sections/16-faq";
import { GetReport } from "./sections/17-get-report";
import { Footer } from "./sections/18-footer";

/** The whole page. "/" starts in the human view; "/agent-view" (shared ?view=agent links) in Agent View. */
export function LandingPage({ initialView }: { initialView: View }) {
  return (
    <AgentViewProvider initialView={initialView}>
      <div id="top">
        <Announcement />
        <Nav />
        <AgentViewSwitch>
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
        </AgentViewSwitch>
      </div>
    </AgentViewProvider>
  );
}
