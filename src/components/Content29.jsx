"use client";

import React from "react";

function Button({ title, className, children }) {
  return (
    <button className={className}>
      {children || title}
    </button>
  );
}

export function Content29() {
  return (
    <section id="relume" className="px-[5%] py-4 md:py-4 lg:py-4">
      <div className="container">
        <div className="mx-auto max-w-lg">
          <div className="prose mb-12 md:prose-md lg:prose-lg md:mb-20">
            <p classname = "font-calibre-regular">
            I’m Victor, a product designer with a statistical edge, currently seeking new opportunities to solve complex problems through human-centered design.
            </p>
            <p classname = "font-calibre-regular">
            My most recent role was at Sprinklr, where I spent four years leading design for core products like Social Media Engagement, Social Advertising, Care Support, and Analytics. I collaborated with global brands to unify their social marketing ecosystems, balancing business objectives, technical constraints, and user needs. My background in statistics informs my approach—I thrive on data-driven insights to craft intuitive solutions that scale.
            </p>
            <h6 classname = "font-calibre-regular">
            I hold a degree in Statistics from Symbiosis Institute of Design, India, where I merged analytical rigor with creative problem-solving. My thesis, developed in partnership with Microsoft R&D Hyderabad, applied statistical models to optimize user workflows—a project that solidified my passion for bridging numbers and narratives in design.
            </h6>
            <p classname = "font-calibre-regular">
            Growing up across seven states in India taught me adaptability and the value of diverse perspectives. I channel this into my work, creating inclusive experiences that resonate across cultures. When I’m not designing, you’ll find me dissecting Bollywood movies for storytelling inspiration or hunting down Seattle’s best eateries (my nose never steers me wrong).
            </p>
            <blockquote>
              "Ipsum sit mattis nulla quam nulla. Gravida id gravida ac enim
              mauris id. Non pellentesque congue eget consectetur turpis.
              Sapien, dictum molestie sem tempor. Diam elit, orci, tincidunt
              aenean tempus."
            </blockquote>
            <p classname = "font-calibre-regular">
              Tristique odio senectus nam posuere ornare leo metus, ultricies.
              Blandit duis ultricies vulputate morbi feugiat cras placerat elit.
              Aliquam tellus lorem sed ac. Montes, sed mattis pellentesque
              suscipit accumsan. Cursus viverra aenean magna risus elementum
              faucibus molestie pellentesque. Arcu ultricies sed mauris
              vestibulum.
            </p>
            <h4>Conclusion</h4>
            <p classname = "font-calibre-regular">
              Morbi sed imperdiet in ipsum, adipiscing elit dui lectus. Tellus
              id scelerisque est ultricies ultricies. Duis est sit sed leo nisl,
              blandit elit sagittis. Quisque tristique consequat quam sed. Nisl
              at scelerisque amet nulla purus habitasse.
            </p>
            <p classname = "font-calibre-regular">
              Nunc sed faucibus bibendum feugiat sed interdum. Ipsum egestas
              condimentum mi massa. In tincidunt pharetra consectetur sed duis
              facilisis metus. Etiam egestas in nec sed et. Quis lobortis at sit
              dictum eget nibh tortor commodo cursus.
            </p>
            <p classname = "font-calibre-regular">
              Odio felis sagittis, morbi feugiat tortor vitae feugiat fusce
              aliquet. Nam elementum urna nisi aliquet erat dolor enim. Ornare
              id morbi eget ipsum. Aliquam senectus neque ut id eget consectetur
              dictum. Donec posuere pharetra odio consequat scelerisque et, nunc
              tortor.Nulla adipiscing erat a erat. Condimentum lorem posuere
              gravida enim posuere cursus diam.
            </p>
          </div>
          <div className="flex">
            <Button
              title="Contact Me"
              className="text-[#4b5563] font-calibre-regular text-[18px] px-16 py-2 rounded-[4px] border border-[#1e857d] bg-transparent hover:bg-[#f0f0f0] transition-colors text-center"
            >
              Resume
            </Button>
          </div>
          
        </div>
      </div>
    </section>
  );
}


