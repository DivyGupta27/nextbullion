import Carousel from "@/components/Carousel";
import Footer from "@/components/Footer";
import Bcard from "@/components/Bcard";
import Instacards from "@/components/Instacards";
import Image from "next/image";
import Link from "next/link";
import Marquee from "react-fast-marquee";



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
      <h1 className="text-center text-4xl font-normal my-4 my-10">Dizzle Mouth Freshners</h1>
      <Instacards />
    </>
  )
}