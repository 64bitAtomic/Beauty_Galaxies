import React, { useCallback } from 'react';
import { motion } from "framer-motion";
import { FiUploadCloud, FiArrowLeft, FiPlus, FiFileText, FiXCircle } from "react-icons/fi";
import { SectionTitle, FormField, Textarea, Input, GradientButton, GhostButton } from '../ui/UIComponents';

const Step4Portfolio = ({ 
  portfolio, 
  setPortfolio, 
  isLocked, 
  onBack, 
  onSave, 
  stepVariants 
}) => {

  const handlePortfolioFileDrop = useCallback((acceptedFiles) => {
    const files = Array.from(acceptedFiles);
    if (portfolio.gallery.length + files.length > 8) {
      alert("Maximum 8 gallery images allowed!");
      return;
    }
    setPortfolio(prev => ({ ...prev, gallery: [...prev.gallery, ...files] }));
  }, [portfolio.gallery, setPortfolio]);

  // --- AWARDS LOGIC ---

  // Update text input for an award's title
  const handleAwardTextChange = (index, value) => {
    const updatedAwards = [...portfolio.awards];
    updatedAwards[index].title = value;
    setPortfolio(prev => ({ ...prev, awards: updatedAwards }));
  };

  // Handle a new file upload for an award
  const handleAwardFileChange = (index, file) => {
    if (!file) return;
    const updatedAwards = [...portfolio.awards];
    const fileType = file.type.startsWith('image/') ? 'image' : (file.type === 'application/pdf' ? 'pdf' : 'other');
    updatedAwards[index] = { ...updatedAwards[index], file: file, file_type: fileType };
    setPortfolio(prev => ({ ...prev, awards: updatedAwards }));
  };
  
  // Remove the file associated with an award
  const removeAwardFile = (index) => {
    const updatedAwards = [...portfolio.awards];
    updatedAwards[index] = { ...updatedAwards[index], file: null, file_type: null };
    setPortfolio(prev => ({ ...prev, awards: updatedAwards }));
  };

  // Add a new empty award slot
  const addAward = () => {
    setPortfolio(prev => ({
      ...prev, 
      awards: [...prev.awards, { title: "", file: null, file_type: null }]
    }));
  };

  // --- RENDER ---

  return (
    <motion.div 
      key="step4" 
      variants={stepVariants} 
      initial="hidden" 
      animate="visible" 
      exit="exit"
    >
      <SectionTitle step={4} title="Gallery & Awards" />
      <div className="space-y-8">
        
        {/* About Me Section */}
        <FormField label="About Me / Bio">
          <Textarea 
            placeholder="Describe your experience, style, and what makes your service unique." 
            value={portfolio.aboutMe} 
            onChange={e => setPortfolio({ ...portfolio, aboutMe: e.target.value })} 
            disabled={isLocked} 
          />
        </FormField>

        {/* Gallery Section */}
        <div>
          <h4 className="font-semibold mb-3 dark:text-gray-50">Upload Your Portfolio (Max 8)</h4>
          {!isLocked && (
            <label
              className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-pink-300 dark:border-purple-400 rounded-2xl cursor-pointer bg-white/50 dark:bg-gray-700/50 hover:bg-pink-50 dark:hover:bg-gray-700 transition-colors"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => { 
                e.preventDefault(); 
                handlePortfolioFileDrop(e.dataTransfer.files); 
              }}
            >
              <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center text-gray-500 dark:text-gray-400">
                <FiUploadCloud size={40} className="mb-3 text-pink-400 dark:text-purple-300" />
                <p className="font-bold">Drag & drop files here</p>
                <p className="text-sm">or click to browse</p>
              </div>
              <input 
                type="file" 
                multiple 
                className="hidden" 
                onChange={e => handlePortfolioFileDrop(e.target.files)} 
              />
            </label>
          )}
          {console.log(portfolio.gallery)}
          {portfolio.gallery.length > 0 && (
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {portfolio.gallery.map((img, idx) => (
                <img
                  key={idx}
                  src={img instanceof File ? URL.createObjectURL(img) : `http://localhost:5000/uploads/${img}`}
                  alt="portfolio preview"
                  className="w-full h-32 object-cover rounded-lg shadow-md"
                />
              ))}
            </div>
          )}
        </div>

        {/* Awards Section */}
        <div>
          <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-3">Awards & Certifications</h4>
          <div className="space-y-4">
            {portfolio.awards.map((award, idx) => {
              // Determine file source: new upload (File object) or existing (string from DB)
              const isFileObject = award.file instanceof File;
              const fileUrl = isFileObject 
                ? URL.createObjectURL(award.file) 
                : (award.file ? `http://localhost:5000/uploads/${award.file}` : null);
              const fileType = isFileObject ? award.file.type : award.file_type;
              
              return (
                <div key={idx} className="flex flex-col sm:flex-row items-center gap-4 p-4 bg-gray-50 dark:bg-gray-900/40 rounded-lg">
                  <Input
                    type="text"
                    placeholder="Award Name or Certificate Title"
                    value={award.title}
                    onChange={(e) => handleAwardTextChange(idx, e.target.value)}
                    disabled={isLocked}
                    className="flex-1"
                  />
                  
                  <div className="w-full sm:w-auto">
                    {fileUrl ? (
                      // Display preview if a file exists
                      <div className="flex items-center gap-3 p-2 border rounded-md dark:border-gray-600">
                        {fileType.startsWith('image') ? (
                          <img src={fileUrl} alt="award preview" className="w-12 h-12 object-cover rounded-md" />
                        ) : (
                          <a href={fileUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-blue-500 hover:underline">
                            <FiFileText size={30} />
                            <span className="text-sm truncate w-24">{isFileObject ? award.file.name : award.file}</span>
                          </a>
                        )}
                        {!isLocked && (
                          <button onClick={() => removeAwardFile(idx)} className="text-red-500 hover:text-red-700">
                            <FiXCircle size={20} />
                          </button>
                        )}
                      </div>
                    ) : (
                      // Display file input if no file exists
                      <Input
                        type="file"
                        accept="image/*,.pdf"
                        onChange={(e) => handleAwardFileChange(idx, e.target.files[0])}
                        disabled={isLocked}
                      />
                    )}
                  </div>
                </div>
              );
            })}
            
            {!isLocked && (
              <GhostButton onClick={addAward} className="w-full">
                <span className="flex items-center justify-center">
                  <FiPlus className="mr-2" /> Add Award
                </span>
              </GhostButton>
            )}
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center pt-4">
          <GhostButton onClick={onBack}>
            <span className="flex items-center">
              <FiArrowLeft className="mr-2" /> Back
            </span>
          </GhostButton>
          <GradientButton onClick={onSave} disabled={isLocked}>
            Save Profile
          </GradientButton>
        </div>
      </div>
    </motion.div>
  );
};

export default Step4Portfolio;