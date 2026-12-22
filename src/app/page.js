import React from "react";
import Hero from "@/components/Hero";
import StudentTools from "@/components/StudentTools";
import NptelUpdates from "@/components/NptelUpdates";
import TrustMarquee from "@/components/TrustMarquee";
import SampleCertificate from "@/components/SampleCertificate";
import Why from "@/components/Why";
import BranchesStreams from "@/components/BranchesStreams";
import FeaturedSpotlight from "@/components/FeaturedSpotlight";
import UniversityCornerBanner from "@/components/UniversityCornerBanner";
import How from "@/components/How";
import DashboardPreview from "@/components/DashboardPreview";
import Testimonials from "@/components/Testimonials";
import Question from "@/components/Question";

const page = () => {
  return (
    <>
      <Hero />
      <StudentTools />
      <NptelUpdates />
      <TrustMarquee />
      <SampleCertificate />
      <Why />
      <BranchesStreams />
      <FeaturedSpotlight />
      <UniversityCornerBanner />
      <How />
      <DashboardPreview />
      <Testimonials />
      <Question />
    </>
  );
};

export default page;
