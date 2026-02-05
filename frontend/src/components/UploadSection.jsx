import { useState } from 'react'

export default function UploadSection() {
  const [preview, setPreview] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleFile = (file) => {
    const reader = new FileReader()
    reader.onload = e => setPreview(e.target.result)
    reader.readAsDataURL(file)
  }

  return (
    <section className="upload-section" id="upload">
      <div className="section-header">
        <h2 className="section-title">Upload for Analysis</h2>
      </div>

      <div className="upload-container">
        <label className="upload-zone">
          <div className="upload-icon">📸</div>
          <p className="upload-text">Click to upload or drag and drop</p>
          <input
            type="file"
            hidden
            accept="image/*"
            onChange={e => handleFile(e.target.files[0])}
          />
        </label>

        {preview && (
          <div className="preview-container active">
            <img src={preview} className="image-preview" />
            <button
              className="btn btn-primary analyze-btn"
              onClick={() => {
                setLoading(true)
                setTimeout(() => setLoading(false), 3000)
              }}
            >
              Analyze Image
            </button>
          </div>
        )}

        {loading && (
          <div className="loading active">
            <div className="spinner"></div>
            <p>Analyzing your dental image...</p>
          </div>
        )}
      </div>
    </section>
  )
}
