export default function UploadImage() {
  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    console.log("Uploading:", file);
    // Backend ML endpoint goes here
  };

  return (
    <div className="upload-container">
      <h2>Upload Teeth Image</h2>

      <input
        type="file"
        accept="image/*"
        onChange={handleUpload}
      />

      <p>Supported formats: JPG, PNG</p>
    </div>
  );
}
