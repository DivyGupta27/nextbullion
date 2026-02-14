'use client';

import Image from "next/image";
import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

type FormData = {
  title: string;
  slug: string;
};
type CollectionType = {
  _id: string;
  title: string;
  image: string;
  slug: string;
};

export default function Collection() {
  const router = useRouter();
  const [collections, setCollections] = useState<CollectionType[]>([]);
  const [addcolmodel, setcolmodel] = useState(false);
  const [deleteuserid, setDeleteUserId] = useState<string>("");
  const [uploading, setUploading] = useState(false);
  const [deletemodel, setDeleteModel] = useState(false);

  // Add modal states
  const [image, setImage] = useState<string>(""); // url returned from upload API
  const [preview, setPreview] = useState<string>(""); // local preview for add

  // Edit modal states
  const [editModel, setEditModel] = useState(false);
  const [editId, setEditId] = useState<string>("");
  const [editForm, setEditForm] = useState<string>("");
  const [editSlug, setEditSlug] = useState<string>("");
  const [editImage, setEditImage] = useState<string>("");
  const [editPreview, setEditPreview] = useState<string>(""); 

  const [formData, setFormData] = useState<FormData>({ title: "",slug:"" });

  // Fetch collections
  const fetchCollections = async () => {
    try {
      const res = await fetch("/api/collection");
      const data = await res.json();
      setCollections(data.collections || []);
    } catch (error) {
      console.error("Fetch error:", error);
    }
  };

  useEffect(() => {
    fetchCollections();
  }, []);

  /* ---------------- Input Change (Add) ---------------- */
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  /* ---------------- Edit input change ---------------- */
  const handleEditChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name === "title") setEditForm(value);
    else if (name === "slug") setEditSlug(value);
  };

  /* ---------------- Image Upload for Add ---------------- */
  const handleImages = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);

    try {
      const reader = new FileReader();

      reader.onloadend = async () => {
        const base64 = reader.result;

        const response = await fetch("/api/upload", {
          method: "POST",
          body: JSON.stringify({ image: base64 }),
          headers: { "Content-Type": "application/json" },
        });

        const data = await response.json();

        setImage(data.url); // store uploaded url for add
        setPreview(URL.createObjectURL(file));
        setUploading(false);
      };

      reader.readAsDataURL(file);
    } catch (error) {
      toast.error("Image upload failed");
      setUploading(false);
    }
  };

  /* ---------------- Image Upload for Edit ---------------- */
  const handleEditImages = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);

    try {
      const reader = new FileReader();

      reader.onloadend = async () => {
        const base64 = reader.result;

        const response = await fetch("/api/upload", {
          method: "POST",
          body: JSON.stringify({ image: base64 }),
          headers: { "Content-Type": "application/json" },
        });

        const data = await response.json();

        setEditImage(data.url); // store uploaded url for edit
        setEditPreview(URL.createObjectURL(file));
        setUploading(false);
      };

      reader.readAsDataURL(file);
    } catch (error) {
      toast.error("Image upload failed");
      setUploading(false);
    }
  };

  /* ---------------- Submit (Add) ---------------- */
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!formData.title) {
      toast.error("Title is required");
      return;
    }
    if (!formData.slug) {
      toast.error("Slug is required");
      return;
    }

    if (uploading) {
      toast.error("Please wait, image is uploading");
      return;
    }

    if (!image) {
      toast.error("Please upload an image");
      return;
    }

    try {
      const res = await fetch("/api/collection", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: formData.title,
          slug: formData.slug,
          image: image,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Add failed");

      toast.success("Collection added successfully");

      // reset
      setFormData({ title: "", slug: "" });
      setImage("");
      setPreview("");
      setcolmodel(false);

      fetchCollections();
    } catch (error) {
      toast.error("Failed to add collection");
    }
  };

  /* ---------------- Delete ---------------- */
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

  /* ---------------- Update (Edit) ---------------- */
  const updateCollection = async (id: string) => {
    if (!id) return toast.error("Missing collection id");
    if (!editForm) return toast.error("Title is required");
    if (!editSlug) return toast.error("Slug is required");
    if (uploading) return toast.error("Please wait, image is uploading");

    try {
      const payload: { id: string; title: string; slug: string; image?: string } = {
        id,
        title: editForm,
        slug: editSlug,
      };
      if (editImage) payload.image = editImage;

      const res = await fetch("/api/collection", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Update failed");

      // update local state immediately
      setCollections(prev =>
        prev.map(col =>
          col._id === id
            ? {
                ...col,
                title: editForm,
                slug: editSlug,
                image: editImage ? editImage : col.image,
              }
            : col
        )
      );

      toast.success("Collection updated");
      setEditModel(false);
      setEditId("");
      setEditForm("");
      setEditSlug("");
      setEditImage("");
      setEditPreview("");
    } catch (error) {
      console.error("Update error:", error);
      toast.error("Failed to update collection");
    }
  };

  /* ---------------- Open edit modal helper ---------------- */
  const openEditModal = (collection: CollectionType) => {
    setEditId(collection._id);
    setEditForm(collection.title);
    setEditSlug(collection.slug);
    setEditPreview(collection.image); // show current image in preview
    setEditImage(""); // no new image yet
    setEditModel(true);
  };

  return (
    <>
      {/* Header */}
      <div className="flex items-center justify-between mx-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Collections</h1>
          <p className="text-gray-500 mt-1">Manage and showcase your collections</p>
        </div>

        <button
          onClick={() => setcolmodel(true)}
          className="bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700 cursor-pointer transition font-semibold shadow"
        >
          Add collection
        </button>
      </div>

      <div className="py-5 px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {collections.map((collection) => (
          <div
            key={collection._id}
            className="flex flex-col border border-gray-300 overflow-hidden shadow-md hover:shadow-xl transition"
          >
            {/* Image */}
            <div className="relative w-full h-[220px]">
              <Image src={collection.image} alt={collection.title} fill className="object-cover" />
            </div>

            {/* Title */}
            <h2 className="text-2xl font-semibold mt-4 text-center">{collection.title}</h2>

            {/* Actions */}
            <div className="flex items-center justify-center gap-10 py-4">
              <div
                onClick={() => openEditModal(collection)}
                className="flex items-center gap-2 text-green-600 cursor-pointer hover:text-green-700 transition"
              >
                <i className="fa-solid fa-pen-to-square" />
                Edit
              </div>

              <div
                onClick={() => {
                  setDeleteModel(true);
                  setDeleteUserId(collection._id);
                }}
                className="flex items-center gap-2 text-red-600 cursor-pointer hover:text-red-700 transition"
              >
                <i className="fa-solid fa-trash-can" />
                Delete
              </div>
            </div>
          </div>
        ))}

        {collections.length === 0 && (
          <div className="col-span-full text-center py-20 text-gray-500">No collection found.</div>
        )}
      </div>

      {/* Add Modal */}
      {addcolmodel && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white rounded-xl p-8 w-[400px] relative">
            <button className="absolute top-4 right-4 text-2xl" onClick={() => setcolmodel(false)}>
              &times;
            </button>

            <h1 className="text-2xl font-bold mb-4">Add Collection</h1>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Collection Name"
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500"
              />
              <input
                type="text"
                name="slug"
                value={formData.slug}
                onChange={handleChange}
                placeholder="Collection Slug"
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500"
              />

              <input type="file" accept="image/*" onChange={handleImages} className="w-full p-3 border rounded-lg" />

              {preview && (
                <div className="relative h-32 w-full rounded overflow-hidden">
                  <Image src={preview} alt="Preview" fill className="object-cover" />
                </div>
              )}

              <button
                type="submit"
                disabled={uploading}
                className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 disabled:opacity-50"
              >
                {uploading ? "Uploading..." : "Create Collection"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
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

      {/* Edit Modal */}
      <div className={`fixed ${editModel ? "block" : "hidden"} top-0 h-screen w-screen bg-black/30 flex justify-center items-center`}>
        <div className="bg-white p-5 rounded-xl w-[420px]">
          <h1 className="text-2xl font-bold">Edit Collection</h1>

          <input
            type="text"
            name="title"
            placeholder="Edit Collection Name"
            onChange={handleEditChange}
            className="w-full p-2 border rounded mt-4"
            value={editForm}
          />
          <input
            type="text"
            name="slug"
            placeholder="Edit Collection Slug"
            onChange={handleEditChange}
            className="w-full p-2 border rounded mt-4"
            value={editSlug}
          />

          <div className="mt-3">
            <label className="block text-sm mb-2">Change image (optional)</label>
            <input type="file" accept="image/*" onChange={handleEditImages} className="w-full p-2 border rounded" />
          </div>

          {editPreview && (
            <div className="relative h-32 w-full rounded overflow-hidden mt-3">
              <Image src={editPreview} alt="Edit Preview" fill className="object-cover" />
            </div>
          )}

          <div className="flex justify-end gap-4 mt-4">
            <button onClick={() => setEditModel(false)} className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">
              Cancel
            </button>
            <button onClick={() => updateCollection(editId)} className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
              Edit
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
