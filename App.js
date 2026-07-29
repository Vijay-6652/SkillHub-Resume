import React, { useState, Component } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import SignIn from './components/SignIn';
import Register from './components/Register';
import ResumeBuilder from './components/ResumeBuilder';
import './App.css';

class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <div>Something went wrong. <a href="/">Go back to Home</a>.</div>;
    }
    return this.props.children;
  }
}

function App() {
  const [showBuilder, setShowBuilder] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  const handleTemplateSelect = (template) => {
    if (!localStorage.getItem('token')) {
      alert('Please sign in to use the resume builder.');
      window.location.href = '/signin';
      return;
    }
    setSelectedTemplate(template || 'classic');
    setShowBuilder(true);
  };

  return (
    <Router>
      <ErrorBoundary>
        <div className="app">
          <Header />
          <Routes>
            <Route
              path="/"
              element={
                showBuilder && selectedTemplate ? (
                  <ResumeBuilder template={selectedTemplate} />
                ) : (
                  <>
                    <section className="hero">
                      <h1>Create Your Professional Resume in Minutes</h1>
                      <p>Build a standout resume with SkillHub Resume – easy, fast, and tailored to you.</p>
                      <button onClick={() => document.getElementById('templates-section').scrollIntoView()}>
                        Create Resume
                      </button>
                    </section>
                    <section id="templates-section" className="templates-section">
                      <h2>ATS-Friendly Resume Templates</h2>
                      <div className="templates-container">
                        <div className="template-card">
                          <img
                            src="https://cdn.create.microsoft.com/catalog-assets/en-us/a6ce606f-4d1b-45e4-9923-de33195f45da/thumbnails/616/ats-bold-classic-resume-modern-simple-1-1-7230ce43def1.webp"
                            alt="Classic Template"
                          />
                          <h3>Classic</h3>
                          <p>A clean, timeless design optimized for ATS systems.</p>
                          <button onClick={() => handleTemplateSelect('classic')}>Use Template</button>
                        </div>
                        <div className="template-card">
                          <img
                            src="https://s3.eu-west-2.amazonaws.com/resumedone-eu-west-2-staging/UognkuyQL6-photo.png"
                            alt="Modern Template"
                          />
                          <h3>Modern</h3>
                          <p>A sleek, contemporary layout with ATS compatibility.</p>
                          <button onClick={() => handleTemplateSelect('modern')}>Use Template</button>
                        </div>
                        <div className="template-card">
                          <img
                            src="https://i.pinimg.com/736x/32/6d/42/326d424ce17faafbfd416e16e91f5357.jpg"
                            alt="Creative Template"
                          />
                          <h3>Creative</h3>
                          <p>A bold design for creative roles, still ATS-friendly.</p>
                          <button onClick={() => handleTemplateSelect('creative')}>Use Template</button>
                        </div>
                      </div>
                    </section>
                    <section id="about" className="about-section">
                      <h2>About SkillHub Resume</h2>
                      <div className="about-content">
                        <div className="about-item">
                          <h3>Our Mission</h3>
                          <p>Empower job seekers to confidently present their unique story.</p>
                        </div>
                        <div className="about-item">
                          <h3>Our Vision</h3>
                          <p>A world where everyone has tools to craft a resume that opens doors.</p>
                        </div>
                        <div className="about-item">
                          <h3>Why Choose Us</h3>
                          <p>ATS-optimized templates and intuitive design for all job seekers.</p>
                        </div>
                      </div>
                    </section>
                    <section className="ats-tracker-section">
                      <h2>Check Your Resume’s ATS Compatibility</h2>
                      <form className="ats-tracker-form">
                        <label htmlFor="resumeUpload">Upload Resume (PDF/DOCX)</label>
                        <input type="file" id="resumeUpload" accept=".pdf,.docx" />
                        <label htmlFor="resumeText">Or Paste Resume Text</label>
                        <textarea id="resumeText" placeholder="Paste your resume text here..."></textarea>
                        <button type="submit">Check ATS Friendliness</button>
                      </form>
                    </section>
                    <footer>
                      <p>© 2025 SkillHub Resume. All rights reserved.</p>
                    </footer>
                  </>
                )
              }
            />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/register" element={<Register />} />
            <Route path="/about" element={<div><h1>About Page</h1><p>Learn more about SkillHub Resume.</p></div>} />
            <Route path="/contact" element={<div><h1>Contact Page</h1><p>Contact us for support.</p></div>} />
            <Route path="*" element={<div><h1>404 - Page Not Found</h1><p>Go back to <a href="/">Home</a>.</p></div>} />
          </Routes>
        </div>
      </ErrorBoundary>
    </Router>
  );
}

export default App;