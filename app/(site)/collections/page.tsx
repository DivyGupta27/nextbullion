'use client'

type CollectionType = {
  _id: string;
  title: string;
  image: string;
  slug: string;
};

import Navbar from "@/components/Navbar";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Collections() {
  const [collections, setCollections] = useState<CollectionType[]>([]);

  useEffect(() => {
    const fetchCollections = async () => {
      try {
        const res = await fetch("/api/collection");
        const data = await res.json();
        setCollections(data.collections || []);
        console.log("Collections data:", data);
      } catch (error) {
        console.log("Error fetching collections:", error);
      }
    };

    fetchCollections();
  }, []);
  const Router=useRouter();
  return (
    <>
      <Navbar />
            <div className="py-5 px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {collections.map((collection) => (
                <div
                  key={collection._id}
                  className="flex flex-col overflow-hidden transition"
                >
                  {/* Image */}
                  <div className="relative w-full h-[220px] overflow-hidden">
                    <Image src={collection.image} alt={collection.title} fill className="object-cover transition duration-500 ease-in-out transform hover:scale-105 " />
                  </div>
      
                  {/* Title */}
                  <h2 className="text-3xl font-normal mt-4 text-center">{collection.title}</h2>
      
                  {/* Actions */}
                  <div className="flex items-center justify-center gap-10 py-4">
                    <button onClick={()=>{Router.push(`/collections/${collection.slug}`)}} className="bg-black text-white px-6 py-4 transition duration-300 hover:bg-green-700">View more Products</button>
                    </div>
                  </div>
              ))}
      
              {collections.length === 0 && (
                <div className="col-span-full text-center py-20 text-gray-500">No collection found.</div>
              )}
            </div>
    </>
  );
}
