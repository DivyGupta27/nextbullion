import Carousel from "@/components/Carousel";
import Footer from "@/components/Footer";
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

      <h1 className="text-center text-2xl font-semibold my-4">Dizzle Mouth Freshner</h1>


      <div className="w-full">
        <div className="flex justify-center items-center">
          <h1 className="text-2xl font-semibold">Follow Us On</h1>
          <Image src="/assets/ig.png" alt="Instagram" width={50} height={50} className="mx-2" />
        </div>
        <div className="flex grid grid-cols-1 md:grid-cols-4 ">
        <Link href='https://www.instagram.com/accounts/login/?next=https%3A%2F%2Fwww.instagram.com%2Freels%2FDUOSNtTDhAw%2F%3F__coig_login%3D1#'>
          <div className="relative w-full h-[250px] overflow-hidden after:content-[''] after:absolute after:inset-0 after:bg-black/40 after:opacity-0 after:transition-opacity after:duration-300 hover:after:opacity-100">
            <Image src='https://scontent.cdninstagram.com/v/t51.82787-15/625960965_18088419191035311_3425626781890196751_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=105&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=nIX_1MhF_Z8Q7kNvwFOTHQn&_nc_oc=AdmI3co8aZ-kR36c38h3Xxp8r_hJ9uFYJm1t0z4SJIum6VilHraAtemdksX9gEGKNGY&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&edm=ANo9K5cEAAAA&_nc_gid=a7jAr5n424YxxyJajHDOxA&oh=00_AftGppzuWw9N-jQr3F8n9iiOYOrY6pMVxpBNTI_7iSt5iw&oe=698B71AC' alt='reel' fill className="object-cover" />
          </div>
        </Link>
        <Link href='https://www.instagram.com/p/DUaQVnykwNU/'>
          <div className="relative w-full h-[250px] overflow-hidden after:content-[''] after:absolute after:inset-0 after:bg-black/40 after:opacity-0 after:transition-opacity after:duration-300 hover:after:opacity-100">
            <Image src='https://scontent.cdninstagram.com/v/t51.82787-15/626303227_18088794164035311_2954449836107112392_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=103&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiRkVFRC5iZXN0X2ltYWdlX3VybGdlbi5DMyJ9&_nc_ohc=v1Pt6f7iA20Q7kNvwG_Pyba&_nc_oc=AdnplbIzQT1xA0FeBcwA8boKGKS6Ou8kNQjn1f5azg6dKKG-Crx3__pLbnDtdOwxed4&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&edm=ANo9K5cEAAAA&_nc_gid=wu3LjJ_gRXP2c7GdK3s6Ew&oh=00_AftwpJugpiLKTt8QkCiLpk46a49SDoOVvniKKEcjWA7bcg&oe=698C9F88' alt='reel' fill className="object-cover" />
          </div>
        </Link>
        <Link href='https://www.instagram.com/accounts/login/?next=https%3A%2F%2Fwww.instagram.com%2Freels%2FDUOSNtTDhAw%2F%3F__coig_login%3D1#'>
          <div className="relative w-full h-[250px] overflow-hidden after:content-[''] after:absolute after:inset-0 after:bg-black/40 after:opacity-0 after:transition-opacity after:duration-300 hover:after:opacity-100">
            <Image src='https://scontent.cdninstagram.com/v/t51.82787-15/623875004_18088131611035311_1526665369731726066_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=110&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiRkVFRC5iZXN0X2ltYWdlX3VybGdlbi5DMyJ9&_nc_ohc=7kHi42dIwa4Q7kNvwHM1f8t&_nc_oc=AdldZpPyMWjEqZgDb2Qjw5Pt6Ao9E7IeB0xmo4wxMejBoAMVYHZncPV_30Yrblwcj-Q&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&edm=ANo9K5cEAAAA&_nc_gid=wu3LjJ_gRXP2c7GdK3s6Ew&oh=00_AfucsMnf-LF1ne0dUe61pDHpwlBEuKg9Laue8Ht_qmBzyQ&oe=698CAC41' alt='reel' fill className="object-cover" />
          </div>
        </Link>
        <Link href='https://www.instagram.com/accounts/login/?next=https%3A%2F%2Fwww.instagram.com%2Freels%2FDUOSNtTDhAw%2F%3F__coig_login%3D1#'>
          <div className="relative w-full h-[250px] overflow-hidden after:content-[''] after:absolute after:inset-0 after:bg-black/40 after:opacity-0 after:transition-opacity after:duration-300 hover:after:opacity-100">
            <Image src='https://scontent.cdninstagram.com/v/t51.82787-15/624251102_18088019867035311_8148041135214972489_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=106&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiRkVFRC5iZXN0X2ltYWdlX3VybGdlbi5DMyJ9&_nc_ohc=vVB5Co91J0YQ7kNvwFRJPYR&_nc_oc=Adni6SlWQn27ttCywYsH6bz6SjBodQOnlfQ0HT09-7wO29ep19R_o6OPX6fpinaQwkk&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&edm=ANo9K5cEAAAA&_nc_gid=wu3LjJ_gRXP2c7GdK3s6Ew&oh=00_AfsP80Pz0cGAvRXCj6gNQ-o6lHA8IAjpbmXWqjIqx3JvPQ&oe=698C8FD6' alt='reel' fill className="object-cover" />
          </div>
        </Link>
        <Link href='https://www.instagram.com/accounts/login/?next=https%3A%2F%2Fwww.instagram.com%2Freels%2FDUOSNtTDhAw%2F%3F__coig_login%3D1#'>
          <div className="relative w-full h-[250px] overflow-hidden after:content-[''] after:absolute after:inset-0 after:bg-black/40 after:opacity-0 after:transition-opacity after:duration-300 hover:after:opacity-100">
            <Image src='https://scontent.cdninstagram.com/v/t51.82787-15/620889973_18087838010035311_8560932531548460736_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=101&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiRkVFRC5iZXN0X2ltYWdlX3VybGdlbi5DMyJ9&_nc_ohc=pTFRd8o2f10Q7kNvwGSvevn&_nc_oc=Admtbzcl2XsaSGYo66yoTrDbNU4OBYXSTHF1bQBfqnVBXedZM8S7SZhvvZhrO4EFvPo&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&edm=ANo9K5cEAAAA&_nc_gid=wu3LjJ_gRXP2c7GdK3s6Ew&oh=00_AfvrIaybyJJjlxZo75XqRhZdXoUl-WlsRPkIRDNl1H4RZA&oe=698CAFFD' alt='reel' fill className="object-cover" />
          </div>
        </Link>
        <Link href='https://www.instagram.com/accounts/login/?next=https%3A%2F%2Fwww.instagram.com%2Freels%2FDUOSNtTDhAw%2F%3F__coig_login%3D1#'>
          <div className="relative w-full h-[250px] overflow-hidden after:content-[''] after:absolute after:inset-0 after:bg-black/40 after:opacity-0 after:transition-opacity after:duration-300 hover:after:opacity-100">
            <Image src='https://scontent.cdninstagram.com/v/t51.82787-15/621526147_18087574634035311_4106609964255064044_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=101&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiRkVFRC5iZXN0X2ltYWdlX3VybGdlbi5DMyJ9&_nc_ohc=bjEjohgNCVYQ7kNvwGemqeO&_nc_oc=AdlaZPUH_AYne1mR08wfal2l0cOS1rtt1YcNuAdVnQCapPP_O5oT0hwo4gaQPpYZdDQ&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&edm=ANo9K5cEAAAA&_nc_gid=wu3LjJ_gRXP2c7GdK3s6Ew&oh=00_AfuEaJcYgs_dMzOg9f0BubxyO9RdwsCOnNNXiAy85Flwjw&oe=698CAF03' alt='reel' fill className="object-cover" />
          </div>
        </Link>
        <Link href='https://www.instagram.com/accounts/login/?next=https%3A%2F%2Fwww.instagram.com%2Freels%2FDUOSNtTDhAw%2F%3F__coig_login%3D1#'>
          <div className="relative w-full h-[250px] overflow-hidden after:content-[''] after:absolute after:inset-0 after:bg-black/40 after:opacity-0 after:transition-opacity after:duration-300 hover:after:opacity-100">
            <Image src='https://scontent.cdninstagram.com/v/t51.82787-15/619376688_18087118877035311_3685246185761944536_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=110&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiRkVFRC5iZXN0X2ltYWdlX3VybGdlbi5DMyJ9&_nc_ohc=xCAxbVbqGHUQ7kNvwGwiuzI&_nc_oc=Adnte3OEOoDLfAVo59md6KKeTxxW3YhX0RY3Ji1v25XCqwgISaWU22q9sl-qg-uPGBY&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&edm=ANo9K5cEAAAA&_nc_gid=wu3LjJ_gRXP2c7GdK3s6Ew&oh=00_AftsJutWGijua_24dhfo6a9ji6CWxaMVh6q-88lHRkK6BQ&oe=698C9FA3' alt='reel' fill className="object-cover" />
          </div>
        </Link>
        <Link href='https://www.instagram.com/accounts/login/?next=https%3A%2F%2Fwww.instagram.com%2Freels%2FDUOSNtTDhAw%2F%3F__coig_login%3D1#'>
          <div className="relative w-full h-[250px] overflow-hidden after:content-[''] after:absolute after:inset-0 after:bg-black/40 after:opacity-0 after:transition-opacity after:duration-300 hover:after:opacity-100">
            <Image src='https://scontent.cdninstagram.com/v/t51.82787-15/617614714_18086684903035311_6257433148310146786_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=105&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0FST1VTRUxfSVRFTS5iZXN0X2ltYWdlX3VybGdlbi5DMyJ9&_nc_ohc=FZGMcQkFsVAQ7kNvwFctSOj&_nc_oc=AdnOfIHlUqpg8YJiykp4Ho-WpLvNK7xl9NEXD0Snd2Eci9q3hh-3yDENvbglih4GLQc&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&edm=ANo9K5cEAAAA&_nc_gid=wu3LjJ_gRXP2c7GdK3s6Ew&oh=00_Afvbu58_VWBRkpC48cnYyflC-jDNCVEH_jpLCWIevYcqaQ&oe=698C8F4B' alt='reel' fill className="object-cover" />
          </div>
        </Link>

        </div>
      </div>
    </>
  )
}