"use client";

import { useState } from "react";
import Hero from "@/components/Hero";
import GenerateForm from "@/components/GenerateForm";
import OutputPanel from "@/components/OutputPanel";
import HowItWorks from "@/components/HowItWorks";
import ExampleTransformation from "@/components/Example";
import Footer from "@/components/Footer";

export default function Home() {
  const [result, setResult] = useState({
    subject: "",
    email: "",
  });

  return (
    <>
      <Hero />

      <GenerateForm setResult={setResult} />

      <OutputPanel
        subject={result.subject}
        email={result.email}
      />

      <HowItWorks />
      <ExampleTransformation />
      <Footer />
    </>
  );
}