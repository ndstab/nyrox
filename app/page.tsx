import Nav from "./components/Nav";
import Hero from "./components/Hero";
import StatementBand from "./components/StatementBand";
import WhatWeTrain from "./components/WhatWeTrain";
import WorldModels from "./components/WorldModels";
import Stack from "./components/Stack";
import Offerings from "./components/Offerings";
import Hardware from "./components/Hardware";
import Cta from "./components/Cta";
import Footer from "./components/Footer";
import RevealOnScroll from "./components/RevealOnScroll";

export default function Page() {
  return (
    <main className="relative">
      <Nav />
      <Hero />

      <StatementBand
        eyebrow="Our mission"
        heading="Give every robot a model of the world"
        body="A robot that can predict what happens next can plan, recover, and generalise past the demo it was shown. We train the policies and world models that make that possible, and the data engine that feeds them."
      />

      <WhatWeTrain />

      <StatementBand
        eyebrow="The problem"
        heading="Most robots still run hand-coded motion. Every new part, new cell, or new lighting condition costs an engineer and a week."
        body="Policies trained on one task in one lab fall over the moment the world changes. Scaling robots means scaling what the model has seen, and what it can imagine."
      />

      <WorldModels />
      <Stack />
      <Offerings />

      <StatementBand
        eyebrow="The solution"
        heading="World models are the compiler for robotics"
        body="Write the task once in language and demonstration. Let the model simulate the outcome, score it, and act. The same loop runs in training, in evaluation, and on the robot."
      />

      <Hardware />
      <Cta />
      <Footer />
      <RevealOnScroll />
    </main>
  );
}
