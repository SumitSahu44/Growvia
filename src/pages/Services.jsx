import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiArrowUpRight, FiCheckCircle } from 'react-icons/fi';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    id: "01",
    title: "Google Ads",
    desc: "We build Google Ads accounts that are structured for scalability and profitability, not just initial performance.",
    features: ["High‑intent keyword strategy", "Clean account structure", "Conversion‑focused bidding", "Proper GA4 & GTM tracking", "Continuous data analysis"],
    img: "https://images.unsplash.com/photo-1628320281190-89b24da58b0f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Z29vZ2xlJTIwYWRzfGVufDB8fDB8fHww"
  },
  {
    id: "02",
    title: "Meta Ads",
    desc: "Meta Ads are not about boosting posts or chasing cheap leads. They’re about creative + audience + funnel alignment.",
    features: ["Clear offer positioning", "Funnel‑based structure", "Creative testing with intent", "Retargeting that converts", "Scaling without breaking "],
    img: "https://images.unsplash.com/photo-1665799871677-f1fd17338b43?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8TWV0YSUyMEFkc3xlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: "03",
    title: "LinkedIn Ads",
    desc: "LinkedIn Ads only work when they’re built for the right objective. We reach the people who make the calls.",
    features: ["B2B lead generation", "High‑value service funnels", "Decision‑maker targeting", "Cost‑controlled scaling"],
    img: "https://images.unsplash.com/photo-1676738389177-84a9a2629219?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fExpbmtlZEluJTIwQWRzfGVufDB8fDB8fHww"
  },
  {
    id: "04",
    title: "Microsoft / Bing Ads",
    desc: "Bing Ads are often ignored, which is exactly why they work. Capture untapped demand with higher efficiency.",
    features: ["Capture untapped demand", "Lower overall blended CPA", "Paid media efficiency", "Targeted search intent"],
    img: "https://images.unsplash.com/photo-1632239776255-0a7f24814df2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8TWljcm9zb2Z0JTIwJTJGJTIwQmluZyUyMEFkc3xlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: "05",
    title: "Organic Social Media",
    desc: "Organic social should support growth, not exist for aesthetics. We focus on content that builds genuine trust.",
    features: ["Trust-building content", "Messaging alignment", "Platform‑specific strategy", "Growth-led engagement"],
    img: "https://images.unsplash.com/photo-1724862936518-ae7fcfc052c1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8U29jaWFsJTIwTWVkaWF8ZW58MHx8MHx8fDA%3D"
  },
  {
    id: "06",
    title: "Website Development",
    desc: "A beautiful website that doesn’t convert is a liability. We build conversion-first sites that guide users clearly.",
    features: ["Fast loading speeds", "Clear user guidance", "Support paid traffic", "Lead & sales optimization"],
    img: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8d2Vic2l0ZSUyMGRldmVsb3BtZW50fGVufDB8fDB8fHww"
  },
  {
    id: "07",
    title: "SEO Strategy",
    desc: "SEO isn’t about ranking for random keywords. It’s about attracting high‑intent traffic that actually converts.",
    features: ["Business intent research", "On‑page optimization", "Technical fundamentals", "Content for paid campaigns"],
    img: "https://images.unsplash.com/photo-1637606346315-d23ed32a6cfc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHNlb3xlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: "08",
    title: "Email & Funnels",
    desc: "We build email systems that nurture leads, recover lost conversions, and increase customer lifetime value.",
    features: ["Lead nurturing systems", "Recovery of lost sales", "LTV optimization", "Paid traffic funnel support"],
    img: "https://images.unsplash.com/photo-1557200134-90327ee9fafa?q=80&w=2070&auto=format&fit=crop"
  }
];

const ServicesAlternate = () => {
  const containerRef = useRef(null);
  const imageRefs = useRef([]);
  const textRefs = useRef([]);
  const itemRefs = useRef([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".srv-hero", {
        y: 60, opacity: 0, duration: 1, stagger: 0.15, ease: "power3.out"
      });

      itemRefs.current.forEach((item, i) => {
        gsap.fromTo(item,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.2,
            ease: "power4.out",
            scrollTrigger: {
              trigger: item,
              start: "top 85%",
            }
          }
        );

        if (imageRefs.current[i]) {
          gsap.fromTo(imageRefs.current[i],
            { yPercent: -15, scale: 1.1 },
            {
              yPercent: 15, scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: item,
                start: "top bottom",
                end: "bottom top",
                scrub: true
              }
            }
          );
        }

        if (textRefs.current[i]) {
          gsap.from(textRefs.current[i], {
            y: 50, opacity: 0, duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: textRefs.current[i],
              start: "top 80%",
            }
          });
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const addToItems = (el) => { if (el && !itemRefs.current.includes(el)) itemRefs.current.push(el); };
  const addToImages = (el) => { if (el && !imageRefs.current.includes(el)) imageRefs.current.push(el); };
  const addToText = (el) => { if (el && !textRefs.current.includes(el)) textRefs.current.push(el); };

  return (
    // Black Background Applied Here
    <div ref={containerRef} className="bg-[#050505] min-h-screen text-white w-full selection:bg-blue-600 selection:text-white">

      {/* --- HERO SECTION --- */}
      <section className="pt-32 pb-20 px-6 md:px-20 max-w-[1400px] mx-auto">
        <p className="srv-hero text-blue-500 font-bold uppercase tracking-[0.2em] text-sm mb-4">GrowVia Expertise</p>
        <h1 className="srv-hero text-5xl md:text-8xl font-black uppercase leading-[0.9] tracking-tighter mb-8 text-white">
          Systems That Scale,<br />
          <span className="text-gray-500">Not Just Trends.</span>
        </h1>
        <div className="w-full h-[1px] bg-white/10 mt-10 srv-hero"></div>
      </section>

      {/* --- SERVICES LOOP --- */}
      <div className="flex flex-col gap-20 md:gap-40 pb-32">
        {services.map((service, index) => {
          const isEven = index % 2 === 0;
          return (
            <section key={index} className="w-full px-6 md:px-20 max-w-[1400px] mx-auto">
              <div className={`flex flex-col lg:flex-row items-center gap-12 md:gap-24 ${isEven ? '' : 'lg:flex-row-reverse'}`}>

                {/* IMAGE SIDE (Restored to Exact Original Layout) */}
                <div ref={addToItems} className="w-full lg:w-1/2 aspect-[4/3] lg:aspect-[16/11] overflow-hidden rounded-3xl relative group bg-gray-900 border border-white/5">
                  <div className="w-full h-full overflow-hidden">
                    <img ref={addToImages} src={service.img} alt={service.title} className="w-full h-[130%] object-cover object-center" />
                  </div>
                  {/* Badge adjusted for dark theme but kept original position/shape */}
                  <div className="absolute top-0 left-0 bg-[#050505] px-6 py-4 rounded-br-3xl border-b border-r border-white/10 z-10">
                    <span className="text-xl font-black text-blue-500 italic">{service.id}</span>
                  </div>
                </div>

                {/* TEXT SIDE (Removed Overlapping Watermarks) */}
                <div ref={addToText} className="w-full lg:w-1/2 flex flex-col gap-8">
                  <div>
                    <h2 className="text-4xl md:text-6xl font-black uppercase leading-none mb-6 tracking-tighter text-white">{service.title}</h2>
                    <p className="text-xl text-gray-400 leading-relaxed font-medium">{service.desc}</p>
                  </div>

                  {/* Features List */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 py-8 border-y border-white/10">
                    {service.features.map((feature, fIndex) => (
                      <div key={fIndex} className="flex items-start gap-3 text-sm font-bold uppercase tracking-wide text-gray-300">
                        <FiCheckCircle className="text-blue-500 text-lg flex-shrink-0 mt-0.5" />
                        {feature}
                      </div>
                    ))}
                  </div>

                  <Link to="/contact">
                    <button className="group flex items-center gap-3 text-sm font-black uppercase tracking-widest text-white border-b-2 border-white/20 pb-2 hover:text-blue-500 hover:border-blue-500 transition-all">
                      Scale Your Brand <FiArrowUpRight className="text-xl transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </button>
                  </Link>
                </div>

              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};

export default ServicesAlternate;
