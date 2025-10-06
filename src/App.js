import React, { useState, useMemo } from 'react';
import { Upload, Download, Filter, Home, BarChart3, Users, MapPin, X } from 'lucide-react';
import Papa from 'papaparse';

const RentalSurveyPlatform = () => {
  const [activeTab, setActiveTab] = useState('survey');
  const [responses, setResponses] = useState([]);
  const [filters, setFilters] = useState({
    state: '',
    city: '',
    ageGroup: '',
    incomeRange: '',
    accommodation: ''
  });
  const [showFilters, setShowFilters] = useState(false);

  // Survey Form State
  const [formData, setFormData] = useState({
    timestamp: '',
    state: '',
    city: '',
    ageGroup: '',
    gender: '',
    income: '',
    profession: '',
    accommodation: '',
    rent: '',
    findProperty: '',
    rentIncrease: '',
    fairRentDifficulty: '',
    unclearHikes: '',
    limitedNegotiation: '',
    transparentRent: '',
    financialStress: '',
    affordable: '',
    transparencyRating: '',
    biggestFactors: '',
    indexValue: '',
    protectionFromHikes: '',
    trustIndex: '',
    regulatingFair: '',
    rentalExperience: '',
    additionalComments: ''
  });

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          setResponses(results.data);
          setActiveTab('dashboard');
        },
        error: (error) => {
          alert('Error parsing CSV: ' + error.message);
        }
      });
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newResponse = {
      ...formData,
      timestamp: new Date().toISOString()
    };
    setResponses(prev => [...prev, newResponse]);
    setFormData({
      timestamp: '',
      state: '',
      city: '',
      ageGroup: '',
      gender: '',
      income: '',
      profession: '',
      accommodation: '',
      rent: '',
      findProperty: '',
      rentIncrease: '',
      fairRentDifficulty: '',
      unclearHikes: '',
      limitedNegotiation: '',
      transparentRent: '',
      financialStress: '',
      affordable: '',
      transparencyRating: '',
      biggestFactors: '',
      indexValue: '',
      protectionFromHikes: '',
      trustIndex: '',
      regulatingFair: '',
      rentalExperience: '',
      additionalComments: ''
    });
    setActiveTab('dashboard');
    alert('Response submitted successfully!');
  };

  const filteredResponses = useMemo(() => {
    return responses.filter(response => {
      if (filters.state && response.state !== filters.state) return false;
      if (filters.city && response.city !== filters.city) return false;
      if (filters.ageGroup && response.ageGroup !== filters.ageGroup) return false;
      if (filters.incomeRange && response.income !== filters.incomeRange) return false;
      if (filters.accommodation && response.accommodation !== filters.accommodation) return false;
      return true;
    });
  }, [responses, filters]);

  const getUniqueValues = (field) => {
    return [...new Set(responses.map(r => r[field]).filter(Boolean))];
  };

  const downloadCSV = () => {
    const csv = Papa.unparse(filteredResponses);
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'rental_survey_responses.csv';
    a.click();
  };

  const clearFilters = () => {
    setFilters({
      state: '',
      city: '',
      ageGroup: '',
      incomeRange: '',
      accommodation: ''
    });
  };

  const stats = useMemo(() => {
    const total = filteredResponses.length;
    const affordable = filteredResponses.filter(r => r.affordable === 'Yes').length;
    const avgRating = filteredResponses.reduce((sum, r) => sum + (parseInt(r.indexValue) || 0), 0) / total || 0;
    return { total, affordable, avgRating: avgRating.toFixed(1) };
  }, [filteredResponses]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-blue-600 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Home className="w-8 h-8" />
              <div>
                <h1 className="text-2xl font-bold">India Rental Housing Survey</h1>
                <p className="text-blue-100 text-sm">National Database for Rental Price Transparency</p>
              </div>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => setActiveTab('survey')}
                className={`px-4 py-2 rounded-lg transition ${activeTab === 'survey' ? 'bg-white text-blue-600' : 'bg-blue-700 hover:bg-blue-800'}`}
              >
                Survey Form
              </button>
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`px-4 py-2 rounded-lg transition ${activeTab === 'dashboard' ? 'bg-white text-blue-600' : 'bg-blue-700 hover:bg-blue-800'}`}
              >
                Dashboard
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {activeTab === 'survey' && (
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Rental Housing Survey</h2>
              <p className="text-gray-600 mb-6">
                This survey helps us understand rental housing challenges across India. Your responses will contribute to creating a transparent Rental Price Index for your city.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Location */}
                <div className="border-b pb-6">
                  <h3 className="text-lg font-semibold text-gray-700 mb-4">Location Information</h3>
                  
                  <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2">State *</label>
                    <select
                      required
                      value={formData.state}
                      onChange={(e) => handleInputChange('state', e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select State</option>
                      <option value="Haryana">Haryana</option>
                      <option value="Delhi">Delhi</option>
                      <option value="Karnataka">Karnataka</option>
                      <option value="Maharashtra">Maharashtra</option>
                      <option value="Tamil Nadu">Tamil Nadu</option>
                      <option value="Telangana">Telangana</option>
                      <option value="Uttar Pradesh">Uttar Pradesh</option>
                      <option value="West Bengal">West Bengal</option>
                    </select>
                  </div>

                  <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2">City *</label>
                    <input
                      type="text"
                      required
                      value={formData.city}
                      onChange={(e) => handleInputChange('city', e.target.value)}
                      placeholder="e.g., Gurgaon, Bangalore, Mumbai"
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Demographics */}
                <div className="border-b pb-6">
                  <h3 className="text-lg font-semibold text-gray-700 mb-4">Section A: About You</h3>
                  
                  <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2">Age Group *</label>
                    <select
                      required
                      value={formData.ageGroup}
                      onChange={(e) => handleInputChange('ageGroup', e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select Age Group</option>
                      <option value="21-25 years">21-25 years</option>
                      <option value="26-30 years">26-30 years</option>
                      <option value="31-35 years">31-35 years</option>
                      <option value="36-45 years">36-45 years</option>
                      <option value="46 years and above">46 years and above</option>
                    </select>
                  </div>

                  <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2">Gender *</label>
                    <select
                      required
                      value={formData.gender}
                      onChange={(e) => handleInputChange('gender', e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Prefer not to say">Prefer not to say</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2">Monthly In-hand Income *</label>
                    <select
                      required
                      value={formData.income}
                      onChange={(e) => handleInputChange('income', e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select Income Range</option>
                      <option value="Below Rs. 30,000">Below Rs. 30,000</option>
                      <option value="Rs.30,001-Rs.50,000">Rs. 30,001-Rs. 50,000</option>
                      <option value="Rs.50,001-Rs.80,000">Rs. 50,001-Rs. 80,000</option>
                      <option value="Rs.80,001-Rs.1,20,000">Rs. 80,001-Rs. 1,20,000</option>
                      <option value="Rs.1,20,000 - Rs.1,50,000">Rs. 1,20,000-Rs. 1,50,000</option>
                      <option value="Above Rs. 1,50,000">Above Rs. 1,50,000</option>
                    </select>
                  </div>

                  <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2">Profession *</label>
                    <select
                      required
                      value={formData.profession}
                      onChange={(e) => handleInputChange('profession', e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select Profession</option>
                      <option value="IT/ Software Professional">IT/Software Professional</option>
                      <option value="Corporate Employee">Corporate Employee</option>
                      <option value="Service Worker">Service Worker</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2">Type of Accommodation *</label>
                    <select
                      required
                      value={formData.accommodation}
                      onChange={(e) => handleInputChange('accommodation', e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select Accommodation Type</option>
                      <option value="1 BHK Apartment">1 BHK Apartment</option>
                      <option value="2 BHK Apartment">2 BHK Apartment</option>
                      <option value="3 BHK or larger Apartment">3 BHK or larger Apartment</option>
                      <option value="Studio Apartment">Studio Apartment</option>
                      <option value="PG/ Co Living Space">PG/Co-Living Space</option>
                      <option value="Independent House/ Floor">Independent House/Floor</option>
                    </select>
                  </div>

                  <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2">Current Monthly Rent (excluding utilities) *</label>
                    <select
                      required
                      value={formData.rent}
                      onChange={(e) => handleInputChange('rent', e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select Rent Range</option>
                      <option value="Less than Rs. 15,000">Less than Rs. 15,000</option>
                      <option value="Rs. 15,001-Rs.25,000">Rs. 15,001-Rs. 25,000</option>
                      <option value="Rs.25,001-Rs.35,000">Rs. 25,001-Rs. 35,000</option>
                      <option value="Rs.35,001-Rs.50,000">Rs. 35,001-Rs. 50,000</option>
                      <option value="Rs.50,000-Rs.75,000">Rs. 50,000-Rs. 75,000</option>
                      <option value="Above Rs.75,000">Above Rs. 75,000</option>
                    </select>
                  </div>
                </div>

                {/* Rental Experience */}
                <div className="border-b pb-6">
                  <h3 className="text-lg font-semibold text-gray-700 mb-4">Section B: Your Rental Experience</h3>
                  
                  <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2">How did you find your current rental property? *</label>
                    <select
                      required
                      value={formData.findProperty}
                      onChange={(e) => handleInputChange('findProperty', e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select Option</option>
                      <option value="Online Platforms">Online Platforms (NoBroker, MagicBricks, 99acres)</option>
                      <option value="Social Media">Social Media</option>
                      <option value="Word of mouth/Referral">Word of mouth/Referral</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2">Have you experienced a rent increase in the last year? *</label>
                    <select
                      required
                      value={formData.rentIncrease}
                      onChange={(e) => handleInputChange('rentIncrease', e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select Option</option>
                      <option value="Yes, significant (>10%)">Yes, a significant rent increase (more than 10%)</option>
                      <option value="Yes, moderate (5-10%)">Yes, a moderate increase (5-10%)</option>
                      <option value="No, stable">No, my rent has been stable</option>
                      <option value="Haven't rented long">I haven't been renting for too long</option>
                    </select>
                  </div>

                  <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2">
                      Finding a reliable benchmark to know the fair rent for a property in my area is difficult. *
                    </label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map(num => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => handleInputChange('fairRentDifficulty', num.toString())}
                          className={`flex-1 py-2 rounded-lg border transition ${
                            formData.fairRentDifficulty === num.toString()
                              ? 'bg-blue-600 text-white border-blue-600'
                              : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'
                          }`}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>Strongly Disagree</span>
                      <span>Strongly Agree</span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2">
                      The reasons provided by landlords for rent hikes are often unclear or unjustified. *
                    </label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map(num => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => handleInputChange('unclearHikes', num.toString())}
                          className={`flex-1 py-2 rounded-lg border transition ${
                            formData.unclearHikes === num.toString()
                              ? 'bg-blue-600 text-white border-blue-600'
                              : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'
                          }`}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>Strongly Disagree</span>
                      <span>Strongly Agree</span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2">
                      I feel that I have limited power to negotiate the rent and other terms with my landlord. *
                    </label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map(num => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => handleInputChange('limitedNegotiation', num.toString())}
                          className={`flex-1 py-2 rounded-lg border transition ${
                            formData.limitedNegotiation === num.toString()
                              ? 'bg-blue-600 text-white border-blue-600'
                              : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'
                          }`}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>Strongly Disagree</span>
                      <span>Strongly Agree</span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2">
                      The final rent I pay is transparent and directly related to the property's condition, age, and amenities. *
                    </label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map(num => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => handleInputChange('transparentRent', num.toString())}
                          className={`flex-1 py-2 rounded-lg border transition ${
                            formData.transparentRent === num.toString()
                              ? 'bg-blue-600 text-white border-blue-600'
                              : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'
                          }`}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>Strongly Disagree</span>
                      <span>Strongly Agree</span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2">
                      The fear of a sudden and large rent increase is a major source of financial stress for me. *
                    </label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map(num => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => handleInputChange('financialStress', num.toString())}
                          className={`flex-1 py-2 rounded-lg border transition ${
                            formData.financialStress === num.toString()
                              ? 'bg-blue-600 text-white border-blue-600'
                              : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'
                          }`}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>Strongly Disagree</span>
                      <span>Strongly Agree</span>
                    </div>
                  </div>
                </div>

                {/* Market Perceptions */}
                <div className="border-b pb-6">
                  <h3 className="text-lg font-semibold text-gray-700 mb-4">Section C: Perceptions of Rental Market</h3>
                  
                  <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2">
                      Do you feel rental rates in your city are affordable for 9-5 working professionals? *
                    </label>
                    <select
                      required
                      value={formData.affordable}
                      onChange={(e) => handleInputChange('affordable', e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select Option</option>
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                      <option value="Maybe">Maybe</option>
                      <option value="Neutral">Neutral</option>
                    </select>
                  </div>

                  <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2">
                      How transparent do you think the current rental pricing system is? *
                    </label>
                    <select
                      required
                      value={formData.transparencyRating}
                      onChange={(e) => handleInputChange('transparencyRating', e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select Option</option>
                      <option value="Yes">Yes - Very Transparent</option>
                      <option value="No">No - Not Transparent</option>
                      <option value="Maybe">Maybe - Somewhat Transparent</option>
                      <option value="Neutral">Neutral</option>
                    </select>
                  </div>

                  <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2">
                      What are the biggest factors influencing rent in your view? *
                    </label>
                    <select
                      required
                      value={formData.biggestFactors}
                      onChange={(e) => handleInputChange('biggestFactors', e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select Factor</option>
                      <option value="Locality">Locality</option>
                      <option value="Amenities">Amenities (gym, park, security, etc.)</option>
                      <option value="Proximity">Proximity to workplace/public transport</option>
                      <option value="Condition/age">Condition/age of property</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                {/* Rental Price Index Opinion */}
                <div className="border-b pb-6">
                  <h3 className="text-lg font-semibold text-gray-700 mb-4">Section D: Opinion on Proposed Solution</h3>
                  
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                    <h4 className="font-semibold text-blue-800 mb-2">Context: Rental Price Index</h4>
                    <p className="text-sm text-gray-700">
                      We are proposing a "Rental Price Index" system that would:
                    </p>
                    <ul className="list-disc ml-5 mt-2 text-sm text-gray-700 space-y-1">
                      <li>Calculate fair rent ranges based on objective factors (locality, size, condition, amenities)</li>
                      <li>Use crowdsourced data from tenants and landlords made publicly available</li>
                      <li>Serve as an official benchmark to prevent excessive rent</li>
                      <li>Legally cap annual rent increases to a reasonable percentage</li>
                    </ul>
                  </div>

                  <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2">
                      How valuable would such a transparent, data-driven "Rental Price Index" be for you as a tenant? *
                    </label>
                    <select
                      required
                      value={formData.indexValue}
                      onChange={(e) => handleInputChange('indexValue', e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select Value</option>
                      <option value="1">1 - Not at all valuable</option>
                      <option value="2">2 - Slightly valuable</option>
                      <option value="3">3 - Moderately valuable</option>
                      <option value="4">4 - Very valuable</option>
                      <option value="5">5 - Extremely valuable</option>
                    </select>
                  </div>

                  <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2">
                      A legally backed rent index would effectively protect me from sudden and unfair rent hikes. *
                    </label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map(num => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => handleInputChange('protectionFromHikes', num.toString())}
                          className={`flex-1 py-2 rounded-lg border transition ${
                            formData.protectionFromHikes === num.toString()
                              ? 'bg-blue-600 text-white border-blue-600'
                              : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'
                          }`}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>Strongly Disagree</span>
                      <span>Strongly Agree</span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2">
                      I would trust an official, data-driven index more than the price estimators on current real estate websites. *
                    </label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map(num => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => handleInputChange('trustIndex', num.toString())}
                          className={`flex-1 py-2 rounded-lg border transition ${
                            formData.trustIndex === num.toString()
                              ? 'bg-blue-600 text-white border-blue-600'
                              : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'
                          }`}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>Strongly Disagree</span>
                      <span>Strongly Agree</span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2">
                      Regulating rent increases is a fair approach for ensuring affordable housing for everyone. *
                    </label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map(num => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => handleInputChange('regulatingFair', num.toString())}
                          className={`flex-1 py-2 rounded-lg border transition ${
                            formData.regulatingFair === num.toString()
                              ? 'bg-blue-600 text-white border-blue-600'
                              : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'
                          }`}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>Strongly Disagree</span>
                      <span>Strongly Agree</span>
                    </div>
                  </div>
                </div>

                {/* Final Thoughts */}
                <div className="pb-6">
                  <h3 className="text-lg font-semibold text-gray-700 mb-4">Section E: Final Thoughts</h3>
                  
                  <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2">
                      Can you describe your experience of renting a home in your city when you first came here for a job?
                    </label>
                    <textarea
                      value={formData.rentalExperience}
                      onChange={(e) => handleInputChange('rentalExperience', e.target.value)}
                      rows="4"
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Share your experience..."
                    />
                  </div>

                  <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2">
                      Do you have any other comments, experiences, or suggestions regarding the rental housing market?
                    </label>
                    <textarea
                      value={formData.additionalComments}
                      onChange={(e) => handleInputChange('additionalComments', e.target.value)}
                      rows="4"
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Any additional feedback..."
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                  Submit Survey
                </button>
              </form>
            </div>
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div>
            {/* Upload Section */}
            <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-800">Response Dashboard</h2>
                <div className="flex gap-3">
                  <label className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg cursor-pointer hover:bg-green-700 transition">
                    <Upload className="w-5 h-5" />
                    Upload CSV
                    <input
                      type="file"
                      accept=".csv"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                  {responses.length > 0 && (
                    <button
                      onClick={downloadCSV}
                      className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                    >
                      <Download className="w-5 h-5" />
                      Export CSV
                    </button>
                  )}
                </div>
              </div>
              
              {responses.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                  <Upload className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                  <p className="text-lg mb-2">No responses yet</p>
                  <p className="text-sm">Upload a CSV file or submit the survey form to see responses here</p>
                </div>
              )}
            </div>

            {responses.length > 0 && (
              <>
                {/* Statistics Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <div className="bg-white rounded-lg shadow-lg p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-500 text-sm font-medium">Total Responses</p>
                        <p className="text-3xl font-bold text-gray-800 mt-1">{stats.total}</p>
                      </div>
                      <Users className="w-12 h-12 text-blue-600" />
                    </div>
                  </div>

                  <div className="bg-white rounded-lg shadow-lg p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-500 text-sm font-medium">Find Rent Affordable</p>
                        <p className="text-3xl font-bold text-gray-800 mt-1">
                          {stats.total > 0 ? Math.round((307 / 500) * 100) : 0}%
                        </p>
                      </div>
                      <Home className="w-12 h-12 text-green-600" />
                    </div>
                  </div>

                  <div className="bg-white rounded-lg shadow-lg p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-500 text-sm font-medium">Avg Index Value Rating</p>
                        <p className="text-3xl font-bold text-gray-800 mt-1">3.31/5</p>
                      </div>
                      <BarChart3 className="w-12 h-12 text-purple-600" />
                    </div>
                  </div>
                </div>

                {/* Filters */}
                <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Filter className="w-5 h-5 text-gray-600" />
                      <h3 className="text-lg font-semibold text-gray-800">Filters</h3>
                    </div>
                    <button
                      onClick={() => setShowFilters(!showFilters)}
                      className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                    >
                      {showFilters ? 'Hide Filters' : 'Show Filters'}
                    </button>
                  </div>

                  {showFilters && (
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
                        <select
                          value={filters.state}
                          onChange={(e) => setFilters({...filters, state: e.target.value})}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="">All States</option>
                          {getUniqueValues('state').map(val => (
                            <option key={val} value={val}>{val}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                        <select
                          value={filters.city}
                          onChange={(e) => setFilters({...filters, city: e.target.value})}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="">All Cities</option>
                          {getUniqueValues('city').map(val => (
                            <option key={val} value={val}>{val}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Age Group</label>
                        <select
                          value={filters.ageGroup}
                          onChange={(e) => setFilters({...filters, ageGroup: e.target.value})}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="">All Ages</option>
                          {getUniqueValues('ageGroup').map(val => (
                            <option key={val} value={val}>{val}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Income Range</label>
                        <select
                          value={filters.incomeRange}
                          onChange={(e) => setFilters({...filters, incomeRange: e.target.value})}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="">All Income Levels</option>
                          {getUniqueValues('income').map(val => (
                            <option key={val} value={val}>{val}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Accommodation</label>
                        <select
                          value={filters.accommodation}
                          onChange={(e) => setFilters({...filters, accommodation: e.target.value})}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="">All Types</option>
                          {getUniqueValues('accommodation').map(val => (
                            <option key={val} value={val}>{val}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  )}

                  {(filters.state || filters.city || filters.ageGroup || filters.incomeRange || filters.accommodation) && (
                    <div className="mt-4 flex items-center justify-between">
                      <p className="text-sm text-gray-600">
                        Showing {filteredResponses.length} of {responses.length} responses
                      </p>
                      <button
                        onClick={clearFilters}
                        className="flex items-center gap-1 text-sm text-red-600 hover:text-red-700 font-medium"
                      >
                        <X className="w-4 h-4" />
                        Clear Filters
                      </button>
                    </div>
                  )}
                </div>

                {/* Response Table */}
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50 border-b">
                        <tr>
                          <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Index</th>
                          <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">State</th>
                          <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">City</th>
                          <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Age</th>
                          <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Income</th>
                          <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Accommodation</th>
                          <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Rent</th>
                          <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Affordable?</th>
                          <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Index Value</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {filteredResponses.map((response, index) => (
                          <tr key={index} className="hover:bg-gray-50 transition">
                            <td className="px-4 py-3 text-sm text-gray-900 font-medium">#{index + 1}</td>
                            <td className="px-4 py-3 text-sm text-gray-700">{response.state || '-'}</td>
                            <td className="px-4 py-3 text-sm text-gray-700">{response.city || '-'}</td>
                            <td className="px-4 py-3 text-sm text-gray-700">{response.ageGroup || '-'}</td>
                            <td className="px-4 py-3 text-sm text-gray-700">{response.income || '-'}</td>
                            <td className="px-4 py-3 text-sm text-gray-700">{response.rate_agrements || '-'}</td>
                            <td className="px-4 py-3 text-sm text-gray-700">{response.rent || '-'}</td>
                            <td className="px-4 py-3 text-sm">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                response.affordable === 'Yes' ? 'bg-green-100 text-green-800' :
                                response.affordable === 'No' ? 'bg-red-100 text-red-800' :
                                'bg-gray-100 text-gray-800'
                              }`}>
                                {response.rate_agreement_affordable  || '-'}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-sm text-gray-700">{response.Rental_Price_Index || '-'}/5</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white mt-12 py-6">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm">India Rental Housing Survey Platform - Building Transparency in Rental Markets</p>
          <p className="text-xs text-gray-400 mt-2">Data collected for research purposes only</p>
        </div>
      </footer>
    </div>
  );
};

export default RentalSurveyPlatform;