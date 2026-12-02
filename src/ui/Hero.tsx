// import { useState } from "react";
// import { Link } from "react-router-dom";
// import { LuArrowRight, LuShieldCheck, LuTag, LuUsers } from "react-icons/lu";

// const features = [
//   { icon: LuShieldCheck, text: "Premium Quality" },
//   { icon: LuTag, text: "Great Prices" },
//   { icon: LuUsers, text: "Trusted by 10K+ Customers" },
// ];

// // حط صور الـ slides هنا (الصورة اللي فيها المنتجات)
// const slides = [
//   { image: "/images/heros/1.png" },
//   { image: "/images/heros/2.jpg" },
//   { image: "/hero-3.jpg" },
//   { image: "/hero-4.jpg" },
// ];

// export default function Hero() {
//   const [active, setActive] = useState(0);

//   return (
//     <section className="w-full bg-[#f7f6f3] px-4 pb-6">
//       <div className="mx-auto max-w-7xl">
//         <div className="relative overflow-hidden rounded-3xl bg-[#e9e6d6]">
//           {/* Background image (right side) */}
//           <img
//             src={slides[active].image}
//             alt=""
//             className="absolute inset-y-0 right-0 hidden h-full w-3/5 object-cover md:block"
//           />
//           <div className="absolute inset-0 hidden bg-gradient-to-r from-[#e9e6d6] via-[#e9e6d6]/80 to-transparent md:block" />

//           {/* Summer sale badge */}
//           <div className="absolute right-[6%] top-0 z-10 w-28 bg-[#0b3d2e] px-3 py-4 text-center text-white md:w-32">
//             <p className="text-sm font-medium tracking-wide">SUMMER</p>
//             <p className="text-2xl font-bold leading-tight">SALE</p>
//             <div className="my-2 h-px bg-white/30" />
//             <p className="text-xs">UP TO</p>
//             <p className="text-3xl font-bold leading-none">40%</p>
//             <p className="mt-1 text-xs tracking-wider">OFF</p>
//           </div>

//           {/* Content */}
//           <div className="relative z-10 px-8 py-14 md:w-1/2 md:px-14 md:py-20">
//             <h1 className="font-serif text-5xl font-bold leading-tight text-[#0b3d2e] md:text-6xl">
//               Elevate Your Everyday
//             </h1>
//             <p className="mt-5 max-w-sm text-base text-gray-700">
//               Discover quality products across every category – made for the way
//               you live.
//             </p>

//             <Link
//               to="/shop"
//               className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#0b3d2e] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0f523d]"
//             >
//               Shop Now
//               <LuArrowRight className="text-lg" />
//             </Link>

//             <ul className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3">
//               {features.map(({ icon: Icon, text }) => (
//                 <li
//                   key={text}
//                   className="flex items-center gap-2 text-xs text-[#0b3d2e]"
//                 >
//                   <Icon className="text-2xl" />
//                   {text}
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>

//         {/* Dots */}
//         <div className="mt-3 flex justify-center gap-2">
//           {slides.map((_, i) => (
//             <button
//               key={i}
//               aria-label={`Go to slide ${i + 1}`}
//               onClick={() => setActive(i)}
//               className={`h-2 w-2 rounded-full transition ${
//                 i === active ? "bg-[#0b3d2e]" : "bg-gray-400/60"
//               }`}
//             />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// "use client";

// import * as React from "react";

// import { Card, CardContent } from "@/components/ui/card";
// import {
//   Carousel,
//   CarouselContent,
//   CarouselItem,
//   CarouselNext,
//   CarouselPrevious,
// } from "@/components/ui/carousel";

// export function CarouselDApiDemo() {
//   const [api, setApi] = React.useState();
//   const [current, setCurrent] = React.useState(0);
//   const [count, setCount] = React.useState(0);

//   React.useEffect(() => {
//     if (!api) {
//       return;
//     }

//     setCount(api.scrollSnapList().length);
//     setCurrent(api.selectedScrollSnap() + 1);

//     api.on("select", () => {
//       setCurrent(api.selectedScrollSnap() + 1);
//     });
//   }, [api]);

//   return (
//     <div className="mx-auto max-w-[10rem] sm:max-w-xs">
//       <Carousel setApi={setApi} className="w-full max-w-xs">
//         <CarouselContent>
//           {Array.from({ length: 5 }).map((_, index) => (
//             <CarouselItem key={index}>
//               <Card className="m-px">
//                 <CardContent className="flex aspect-square items-center justify-center p-6">
//                   <span className="text-4xl font-semibold">{index + 1}</span>
//                 </CardContent>
//               </Card>
//             </CarouselItem>
//           ))}
//         </CarouselContent>
//         <CarouselPrevious />
//         <CarouselNext />
//       </Carousel>
//       <div className="py-2 text-center text-sm text-muted-foreground">
//         Slide {current} of {count}
//       </div>
//     </div>
//   );
// }

function Hero() {
  return <div>hero</div>;
}

export default Hero;
