import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { issueService, IssueCreate } from '../services/api';
import './CreateIssue.css';

const CreateIssue: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<IssueCreate>({
    title: '',
    description: '',
    location: '',
    reporter_name: '',
    reporter_email: '',
    reporter_phone: '',
    image_url: '',
  });
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Upload image first if selected
      let imageUrl = formData.image_url;
      if (selectedImage) {
        setUploadingImage(true);
        try {
          const uploadResult = await issueService.uploadImage(selectedImage);
          imageUrl = uploadResult.url;
        } catch (uploadError) {
          console.error('Error uploading image:', uploadError);
          alert('Failed to upload image. Continuing without image...');
        } finally {
          setUploadingImage(false);
        }
      }

      // Create issue with image URL
      const issueData = { ...formData, image_url: imageUrl };
      const issue = await issueService.create(issueData);
      navigate(`/issues/${issue.id}`);
    } catch (error: any) {
      console.error('Error creating issue:', error);
      const errorMessage = error?.response?.data?.detail || error?.message || 'Failed to create issue. Please try again.';
      alert(`Error: ${errorMessage}\n\nMake sure the backend server is running at http://localhost:8000`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-issue">
      <div className="page-header">
        <h1>नई समस्या रिपोर्ट करें / Report a New Issue</h1>
        <p>नीचे दिए गए फॉर्म को भरकर नागरिक समस्या की रिपोर्ट करें। हमारा AI इसे स्वचालित रूप से वर्गीकृत और प्राथमिकता देगा।</p>
        <p>Fill out the form below to report a civic issue. Our AI will automatically categorize and prioritize it.</p>
      </div>

      <form onSubmit={handleSubmit} className="issue-form">
        <div className="form-group">
          <label htmlFor="title">शीर्षक / Title *</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            minLength={5}
            placeholder="समस्या का संक्षिप्त विवरण / Brief description of the issue"
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">विवरण / Description *</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            minLength={10}
            rows={6}
            placeholder="समस्या का विस्तृत विवरण... / Detailed description of the issue..."
          />
        </div>

        <div className="form-group">
          <label htmlFor="location">स्थान / Location</label>
          <input
            type="text"
            id="location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="पता, शहर, राज्य / Address, City, State"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="reporter_name">आपका नाम / Your Name</label>
            <input
              type="text"
              id="reporter_name"
              name="reporter_name"
              value={formData.reporter_name}
              onChange={handleChange}
              placeholder="वैकल्पिक / Optional"
            />
          </div>

          <div className="form-group">
            <label htmlFor="reporter_email">ईमेल / Email</label>
            <input
              type="email"
              id="reporter_email"
              name="reporter_email"
              value={formData.reporter_email}
              onChange={handleChange}
              placeholder="वैकल्पिक / Optional"
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="reporter_phone">फोन नंबर / Phone Number</label>
          <input
            type="tel"
            id="reporter_phone"
            name="reporter_phone"
            value={formData.reporter_phone}
            onChange={handleChange}
            placeholder="+91 9876543210 / वैकल्पिक / Optional"
            pattern="[+]?[0-9]{10,13}"
          />
        </div>

        <div className="form-group">
          <label htmlFor="issue_image">समस्या की तस्वीर / Issue Photo</label>
          <input
            type="file"
            id="issue_image"
            accept="image/*"
            onChange={handleImageChange}
            style={{ marginBottom: '1rem' }}
          />
          {imagePreview && (
            <div style={{ marginTop: '1rem' }}>
              <img
                src={imagePreview}
                alt="Preview"
                style={{
                  maxWidth: '100%',
                  maxHeight: '300px',
                  borderRadius: '8px',
                  border: '2px solid #e2e8f0',
                }}
              />
            </div>
          )}
          <p style={{ fontSize: '0.875rem', color: '#718096', marginTop: '0.5rem' }}>
            वैकल्पिक: समस्या की तस्वीर अपलोड करें / Optional: Upload a photo of the issue
          </p>
        </div>

        <div className="form-actions">
          <button
            type="button"
            onClick={() => navigate('/issues')}
            className="btn btn-secondary"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading || uploadingImage}
            className="btn btn-primary"
          >
            {uploadingImage ? 'Uploading Image...' : loading ? 'Submitting...' : 'Submit Issue'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateIssue;
