"use client";

import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Activity, AlertTriangle, CheckCircle, Loader2 } from 'lucide-react';

const API_BASE_URL =
  (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/$/, "");

export default function PredictionPage() {
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<number | null>(null);
    const [probability, setProbability] = useState<number | null>(null);
    const [formData, setFormData] = useState({
        age: '',
        gender: '2', 
        height: '',
        weight: '',
        ap_hi: '',
        ap_lo: '',
        cholesterol: '1',
        gluc: '1',
        smoke: '0',
        alco: '0',
        active: '1'
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsLoading(true);

  try {
    const ageYears = Number(formData.age);
    const height = Number(formData.height);
    const weight = Number(formData.weight);
    
    // 1. Calculate BMI (Weight / Height in meters squared)
    const bmi = weight / ((height / 100) ** 2);

    // 2. Prepare features in the EXACT order the model expects
    // Note: Since the model was trained with (Age / 365.25), 
    // we send the age in years as the first feature.
    const features = [
      ageYears,               // age
      Number(formData.gender), // gender
      height,                 // height
      weight,                 // weight
      Number(formData.ap_hi), // ap_hi
      Number(formData.ap_lo), // ap_lo
      Number(formData.cholesterol), // cholesterol
      Number(formData.gluc),   // gluc
      Number(formData.smoke),  // smoke
      Number(formData.alco),   // alco
      Number(formData.active), // active
      bmi                     // bmi
    ];

    const response = await fetch(`${API_BASE_URL}/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ features }),
    });

    const data = await response.json();
    
    // probability is a decimal (e.g., 0.75), convert to percentage
    setProbability(Number((data.probability * 100).toFixed(1)));
    setResult(data.prediction);

  } catch (err) {
    console.error(err);
    alert("Prediction failed. Check your Flask server.");
  } finally {
    setIsLoading(false);
  }
};
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="text-center mb-10">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">Predict Cardiovascular Disease</h1>
                <p className="text-gray-500 dark:text-gray-400">Enter patient details below to generate a prediction using our ML Model.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Form Section */}
                <div className="md:col-span-2">
                    <Card className="border-t-4 border-t-red-600 dark:border-t-red-700">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-200 uppercase tracking-widest mb-4 border-b border-gray-200 dark:border-gray-700 pb-2">Patient Details</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Age (Years)</label>
                                        <input required name="age" type="number" value={formData.age} onChange={handleChange} className="w-full rounded-md border-gray-300 dark:border-gray-700 bg-white dark:bg-black text-black dark:text-white shadow-sm focus:border-red-500 focus:ring-red-500 sm:text-sm p-2 border" placeholder="e.g. 50" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Gender</label>
                                        <select name="gender" value={formData.gender} onChange={handleChange} className="w-full rounded-md border-gray-300 dark:border-gray-700 bg-white dark:bg-black text-black dark:text-white shadow-sm focus:border-red-500 focus:ring-red-500 sm:text-sm p-2 border">
                                            <option value="1">Female</option>
                                            <option value="2">Male</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Height (cm)</label>
                                        <input required name="height" type="number" value={formData.height} onChange={handleChange} className="w-full rounded-md border-gray-300 dark:border-gray-700 bg-white dark:bg-black text-black dark:text-white shadow-sm focus:border-red-500 focus:ring-red-500 sm:text-sm p-2 border" placeholder="e.g. 175" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Weight (kg)</label>
                                        <input required name="weight" type="number" value={formData.weight} onChange={handleChange} className="w-full rounded-md border-gray-300 dark:border-gray-700 bg-white dark:bg-black text-black dark:text-white shadow-sm focus:border-red-500 focus:ring-red-500 sm:text-sm p-2 border" placeholder="e.g. 70" />
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-200 uppercase tracking-widest mb-4 border-b border-gray-200 dark:border-gray-700 pb-2 mt-4">Medical Vitals</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Systolic BP (ap_hi)</label>
                                        <input required name="ap_hi" type="number" value={formData.ap_hi} onChange={handleChange} className="w-full rounded-md border-gray-300 dark:border-gray-700 bg-white dark:bg-black text-black dark:text-white shadow-sm focus:border-red-500 focus:ring-red-500 sm:text-sm p-2 border" placeholder="e.g. 120" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Diastolic BP (ap_lo)</label>
                                        <input required name="ap_lo" type="number" value={formData.ap_lo} onChange={handleChange} className="w-full rounded-md border-gray-300 dark:border-gray-700 bg-white dark:bg-black text-black dark:text-white shadow-sm focus:border-red-500 focus:ring-red-500 sm:text-sm p-2 border" placeholder="e.g. 80" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Cholesterol</label>
                                        <select name="cholesterol" value={formData.cholesterol} onChange={handleChange} className="w-full rounded-md border-gray-300 dark:border-gray-700 bg-white dark:bg-black text-black dark:text-white shadow-sm focus:border-red-500 focus:ring-red-500 sm:text-sm p-2 border">
                                            <option value="1">Normal</option>
                                            <option value="2">Above Normal</option>
                                            <option value="3">Well Above Normal</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Glucose</label>
                                        <select name="gluc" value={formData.gluc} onChange={handleChange} className="w-full rounded-md border-gray-300 dark:border-gray-700 bg-white dark:bg-black text-black dark:text-white shadow-sm focus:border-red-500 focus:ring-red-500 sm:text-sm p-2 border">
                                            <option value="1">Normal</option>
                                            <option value="2">Above Normal</option>
                                            <option value="3">Well Above Normal</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-200 uppercase tracking-widest mb-4 border-b border-gray-200 dark:border-gray-700 pb-2 mt-4">Lifestyle</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Smoking</label>
                                        <select name="smoke" value={formData.smoke} onChange={handleChange} className="w-full rounded-md border-gray-300 dark:border-gray-700 bg-white dark:bg-black text-black dark:text-white shadow-sm focus:border-red-500 focus:ring-red-500 sm:text-sm p-2 border">
                                            <option value="0">No</option>
                                            <option value="1">Yes</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Alcohol</label>
                                        <select name="alco" value={formData.alco} onChange={handleChange} className="w-full rounded-md border-gray-300 dark:border-gray-700 bg-white dark:bg-black text-black dark:text-white shadow-sm focus:border-red-500 focus:ring-red-500 sm:text-sm p-2 border">
                                            <option value="0">No</option>
                                            <option value="1">Yes</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Active</label>
                                        <select name="active" value={formData.active} onChange={handleChange} className="w-full rounded-md border-gray-300 dark:border-gray-700 bg-white dark:bg-black text-black dark:text-white shadow-sm focus:border-red-500 focus:ring-red-500 sm:text-sm p-2 border">
                                            <option value="1">Yes</option>
                                            <option value="0">No</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4">
                                <button type="submit" disabled={isLoading} className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
                                    {isLoading ? (
                                        <>
                                            <Loader2 className="animate-spin -ml-1 mr-2 h-5 w-5" />
                                            Processing...
                                        </>
                                    ) : (
                                        'Predict Cardiovascular Disease'
                                    )}
                                </button>
                            </div>
                        </form>
                    </Card>
                </div>

                {/* Result Section */}
                <div className="md:col-span-1">
                    <Card className="h-full border-t-4 border-t-gray-400 dark:border-t-gray-500 sticky top-24">
                        <div className="h-full flex flex-col items-center justify-center p-6 text-center">
                            {!isLoading && result === null && (
                                <>
                                    <Activity className="h-16 w-16 text-gray-300 dark:text-gray-600 mb-4" />
                                    <h3 className="text-xl font-medium text-gray-400 dark:text-gray-500">No Prediction Yet</h3>
                                    <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">Fill out the form and submit to see the analysis result.</p>
                                </>
                            )}

                            {isLoading && (
                                <>
                                    <Loader2 className="h-16 w-16 text-red-500 animate-spin mb-4" />
                                    <h3 className="text-xl font-medium text-gray-800 dark:text-gray-200">Analyzing Data...</h3>
                                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Running Machine Learning Model...</p>
                                </>
                            )}

                            {result === 0 && (
                                <div className="animate-fade-in-up">
                                    <CheckCircle className="h-20 w-20 text-green-500 mx-auto mb-4" />
                                    <h3 className="text-2xl font-bold text-green-600 dark:text-green-500 mb-2">No Disease</h3>
                                    {probability !== null && <p className="text-sm text-gray-400 mb-2">Risk Probability: {probability}%</p>}
                                    <p className="text-gray-600 dark:text-gray-300">
                                        Based on the provided metrics, the model does not detect a high risk of cardiovascular disease.
                                    </p>
                                    <div className="mt-6 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg text-sm text-green-800 dark:text-green-300 border border-green-100 dark:border-green-800">
                                        Maintain a healthy lifestyle! 🏃‍♂️🥗
                                    </div>
                                </div>
                            )}

                            {result === 1 && (
                                <div className="animate-fade-in-up">
                                    <AlertTriangle className="h-20 w-20 text-red-600 dark:text-red-500 mx-auto mb-4" />
                                    <h3 className="text-2xl font-bold text-red-600 dark:text-red-500 mb-2">Disease Detected</h3>
                                    {probability !== null && <p className="text-sm text-gray-400 mb-2">Risk Probability: {probability}%</p>}
                                    <p className="text-gray-600 dark:text-gray-300">
                                        The model indicates a <strong>high probability</strong> of cardiovascular disease presence.
                                    </p>
                                    <div className="mt-6 p-4 bg-red-50 dark:bg-red-900/20 rounded-lg text-sm text-red-800 dark:text-red-300 border border-red-100 dark:border-red-800">
                                        Please consult a doctor immediately. 👨‍⚕️
                                    </div>
                                </div>
                            )}
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
