// ================= CENTRAL CLOUD CONFIG =================
const CLOUDINARY_CLOUD_NAME = "lkwcwcvg";
const CLOUDINARY_UPLOAD_PRESET = "rama_seva_preset";

const BIN_ID = "6b30f0be20bef432c747b448";
const MASTER_KEY =
  "$2a$10$AuwGAYTf0Nr6KJ5lGt.PiO4udFVN1i8wb6s/wuvCbdYaUPdWUYwHW";

const JSONBIN_URL = `https://api.jsonbin.io/v3/b/${BIN_ID}`;

const binHeaders = {
  "Content-Type": "application/json",
  "X-Master-Key": MASTER_KEY,
};

// ================= FETCH CENTRAL DATA =================
export async function fetchCentralData() {
  const res = await fetch(`${JSONBIN_URL}/latest`, {
    headers: binHeaders,
  });

  if (!res.ok) {
    throw new Error(`JSONBin fetch failed (${res.status})`);
  }

  const json = await res.json();
  const record = json.record || {};

  return {
    events: Array.isArray(record.events) ? record.events : [],
    photos: Array.isArray(record.photos) ? record.photos : [],
  };
}

// ================= SAVE CENTRAL DATA =================
export async function saveCentralData(data) {
  const res = await fetch(JSONBIN_URL, {
    method: "PUT",
    headers: binHeaders,
    body: JSON.stringify({
      events: data.events || [],
      photos: data.photos || [],
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`JSONBin save failed (${res.status}): ${text}`);
  }

  return await res.json();
}

// ================= UPLOAD PHOTO TO CLOUDINARY =================
export async function uploadToCloudinary(file) {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
    {
      method: "POST",
      body: formData,
    },
  );

  const data = await res.json();

  if (!res.ok || !data.secure_url) {
    throw new Error(
      data.error?.message || `Cloudinary upload failed (${res.status})`,
    );
  }

  return data.secure_url;
}
