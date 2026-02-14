import Carousel from "@/components/Carousel";
import Footer from "@/components/Footer";
import Bcard from "@/components/Bcard";
import Instacards from "@/components/Instacards";
import Image from "next/image";
import Link from "next/link";
import Marquee from "react-fast-marquee";
import Freshners from "@/components/Freshners";
import Delighted_Combos from "@/components/Delighted_Combos";
import Grid from "@/components/Grid";
import Topselling from "@/components/Topselling";



export default function Home() {

  return (
    <>
      <Carousel />
      <Marquee speed={150} pauseOnHover gradient={false} className="bg-green-600 text-white py-2">
        <span className="mx-8">🔥 😍 Surprise Gift 🎁 In Every Order!</span>
        <span className="mx-8">🚚🎁 Assured Uphaar on ₹850+ 🎁</span>
        <span className="mx-8">💎 Shop for ₹750+ 🛍, enjoy ₹150 dehydrated fruits 🍎🍍 free!</span>
        <span className="mx-8">COD now available on orders above ₹300 🛒💸</span>
      </Marquee>
      <Bcard />
      <Freshners/>
      <Delighted_Combos/>
      <Grid/>
      <Topselling/>
      <Instacards />
    </>
  )
}