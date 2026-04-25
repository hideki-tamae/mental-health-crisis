import Head from "next/head";
import Header from "../components/Header";
import Section1Problem from "../components/Section1Problem";
import Section2Causes from "../components/Section2Causes";
import Section3WhyNoChange from "../components/Section3WhyNoChange";
import SectionEvidence from "../components/SectionEvidence";
import Section4Solution from "../components/Section4Solution";
import Section5TrueReason from "../components/Section5TrueReason";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Head>
        <title>Mental Health Crisis | The Next Evolution</title>
        <meta name="description" content="A comprehensive analysis and solution proposal for the modern mental health crisis." />
      </Head>
      <main className="min-h-screen bg-slate-950 text-slate-50 overflow-x-hidden pt-12 sm:pt-0">
        <Header />
        <Section1Problem />
        <Section2Causes />
        <Section3WhyNoChange />
        <SectionEvidence />
        <Section4Solution />
        <Section5TrueReason />
        <Footer />
      </main>
    </>
  );
}
