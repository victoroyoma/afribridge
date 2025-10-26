import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserIcon, FileTextIcon, CameraIcon, ShieldCheckIcon, ChevronRightIcon, UploadIcon, CheckCircleIcon, AlertCircleIcon } from 'lucide-react';
import { useWallet } from '../context/WalletContext';
export function KYC() {
  const navigate = useNavigate();
  const {
    updateKycStatus
  } = useWallet();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    nationality: '',
    address: '',
    city: '',
    postalCode: '',
    country: '',
    idType: 'passport',
    idNumber: '',
    idDocument: null as File | null,
    proofOfAddress: null as File | null,
    selfie: null as File | null,
    sourceOfFunds: '',
    occupation: '',
    annualIncome: '',
    purposeOfAccount: ''
  });
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, field: string) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({
        ...formData,
        [field]: e.target.files[0]
      });
    }
  };
  const handleSubmit = () => {
    updateKycStatus('pending');
    navigate('/profile');
  };
  const steps = [{
    id: 1,
    title: 'Personal Info',
    icon: UserIcon
  }, {
    id: 2,
    title: 'Documents',
    icon: FileTextIcon
  }, {
    id: 3,
    title: 'Verification',
    icon: CameraIcon
  }, {
    id: 4,
    title: 'Compliance',
    icon: ShieldCheckIcon
  }];
  return <div className="w-full min-h-screen pb-20 bg-gray-50">
      {/* Header */}
      <div className="px-4 pt-8 pb-12" style={{
      background: 'linear-gradient(135deg, #F59E0B 0%, #DC2626 50%, #0891B2 100%)'
    }}>
        <div className="max-w-md mx-auto">
          <h1 className="text-3xl font-bold text-white mb-2">
            KYC Verification
          </h1>
          <p className="text-white/90">
            Complete verification to unlock full access
          </p>
        </div>
      </div>
      <div className="px-4 -mt-6 max-w-md mx-auto">
        {/* Progress Steps */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 mb-6">
          <div className="flex items-center justify-between mb-6">
            {steps.map((step, index) => {
            const Icon = step.icon;
            const isCompleted = currentStep > step.id;
            const isCurrent = currentStep === step.id;
            return <div key={step.id} className="flex items-center flex-1">
                  <div className="flex flex-col items-center flex-1">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${isCompleted ? 'bg-green-600' : isCurrent ? 'bg-teal-600' : 'bg-gray-200'}`}>
                      {isCompleted ? <CheckCircleIcon className="w-6 h-6 text-white" /> : <Icon className={`w-6 h-6 ${isCurrent ? 'text-white' : 'text-gray-400'}`} />}
                    </div>
                    <p className={`text-xs text-center ${isCurrent ? 'text-teal-600 font-semibold' : 'text-gray-600'}`}>
                      {step.title}
                    </p>
                  </div>
                  {index < steps.length - 1 && <div className={`h-0.5 flex-1 mx-2 ${isCompleted ? 'bg-green-600' : 'bg-gray-200'}`} />}
                </div>;
          })}
          </div>
        </div>
        {/* Step 1: Personal Information */}
        {currentStep === 1 && <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Personal Information
            </h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    First Name
                  </label>
                  <input type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-600 focus:border-transparent" placeholder="John" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Last Name
                  </label>
                  <input type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-600 focus:border-transparent" placeholder="Doe" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Date of Birth
                </label>
                <input type="date" name="dateOfBirth" value={formData.dateOfBirth} onChange={handleInputChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-600 focus:border-transparent" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Nationality
                </label>
                <select name="nationality" value={formData.nationality} onChange={handleInputChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-600 focus:border-transparent">
                  <option value="">Select nationality</option>
                  <option value="NG">Nigeria</option>
                  <option value="KE">Kenya</option>
                  <option value="GH">Ghana</option>
                  <option value="ZA">South Africa</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Street Address
                </label>
                <input type="text" name="address" value={formData.address} onChange={handleInputChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-600 focus:border-transparent" placeholder="123 Main Street" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    City
                  </label>
                  <input type="text" name="city" value={formData.city} onChange={handleInputChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-600 focus:border-transparent" placeholder="Lagos" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Postal Code
                  </label>
                  <input type="text" name="postalCode" value={formData.postalCode} onChange={handleInputChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-600 focus:border-transparent" placeholder="100001" />
                </div>
              </div>
            </div>
          </div>}
        {/* Step 2: Documents */}
        {currentStep === 2 && <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Identity Documents
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  ID Document Type
                </label>
                <select name="idType" value={formData.idType} onChange={handleInputChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-600 focus:border-transparent">
                  <option value="passport">Passport</option>
                  <option value="national_id">National ID</option>
                  <option value="drivers_license">Driver's License</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  ID Number
                </label>
                <input type="text" name="idNumber" value={formData.idNumber} onChange={handleInputChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-600 focus:border-transparent" placeholder="Enter ID number" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Upload ID Document
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-teal-600 transition-colors cursor-pointer">
                  <input type="file" accept="image/*,.pdf" onChange={e => handleFileChange(e, 'idDocument')} className="hidden" id="idDocument" />
                  <label htmlFor="idDocument" className="cursor-pointer">
                    <UploadIcon className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600 mb-1">
                      {formData.idDocument ? formData.idDocument.name : 'Click to upload or drag and drop'}
                    </p>
                    <p className="text-xs text-gray-500">
                      PNG, JPG or PDF (max. 10MB)
                    </p>
                  </label>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Proof of Address
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-teal-600 transition-colors cursor-pointer">
                  <input type="file" accept="image/*,.pdf" onChange={e => handleFileChange(e, 'proofOfAddress')} className="hidden" id="proofOfAddress" />
                  <label htmlFor="proofOfAddress" className="cursor-pointer">
                    <UploadIcon className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600 mb-1">
                      {formData.proofOfAddress ? formData.proofOfAddress.name : 'Upload utility bill or bank statement'}
                    </p>
                    <p className="text-xs text-gray-500">
                      Document must be less than 3 months old
                    </p>
                  </label>
                </div>
              </div>
            </div>
          </div>}
        {/* Step 3: Selfie Verification */}
        {currentStep === 3 && <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Selfie Verification
            </h3>
            <div className="space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                <div className="flex items-start gap-2">
                  <AlertCircleIcon className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-blue-900 mb-1">
                      Selfie Requirements
                    </p>
                    <ul className="text-sm text-blue-800 space-y-1">
                      <li>• Take a clear photo of your face</li>
                      <li>• Remove glasses and hats</li>
                      <li>• Ensure good lighting</li>
                      <li>• Look directly at the camera</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Upload Selfie
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-teal-600 transition-colors cursor-pointer">
                  <input type="file" accept="image/*" onChange={e => handleFileChange(e, 'selfie')} className="hidden" id="selfie" />
                  <label htmlFor="selfie" className="cursor-pointer">
                    <CameraIcon className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600 mb-1">
                      {formData.selfie ? formData.selfie.name : 'Click to take or upload selfie'}
                    </p>
                    <p className="text-xs text-gray-500">
                      PNG or JPG (max. 5MB)
                    </p>
                  </label>
                </div>
              </div>
            </div>
          </div>}
        {/* Step 4: Compliance */}
        {currentStep === 4 && <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Compliance Information
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Source of Funds
                </label>
                <select name="sourceOfFunds" value={formData.sourceOfFunds} onChange={handleInputChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-600 focus:border-transparent">
                  <option value="">Select source</option>
                  <option value="employment">Employment/Salary</option>
                  <option value="business">Business Income</option>
                  <option value="investment">Investment Returns</option>
                  <option value="savings">Savings</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Occupation
                </label>
                <input type="text" name="occupation" value={formData.occupation} onChange={handleInputChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-600 focus:border-transparent" placeholder="e.g., Software Engineer" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Annual Income Range
                </label>
                <select name="annualIncome" value={formData.annualIncome} onChange={handleInputChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-600 focus:border-transparent">
                  <option value="">Select range</option>
                  <option value="0-10k">$0 - $10,000</option>
                  <option value="10k-50k">$10,000 - $50,000</option>
                  <option value="50k-100k">$50,000 - $100,000</option>
                  <option value="100k+">$100,000+</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Purpose of Account
                </label>
                <textarea name="purposeOfAccount" value={formData.purposeOfAccount} onChange={handleInputChange} rows={3} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-600 focus:border-transparent" placeholder="Describe how you plan to use this account" />
              </div>
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <p className="text-sm text-amber-800">
                  By submitting, you confirm that all information provided is
                  accurate and you agree to our Terms of Service and Privacy
                  Policy.
                </p>
              </div>
            </div>
          </div>}
        {/* Navigation Buttons */}
        <div className="flex gap-3 mb-6">
          {currentStep > 1 && <button onClick={() => setCurrentStep(currentStep - 1)} className="flex-1 bg-white hover:bg-gray-50 text-gray-700 font-semibold py-3 px-4 rounded-xl border-2 border-gray-300 transition-colors">
              Previous
            </button>}
          {currentStep < 4 ? <button onClick={() => setCurrentStep(currentStep + 1)} className="flex-1 bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-4 rounded-xl transition-colors flex items-center justify-center gap-2">
              Next
              <ChevronRightIcon className="w-5 h-5" />
            </button> : <button onClick={handleSubmit} className="flex-1 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white font-bold py-3 px-4 rounded-xl transition-all duration-150 active:scale-95 flex items-center justify-center gap-2">
              <ShieldCheckIcon className="w-5 h-5" />
              Submit for Review
            </button>}
        </div>
        {/* Info Card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-3">Why KYC?</h3>
          <div className="space-y-3 text-sm text-gray-600">
            <p>
              KYC (Know Your Customer) verification helps us comply with
              regulatory requirements and protect our community from fraud.
            </p>
            <p>
              Your information is encrypted and stored securely. We never share
              your personal data with third parties without your consent.
            </p>
            <p className="text-xs text-gray-500 mt-4">
              Verification typically takes 24-48 hours. You'll receive an email
              once your application is reviewed.
            </p>
          </div>
        </div>
      </div>
    </div>;
}