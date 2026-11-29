"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Button,
} from "@relume_io/relume-ui";
import React from "react";

export function Faq1() {
  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container max-w-lg">
        <div className="rb-12 mb-12 text-center md:mb-18 lg:mb-20">
          <h2 className="rb-5 mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
            FAQs
          </h2>
          <p className="md:text-md">
            Discover answers to your most pressing questions about our design
            process and services.
          </p>
        </div>
        <Accordion type="multiple">
          <AccordionItem value="item-0">
            <AccordionTrigger className="md:py-5 md:text-md">
              What is UI/UX design?
            </AccordionTrigger>
            <AccordionContent className="md:pb-6">
              UI/UX design focuses on creating user-friendly interfaces and
              enhancing user experiences. It involves understanding user needs
              and behaviors to design intuitive products. This process ensures
              that the final design is both functional and aesthetically
              pleasing.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-1">
            <AccordionTrigger className="md:py-5 md:text-md">
              How long does it take?
            </AccordionTrigger>
            <AccordionContent className="md:pb-6">
              The timeline for a design project varies based on complexity and
              scope. Typically, initial concepts can take a few weeks, while
              complete designs may take several months. We strive to communicate
              timelines clearly throughout the process.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger className="md:py-5 md:text-md">
              What services do you offer?
            </AccordionTrigger>
            <AccordionContent className="md:pb-6">
              We offer a range of services including user research, wireframing,
              prototyping, and visual design. Our goal is to create designs that
              not only look great but also solve real user problems. Each
              service is tailored to meet your specific needs.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger className="md:py-5 md:text-md">
              How do you charge?
            </AccordionTrigger>
            <AccordionContent className="md:pb-6">
              Our pricing model is flexible and can be based on project scope or
              hourly rates. We provide transparent quotes before starting any
              project. This ensures you understand the costs involved and can
              budget accordingly.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-4">
            <AccordionTrigger className="md:py-5 md:text-md">
              Can I see examples?
            </AccordionTrigger>
            <AccordionContent className="md:pb-6">
              Absolutely! We have a portfolio showcasing our previous work. This
              allows you to see our design style and the results we've achieved
              for other clients. Feel free to explore our examples for
              inspiration.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        <div className="mx-auto mt-12 max-w-md text-center md:mt-18 lg:mt-20">
          <h4 className="mb-3 text-2xl font-bold md:mb-4 md:text-3xl md:leading-[1.3] lg:text-4xl">
            Still have questions?
          </h4>
          <p className="md:text-md">
            We're here to help you with any inquiries.
          </p>
          <div className="mt-6 md:mt-8">
            <Button title="Contact" variant="secondary">
              Contact
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
