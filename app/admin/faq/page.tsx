'use client';

import { useEffect, useState } from "react";

type FAQSubmission = {
  _id: string;
  name: string;
  email: string;
  subject: string;
  createdAt: string;
};

export default function FAQSubmissions() {
  const [faq, setfaq] = useState<FAQSubmission[]>([]);

  const fetchfaq = async () => {
    try {
      const res = await fetch("/api/faqs");
      const data = await res.json();
      setfaq(data.faq || []);
    } catch (error) {
      console.error("Fetch error:", error);
    }
  };

  useEffect(() => {
    fetchfaq();
  }, []);

  return (
    <div className="space-y-6">
        <div className="px-4">
        <p className="text-xl font-semibold ">FAQ Submissions</p>
        <p className="text-sm text-gray-500 ">Showing {faq.length} submissions</p>
        </div>
      {faq.map((item) => (
        <div
          key={item._id}
          className="bg-white rounded-2xl shadow-md hover:shadow-lg transition mx-5 p-6 flex flex-col gap-4"
        >
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              {item.name} - {item.email}
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Submitted: {new Date(item.createdAt).toLocaleDateString()}
            </p>
          </div>

          <div>
            <p className="text-md text-gray-700">
              <span className="font-semibold">Subject:</span> {item.subject}
            </p>
          </div>
        </div>
      ))}

      {faq.length === 0 && (
        <div className="text-center text-gray-500 py-10">
          No submissions found.
        </div>
      )}
    </div>
  );
}
