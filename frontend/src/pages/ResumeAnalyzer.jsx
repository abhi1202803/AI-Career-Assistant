import React, { useState } from 'react';
import { resumeService } from '../services/services';
import Layout from '../components/Layout';

const ResumeAnalyzer = () => {
    const [file, setFile] = useState(null);
    const [jobDescription, setJobDescription] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState('');

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!file || !jobDescription) {
            setError('Please provide both a resume and a job description.');
            return;
        }

        setLoading(true);
        setError('');
        setResult(null);

        const formData = new FormData();
        formData.append('file', file);
        formData.append('job_description', jobDescription);

        try {
            const data = await resumeService.analyze(formData);
            setResult(data);
        } catch (err) {
            setError('Analysis failed. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Layout>
            <div className="max-w-4xl mx-auto space-y-8">
                <header>
                    <h1 className="text-3xl font-bold text-gray-900">Resume Analyzer</h1>
                    <p className="text-gray-600 mt-2">Optimize your resume for Applicant Tracking Systems (ATS).</p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Input Section */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-fit">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Upload Resume (PDF/DOCX)</label>
                                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-500 transition cursor-pointer relative">
                                    <input
                                        type="file"
                                        onChange={handleFileChange}
                                        accept=".pdf,.docx,.doc"
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                    />
                                    <div className="text-gray-500">
                                        {file ? (
                                            <span className="text-blue-600 font-medium">{file.name}</span>
                                        ) : (
                                            <span>Click to upload or drag and drop</span>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Job Description</label>
                                <textarea
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none h-40 resize-none"
                                    placeholder="Paste the job description here..."
                                    value={jobDescription}
                                    onChange={(e) => setJobDescription(e.target.value)}
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className={`w-full py-3 rounded-lg font-semibold text-white transition ${loading ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 shadow-md'
                                    }`}
                            >
                                {loading ? 'Analyzing...' : 'Analyze Resume'}
                            </button>
                            {error && <p className="text-red-500 text-sm text-center">{error}</p>}
                        </form>
                    </div>

                    {/* Results Section */}
                    {result && (
                        <div className="space-y-6 animate-fade-in">
                            {/* ATS Score Card */}
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
                                <h3 className="text-gray-500 font-medium uppercase text-sm mb-4">ATS Match Score</h3>
                                <div className="relative w-32 h-32 mx-auto flex items-center justify-center">
                                    <div className={`text-4xl font-bold ${result.ats_score >= 80 ? 'text-green-600' :
                                            result.ats_score >= 60 ? 'text-yellow-600' : 'text-red-600'
                                        }`}>
                                        {result.ats_score}%
                                    </div>
                                    {/* Simple SVG Circle if needed, allows for complexity */}
                                </div>
                                <p className="text-sm text-gray-500 mt-2">
                                    {result.ats_score >= 80 ? 'Excellent match!' :
                                        result.ats_score >= 60 ? 'Good match, but room for improvement.' :
                                            'Low match. Needs significant optimization.'}
                                </p>
                            </div>

                            {/* Skills Analysis */}
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                                <h3 className="font-bold text-gray-800 mb-4">Skill Analysis</h3>
                                <div className="space-y-4">
                                    <div>
                                        <p className="text-sm text-gray-500 mb-2">Matched Skills</p>
                                        <div className="flex flex-wrap gap-2">
                                            {result.matched_skills.length > 0 ? result.matched_skills.map((skill, i) => (
                                                <span key={i} className="bg-green-100 text-green-700 px-2 py-1 rounded-md text-sm">{skill}</span>
                                            )) : <span className="text-gray-400 text-sm">No exact matches found.</span>}
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 mb-2">Missing Skills</p>
                                        <div className="flex flex-wrap gap-2">
                                            {result.missing_skills.length > 0 ? result.missing_skills.map((skill, i) => (
                                                <span key={i} className="bg-red-100 text-red-700 px-2 py-1 rounded-md text-sm">{skill}</span>
                                            )) : <span className="text-gray-400 text-sm">No missing skills detected!</span>}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Suggestions */}
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                                <h3 className="font-bold text-gray-800 mb-4">Suggestions</h3>
                                <ul className="list-disc pl-5 space-y-2 text-sm text-gray-700">
                                    {result.suggestions.map((s, i) => (
                                        <li key={i}>{s}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    )}
                    {!result && !loading && (
                        <div className="flex flex-col items-center justify-center text-gray-400 border-2 border-dashed border-gray-200 rounded-xl p-10 h-full min-h-[400px]">
                            <span className="text-4xl mb-4">📊</span>
                            <p>Upload a resume and job description to see the analysis.</p>
                        </div>
                    )}
                </div>
            </div>
        </Layout>
    );
};

export default ResumeAnalyzer;
