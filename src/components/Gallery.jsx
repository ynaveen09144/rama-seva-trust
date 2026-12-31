import React, { useState } from "react";
import { uploadToCloudinary } from "../services/storageService";

function Gallery({ photos, setPhotos, currentAdmin, saveAllData }) {
  const [caption, setCaption] = useState("");
  const [date, setDate] = useState("2026-12-20");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [lightboxPhoto, setLightboxPhoto] = useState(null);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
    setError("");
  };

  const formatDisplayDate = (isoDate) => {
    if (!isoDate) return "";
    const d = new Date(isoDate + "T00:00:00");
    return d.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!currentAdmin) {
      setError("Only logged-in administrators can upload photos.");
      return;
    }
    if (!file) {
      setError("Please choose a photo to upload.");
      return;
    }
    if (!caption.trim()) {
      setError("Please enter a caption for the photo.");
      return;
    }
    if (!date) {
      setError("Please select a date for the photo.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const imageUrl = await uploadToCloudinary(file);

      const newPhoto = {
        id: Date.now(),
        src: imageUrl,
        caption: caption.trim(),
        uploadedBy: "Rama Seva Trust", // Fixed: Always displays "By Rama Seva Trust"
        date: formatDisplayDate(date),
        isoDate: date,
      };

      const updatedPhotos = [newPhoto, ...photos];
      setPhotos(updatedPhotos);
      await saveAllData({ photos: updatedPhotos });

      setCaption("");
      setDate("2026-12-20");
      setFile(null);
      setPreview(null);
      e.target.reset();
    } catch (err) {
      console.error(err);
      setError(
        err.message || "Upload failed. Check Cloudinary & JSONBin config.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!currentAdmin) return;
    if (window.confirm("Are you sure you want to delete this photo?")) {
      try {
        const updatedPhotos = photos.filter((p) => p.id !== id);
        setPhotos(updatedPhotos);
        await saveAllData({ photos: updatedPhotos });
      } catch (err) {
        alert(err.message || "Failed to delete centrally.");
      }
    }
  };

  return (
    <section>
      <h2 className="section-title">Photo Gallery</h2>

      {currentAdmin && (
        <div className="card gallery-upload-card">
          <h3>Share a Photo</h3>
          <p className="helper-text">
            Logged in as Admin (<strong>{currentAdmin.name}</strong>). Uploaded
            photos are stored centrally for all visitors.
          </p>

          <form onSubmit={handleUpload} className="admin-form">
            <div className="form-row">
              <div className="form-group">
                <label>Select Photo *</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Caption *</label>
                <input
                  type="text"
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="e.g., 20 Dec 2026 Free Health Check-up Camp"
                  required
                />
              </div>

              <div className="form-group">
                <label>Photo Date *</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>
            </div>

            {preview && (
              <div className="upload-preview">
                <img src={preview} alt="Preview" />
                <span>Preview ready to upload</span>
              </div>
            )}

            {error && <p className="error-msg">{error}</p>}

            <div className="form-actions">
              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? "Uploading..." : "Upload Photo"}
              </button>
            </div>
          </form>
        </div>
      )}

      {photos.length === 0 ? (
        <div className="card">
          <p>No photos in the gallery yet.</p>
        </div>
      ) : (
        <div className="gallery-grid">
          {photos.map((photo) => (
            <div className="gallery-item" key={photo.id}>
              <div
                className="gallery-img-wrap"
                onClick={() => setLightboxPhoto(photo)}
              >
                <img src={photo.src} alt={photo.caption} />
                <span className="gallery-date-pill">{photo.date}</span>
                <div className="gallery-view-overlay">
                  <span>View Photo</span>
                </div>
              </div>

              <div className="gallery-item-info">
                <h4>{photo.caption}</h4>
                <div className="gallery-meta">
                  {/* Ensures existing old photos also show "By Rama Seva Trust" */}
                  <small>
                    By{" "}
                    {photo.uploadedBy === "Super Admin" || !photo.uploadedBy
                      ? "Rama Seva Trust"
                      : photo.uploadedBy}
                  </small>
                </div>
                {currentAdmin && (
                  <button
                    onClick={() => handleDelete(photo.id)}
                    className="btn-danger gallery-delete-btn"
                  >
                    Delete
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {lightboxPhoto && (
        <div
          className="lightbox-overlay"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="lightbox-close"
              onClick={() => setLightboxPhoto(null)}
            >
              ×
            </button>
            <img src={lightboxPhoto.src} alt={lightboxPhoto.caption} />
            <div className="lightbox-caption">
              {lightboxPhoto.caption} • {lightboxPhoto.date}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Gallery;
