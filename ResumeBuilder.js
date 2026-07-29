import React, { useState } from 'react';
import './ResumeBuilder.css'; // New CSS file for template-specific styles

function ResumeBuilder({ template = 'classic' }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    summary: '',
    experience: [{ title: '', company: '', duration: '', description: '' }],
    education: [{ degree: '', school: '', year: '' }],
    skills: [''],
  });

  const handleChange = (e, index, section) => {
    const { name, value } = e.target;
    if (section) {
      const updatedSection = [...formData[section]];
      updatedSection[index][name] = value;
      setFormData({ ...formData, [section]: updatedSection });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const addField = (section) => {
    const newField =
      section === 'experience'
        ? { title: '', company: '', duration: '', description: '' }
        : section === 'education'
        ? { degree: '', school: '', year: '' }
        : '';
    if (section === 'skills') {
      setFormData({ ...formData, skills: [...formData.skills, ''] });
    } else {
      setFormData({
        ...formData,
        [section]: [...formData[section], newField],
      });
    }
  };

  const saveResume = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        alert('Please sign in to save your resume.');
        return;
      }

      const resumeData = { ...formData, template };
      console.log('Sending resume data:', resumeData);

      const saveResponse = await fetch('http://localhost:5000/api/save-resume', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(resumeData),
      });

      if (!saveResponse.ok) {
        throw new Error('Failed to save resume');
      }

      const pdfResponse = await fetch('http://localhost:5000/api/generate-pdf', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(resumeData),
      });

      if (pdfResponse.ok) {
        const blob = await pdfResponse.blob();
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'resume.pdf';
        link.click();
        window.URL.revokeObjectURL(url);
      } else {
        throw new Error('Failed to generate PDF');
      }
    } catch (error) {
      console.error('Error saving resume:', error);
      alert('An error occurred while saving your resume.');
    }
  };

  return (
    <div className="resume-builder">
      <h1>{template.charAt(0).toUpperCase() + template.slice(1)} Resume Builder</h1>
      <div className="container">
        <div className="form-section">
          <input name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} />
          <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} />
          <input name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} />
          <textarea name="summary" placeholder="Professional Summary" value={formData.summary} onChange={handleChange} />
          <h3>Experience</h3>
          {formData.experience.map((exp, index) => (
            <div key={index} className="section-item">
              <input
                name="title"
                placeholder="Job Title"
                value={exp.title}
                onChange={(e) => handleChange(e, index, 'experience')}
              />
              <input
                name="company"
                placeholder="Company"
                value={exp.company}
                onChange={(e) => handleChange(e, index, 'experience')}
              />
              <input
                name="duration"
                placeholder="Duration"
                value={exp.duration}
                onChange={(e) => handleChange(e, index, 'experience')}
              />
              <textarea
                name="description"
                placeholder="Description"
                value={exp.description}
                onChange={(e) => handleChange(e, index, 'experience')}
              />
            </div>
          ))}
          <button onClick={() => addField('experience')}>Add Experience</button>
          <h3>Education</h3>
          {formData.education.map((edu, index) => (
            <div key={index} className="section-item">
              <input
                name="degree"
                placeholder="Degree"
                value={edu.degree}
                onChange={(e) => handleChange(e, index, 'education')}
              />
              <input
                name="school"
                placeholder="School"
                value={edu.school}
                onChange={(e) => handleChange(e, index, 'education')}
              />
              <input
                name="year"
                placeholder="Year"
                value={edu.year}
                onChange={(e) => handleChange(e, index, 'education')}
              />
            </div>
          ))}
          <button onClick={() => addField('education')}>Add Education</button>
          <h3>Skills</h3>
          {formData.skills.map((skill, index) => (
            <input
              key={index}
              type="text"
              placeholder="Skill"
              value={skill}
              onChange={(e) => {
                const updatedSkills = [...formData.skills];
                updatedSkills[index] = e.target.value;
                setFormData({ ...formData, skills: updatedSkills });
              }}
            />
          ))}
          <button onClick={() => addField('skills')}>Add Skill</button>
          <button onClick={saveResume}>Save & Download PDF</button>
        </div>
        <div className="resume-preview">
          <div className={`resume resume-${template}`}>
            {template === 'modern' ? (
              <div className="modern-layout">
                <div className="modern-sidebar">
                  <h1>{formData.name || 'Your Name'}</h1>
                  <p>{formData.email || 'email@example.com'}</p>
                  <p>{formData.phone || '123-456-7890'}</p>
                  <h2>Skills</h2>
                  <ul>
                    {formData.skills.map((skill, index) => (
                      <li key={index}>{skill || 'Skill'}</li>
                    ))}
                  </ul>
                </div>
                <div className="modern-content">
                  <div className="resume-section">
                    <h2>Summary</h2>
                    <p>{formData.summary || 'A brief professional summary...'}</p>
                  </div>
                  <div className="resume-section">
                    <h2>Experience</h2>
                    {formData.experience.map((exp, index) => (
                      <div key={index} className="resume-item">
                        <h3>{exp.title || 'Job Title'} - {exp.company || 'Company'}</h3>
                        <p>{exp.duration || 'Duration'}</p>
                        <p>{exp.description || 'Description'}</p>
                      </div>
                    ))}
                  </div>
                  <div className="resume-section">
                    <h2>Education</h2>
                    {formData.education.map((edu, index) => (
                      <div key={index} className="resume-item">
                        <h3>{edu.degree || 'Degree'}</h3>
                        <p>{edu.school || 'School'} - {edu.year || 'Year'}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : template === 'creative' ? (
              <div className="creative-layout">
                <div className="creative-header">
                  <h1>{formData.name || 'Your Name'}</h1>
                  <p>{formData.email || 'email@example.com'} | {formData.phone || '123-456-7890'}</p>
                </div>
                <div className="resume-section">
                  <h2>Summary</h2>
                  <p>{formData.summary || 'A brief professional summary...'}</p>
                </div>
                <div className="resume-section">
                  <h2>Experience</h2>
                  {formData.experience.map((exp, index) => (
                    <div key={index} className="resume-item">
                      <h3>{exp.title || 'Job Title'} - {exp.company || 'Company'}</h3>
                      <p>{exp.duration || 'Duration'}</p>
                      <p>{exp.description || 'Description'}</p>
                    </div>
                  ))}
                </div>
                <div className="resume-section">
                  <h2>Education</h2>
                  {formData.education.map((edu, index) => (
                    <div key={index} className="resume-item">
                      <h3>{edu.degree || 'Degree'}</h3>
                      <p>{edu.school || 'School'} - {edu.year || 'Year'}</p>
                    </div>
                  ))}
                </div>
                <div className="resume-section">
                  <h2>Skills</h2>
                  <ul>
                    {formData.skills.map((skill, index) => (
                      <li key={index}>{skill || 'Skill'}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="classic-layout">
                <div className="resume-header">
                  <h1>{formData.name || 'Your Name'}</h1>
                  <p>{formData.email || 'email@example.com'} | {formData.phone || '123-456-7890'}</p>
                </div>
                <div className="resume-section">
                  <h2>Summary</h2>
                  <p>{formData.summary || 'A brief professional summary...'}</p>
                </div>
                <div className="resume-section">
                  <h2>Experience</h2>
                  {formData.experience.map((exp, index) => (
                    <div key={index} className="resume-item">
                      <h3>{exp.title || 'Job Title'} - {exp.company || 'Company'}</h3>
                      <p>{exp.duration || 'Duration'}</p>
                      <p>{exp.description || 'Description'}</p>
                    </div>
                  ))}
                </div>
                <div className="resume-section">
                  <h2>Education</h2>
                  {formData.education.map((edu, index) => (
                    <div key={index} className="resume-item">
                      <h3>{edu.degree || 'Degree'}</h3>
                      <p>{edu.school || 'School'} - {edu.year || 'Year'}</p>
                    </div>
                  ))}
                </div>
                <div className="resume-section">
                  <h2>Skills</h2>
                  <ul>
                    {formData.skills.map((skill, index) => (
                      <li key={index}>{skill || 'Skill'}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResumeBuilder;