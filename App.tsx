
import React, { useState } from 'react';
import { TalentFormData, FormStatus } from './types';
import { 
  PRIMARY_ROLES, 
  EXPERIENCE_YEARS, 
  EMPLOYMENT_TYPES, 
  LANGUAGES, 
  FRAMEWORKS, 
  START_DATES 
} from './constants';
import { 
  Card, 
  SectionTitle, 
  TextInput, 
  RadioGroup, 
  CheckboxGroup, 
  RatingScale,
  InputLabel
} from './components/UI';
import { analyzeProfile } from './services/geminiService';

const INITIAL_DATA: TalentFormData = {
  fullName: '',
  email: '',
  phone: '',
  location: '',
  primaryRole: '',
  yearsExperience: '',
  employmentPreference: [],
  languages: [],
  otherLanguage: '',
  frameworks: [],
  otherFramework: '',
  problemSolvingRating: 3,
  communicationRating: 3,
  githubUrl: '',
  portfolioUrl: '',
  linkedinUrl: '',
  cvFileName: '',
  salaryExpectation: '',
  startDate: '',
  additionalNotes: '',
  confirmedTechnicalTest: false
};

const App: React.FC = () => {
  const [formData, setFormData] = useState<TalentFormData>(INITIAL_DATA);
  const [status, setStatus] = useState<FormStatus>(FormStatus.IDLE);
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData(prev => ({ ...prev, cvFileName: e.target.files![0].name }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.confirmedTechnicalTest) {
      alert("Please confirm you will take the technical test to proceed.");
      return;
    }

    setStatus(FormStatus.SUBMITTING);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      const summary = await analyzeProfile(formData);
      setAnalysisResult(summary);
      setStatus(FormStatus.SUCCESS);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      console.error(error);
      setStatus(FormStatus.ERROR);
    }
  };

  if (status === FormStatus.SUCCESS) {
    return (
      <div className="min-h-screen bg-slate-50 py-20 px-4 flex flex-col items-center">
        <div className="max-w-xl w-full">
          <Card className="text-center py-16 border-slate-300">
            <div className="mb-8 flex justify-center">
              <div className="w-20 h-20 bg-slate-900 rounded-full flex items-center justify-center border border-slate-900">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
            <h1 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">Application Received</h1>
            <p className="text-slate-700 mb-10 text-lg">
              Thank you, <span className="text-slate-900 font-bold underline decoration-blue-500 decoration-4">{formData.fullName}</span>. Your profile is live.
            </p>
            
            <div className="bg-slate-900 rounded-[2rem] p-8 mb-10 text-left border border-slate-800">
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-400 mb-4">AI Talent Analysis</h3>
              <p className="text-white leading-relaxed text-sm font-medium italic">
                "{analysisResult}"
              </p>
            </div>

            <div className="space-y-6">
              <a 
                href="https://example.com/test" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block bg-slate-900 text-white px-12 py-5 rounded-full font-bold hover:bg-black transition-all text-base ring-offset-4 focus:ring-4 ring-slate-900"
              >
                Begin Technical Test
              </a>
              <button 
                onClick={() => { setStatus(FormStatus.IDLE); setFormData(INITIAL_DATA); }}
                className="block w-full text-slate-500 hover:text-slate-900 text-[10px] font-black uppercase tracking-widest transition-colors"
              >
                Start Over
              </button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-16 px-4">
      <div className="max-w-2xl mx-auto">
        <header className="mb-16 text-center">
          <h1 className="text-5xl font-black text-slate-900 tracking-tighter mb-4">Talent Intake</h1>
        </header>

        <form onSubmit={handleSubmit}>
          {/* SECTION 1 */}
          <Card>
            <SectionTitle title="Identity" subtitle="Step 01" />
            <div className="space-y-4">
              <TextInput 
                label="Full Name" 
                name="fullName" 
                value={formData.fullName} 
                onChange={handleInputChange} 
                required 
                placeholder="Required"
              />
              <TextInput 
                label="Email" 
                name="email" 
                value={formData.email} 
                onChange={handleInputChange} 
                required 
                type="email"
                placeholder="Email address"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
                <TextInput 
                  label="Phone" 
                  name="phone" 
                  value={formData.phone} 
                  onChange={handleInputChange} 
                  required 
                  placeholder="Mobile preferred"
                />
                <TextInput 
                  label="Location" 
                  name="location" 
                  value={formData.location} 
                  onChange={handleInputChange} 
                  required 
                  placeholder="City, Country"
                />
              </div>
            </div>
          </Card>

          {/* SECTION 2 */}
          <Card>
            <SectionTitle title="Experience" subtitle="Step 02" />
            <RadioGroup 
              label="Primary role" 
              name="primaryRole"
              options={PRIMARY_ROLES}
              selectedValue={formData.primaryRole}
              onChange={(v) => setFormData(p => ({ ...p, primaryRole: v }))}
              required
            />
            <RadioGroup 
              label="Years Active" 
              name="yearsExperience"
              options={EXPERIENCE_YEARS}
              selectedValue={formData.yearsExperience}
              onChange={(v) => setFormData(p => ({ ...p, yearsExperience: v }))}
              required
            />
            <CheckboxGroup 
              label="Contract Prefs" 
              options={EMPLOYMENT_TYPES}
              selectedValues={formData.employmentPreference}
              onChange={(v) => setFormData(p => ({ ...p, employmentPreference: v }))}
            />
          </Card>

          {/* SECTION 3 */}
          <Card>
            <SectionTitle title="Technical Stack" subtitle="Step 03" />
            <CheckboxGroup 
              label="Languages" 
              options={LANGUAGES}
              selectedValues={formData.languages}
              onChange={(v) => setFormData(p => ({ ...p, languages: v }))}
            />
            <TextInput 
              label="Other Languages" 
              name="otherLanguage" 
              value={formData.otherLanguage} 
              onChange={handleInputChange} 
              placeholder="List any others"
            />
            
            <CheckboxGroup 
              label="Primary Frameworks" 
              options={FRAMEWORKS}
              selectedValues={formData.frameworks}
              onChange={(v) => setFormData(p => ({ ...p, frameworks: v }))}
            />
            <TextInput 
              label="Other Stack Elements" 
              name="otherFramework" 
              value={formData.otherFramework} 
              onChange={handleInputChange} 
              placeholder="e.g. AWS, Redis"
            />

            <RatingScale 
              label="Problem-solving Ability" 
              value={formData.problemSolvingRating} 
              onChange={(v) => setFormData(p => ({ ...p, problemSolvingRating: v }))} 
            />
            <RatingScale 
              label="Communication" 
              value={formData.communicationRating} 
              onChange={(v) => setFormData(p => ({ ...p, communicationRating: v }))} 
            />
          </Card>

          {/* SECTION 4 */}
          <Card>
            <SectionTitle title="Social & Docs" subtitle="Step 04" />
            <div className="space-y-4">
              <TextInput 
                label="GitHub URL" 
                name="githubUrl" 
                value={formData.githubUrl} 
                onChange={handleInputChange} 
                placeholder="github.com/..."
              />
              <TextInput 
                label="Portfolio" 
                name="portfolioUrl" 
                value={formData.portfolioUrl} 
                onChange={handleInputChange} 
                placeholder="personal-site.com"
              />
              <TextInput 
                label="LinkedIn" 
                name="linkedinUrl" 
                value={formData.linkedinUrl} 
                onChange={handleInputChange} 
                placeholder="linkedin.com/in/..."
              />
              <div className="mb-5">
                <InputLabel label="Upload CV (PDF/DOCX)" />
                <div className="border-2 border-slate-200 border-dashed rounded-[1.5rem] p-10 bg-white flex items-center justify-center transition-all hover:bg-slate-50 hover:border-slate-900 group">
                  <input 
                    type="file" 
                    onChange={handleFileChange}
                    className="hidden" 
                    id="cv-upload"
                  />
                  <label htmlFor="cv-upload" className="cursor-pointer flex flex-col items-center">
                    <svg className="w-10 h-10 text-slate-300 group-hover:text-slate-900 mb-4 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
                    </svg>
                    <span className="text-sm text-slate-500 font-black uppercase tracking-widest group-hover:text-slate-900 transition-colors">
                      {formData.cvFileName || "Attach Document"}
                    </span>
                  </label>
                </div>
              </div>
            </div>
          </Card>

          {/* SECTION 5 */}
          <Card>
            <SectionTitle title="Expectations" subtitle="Step 05" />
            <TextInput 
              label="Annual Salary Range (Gross)" 
              name="salaryExpectation" 
              value={formData.salaryExpectation} 
              onChange={handleInputChange} 
              placeholder="e.g. $120k - $140k"
            />
            <RadioGroup 
              label="Earliest Start" 
              name="startDate"
              options={START_DATES}
              selectedValue={formData.startDate}
              onChange={(v) => setFormData(p => ({ ...p, startDate: v }))}
            />
          </Card>

          {/* SECTION 6 */}
          <Card>
            <SectionTitle title="Context" subtitle="Step 06" />
            <TextInput 
              label="Additional Context" 
              name="additionalNotes" 
              value={formData.additionalNotes} 
              onChange={handleInputChange} 
              multiline
              placeholder="Tell us something your CV doesn't..."
            />
          </Card>

          {/* SECTION 7 */}
          <Card className="border-slate-900 bg-slate-900 text-white">
            <SectionTitle title="Confirmation" />
            <p className="text-sm text-slate-300 mb-8 leading-relaxed font-medium">
              A standard technical assessment is required for final verification. 
              By checking the box below, you agree to complete it within 48 hours of submission.
            </p>
            
            <button
              type="button"
              onClick={() => {
                const confirmed = formData.confirmedTechnicalTest;
                setFormData(p => ({ ...p, confirmedTechnicalTest: !confirmed }));
              }}
              className={`w-full flex items-center space-x-6 p-6 rounded-[1.5rem] border-2 transition-all text-left
                ${formData.confirmedTechnicalTest 
                  ? 'bg-white border-white' 
                  : 'bg-slate-800 border-slate-700 hover:border-slate-400'}`}
            >
              <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all
                ${formData.confirmedTechnicalTest ? 'bg-slate-900 border-slate-900' : 'bg-transparent border-slate-600'}`}>
                {formData.confirmedTechnicalTest && (
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
              <div>
                <span className={`block text-lg font-black tracking-tight ${formData.confirmedTechnicalTest ? 'text-slate-900' : 'text-white'}`}>
                  I confirm the assessment
                </span>
                <span className={`block text-[10px] uppercase tracking-widest font-black ${formData.confirmedTechnicalTest ? 'text-slate-500' : 'text-slate-400'}`}>
                  Required Action
                </span>
              </div>
            </button>
          </Card>

          <div className="flex flex-col items-center mb-24 mt-16">
            <button
              type="submit"
              disabled={status === FormStatus.SUBMITTING}
              className={`w-full md:w-auto px-20 py-6 rounded-full font-black text-white transition-all text-lg tracking-tight
                ${status === FormStatus.SUBMITTING 
                  ? 'bg-slate-400 cursor-not-allowed' 
                  : 'bg-slate-900 hover:bg-black hover:scale-[1.02] active:scale-95'}`}
            >
              {status === FormStatus.SUBMITTING ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-4 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing Application
                </span>
              ) : "Submit Profile →"}
            </button>
            <p className="mt-8 text-[11px] text-slate-400 uppercase tracking-[0.4em] font-black">Encrypted Endpoint</p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default App;
