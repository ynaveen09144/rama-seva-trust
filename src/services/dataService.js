import { db, storage } from "../firebase";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
  orderBy,
  query,
} from "firebase/firestore";
import {
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject,
} from "firebase/storage";

// ---------- EVENTS ----------
export const fetchEvents = async () => {
  const q = query(collection(db, "events"), orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
};

export const addEvent = async (event) => {
  return await addDoc(collection(db, "events"), {
    ...event,
    createdAt: Date.now(),
  });
};

export const updateEvent = async (id, event) => {
  await updateDoc(doc(db, "events", id), event);
};

export const deleteEvent = async (id) => {
  await deleteDoc(doc(db, "events", id));
};

// ---------- GALLERY PHOTOS (Centralized in Firebase Storage) ----------
export const fetchPhotos = async () => {
  const q = query(collection(db, "gallery"), orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
};

export const uploadPhoto = async (file, caption, uploadedBy) => {
  const storageRef = ref(storage, `gallery/${Date.now()}_${file.name}`);
  await uploadBytes(storageRef, file);
  const downloadURL = await getDownloadURL(storageRef);

  const docRef = await addDoc(collection(db, "gallery"), {
    src: downloadURL,
    storagePath: storageRef.fullPath,
    caption: caption || "Seva Activity",
    uploadedBy,
    date: new Date().toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }),
    createdAt: Date.now(),
  });

  return {
    id: docRef.id,
    src: downloadURL,
    caption: caption || "Seva Activity",
    uploadedBy,
  };
};

export const deletePhoto = async (id, storagePath) => {
  if (storagePath) {
    try {
      const fileRef = ref(storage, storagePath);
      await deleteObject(fileRef);
    } catch (err) {
      console.warn("File already removed from storage", err);
    }
  }
  await deleteDoc(doc(db, "gallery", id));
};
