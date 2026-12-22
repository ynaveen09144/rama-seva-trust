import React, { useState } from "react";

function Gallery({ photos, setPhotos, currentAdmin }) {
  const [caption, setCaption] = useState("");
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState("");
  const [lightboxPhoto, setLightboxPhoto] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
      setError("");
    };
    reader.readAsDataURL(file);
  };

  const handleUpload = (e) => {
    e.preventDefault();
    if (!currentAdmin) {
      setError("Only logged-in administrators can upload photos.");
      return;
    }
    if (!preview) {
      setError("Please choose a photo to upload.");
      return;
    }

    const newPhoto = {
      id: Date.now(),
      src: preview,
      caption: caption.trim() || "Free Health Check-up Camp",
      uploadedBy: currentAdmin.name,
      date: "20 Dec 2026",
    };

    setPhotos((prev) => [newPhoto, ...prev]);
    setCaption("");
    setPreview(null);
    setError("");
    e.target.reset();
  };

  const handleDelete = (id) => {
    if (!currentAdmin) return;
    if (window.confirm("Are you sure you want to delete this photo?")) {
      setPhotos((prev) => prev.filter((p) => p.id !== id));
    }
  };

  return (
    <section>
      <h2 className="section-title">Photo Gallery</h2>

      {currentAdmin ? (
        <div className="card gallery-upload-card">
          <h3>Share a Photo</h3>
          <p className="helper-text">
            Logged in as Admin (<strong>{currentAdmin.name}</strong>). You can
            upload and manage gallery photos.
          </p>

          <form onSubmit={handleUpload} className="admin-form">
            <div className="form-row">
              <div className="form-group">
                <label>Select Photo</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                />
              </div>
              <div className="form-group">
                <label>Caption (Optional)</label>
                <input
                  type="text"
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="e.g., 20 Dec 2026 Free Health Check-up Camp"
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
              <button type="submit" className="btn-primary">
                Upload Photo
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="card gallery-restricted-notice">
          <p>
            <strong>View-Only Gallery:</strong> Only registered and logged-in
            administrators can upload or delete photos.
          </p>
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
                  <small>By {photo.uploadedBy}</small>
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

      {/* LIGHTBOX MODAL */}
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
              aria-label="Close preview"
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
