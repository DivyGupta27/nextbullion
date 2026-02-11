'use client'

import { useState } from "react";
import { toast } from "react-toastify";
  const deleteCollection = async (id: string) => {
    try {
      const res = await fetch(`/api/collection`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Delete failed");
        return;
      }

      toast.success("Collection deleted successfully");
      setDeleteModel(false);
      setCollections(prev => prev.filter(item => item._id !== id));
    } catch (error) {
      console.log("Delete error:", error);
      toast.error("Failed to delete collection");
    }
  };
export default function Deleteprodmodel() {
      const [deletemodel, setDeleteModel] = useState(false);
    return (
        <div className={`fixed ${deletemodel ? "block" : "hidden"} top-0 h-screen w-screen bg-black/30 flex justify-center items-center`}>
            <div className="bg-white p-5 rounded-xl">
                <h1 className="text-2xl font-bold">Delete Collection</h1>
                <p className="mt-1">Are you sure you want to delete this collection?</p>
                <div className="flex justify-end gap-4 mt-4">
                    <button onClick={() => setDeleteModel(false)} className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">
                        Cancel
                    </button>
                    <button onClick={() => deleteCollection(deleteuserid)} className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">
                        Delete
                    </button>
                </div>
            </div>
        </div>

    )
}