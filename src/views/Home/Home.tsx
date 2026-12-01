import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { softwareSchema } from "@/utils/structuredData";
import { Audiences, Channels, Features, FinalCta, Hero, Inbox, Pricing, Publishing, Security } from "./components";

/** Marketing home page. */
export default function Home() {
  return (
    <>
      <JsonLd data={softwareSchema} />
      <Header />
      <main id="main">
        <Hero />
        <Channels />
        <Publishing />
        <Inbox />
        <Features />
        <Security />
        <Audiences />
        <Pricing />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
