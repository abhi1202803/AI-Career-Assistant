import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';

const Landing = () => {
    return (
        <Layout>
            <div className="text-center py-20">
                <h1 className="text-4xl sm:text-6xl font-extrabold text-gray-900 tracking-tight mb-4">
                    Master Your <span className="text-blue-600">Career Journey</span>
                </h1>
                <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-10">
                    AI-powered resume optimization and interview practice to help you land your dream job in Data Science and Tech.
                </p>
                <div className="flex justify-center gap-4">
                    <Link to="/signup" className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-blue-700 transition shadow-lg hover:shadow-xl">
                        Get Started Free
                    </Link>
                    <Link to="/login" className="bg-white text-gray-700 border border-gray-300 px-8 py-3 rounded-lg font-semibold text-lg hover:bg-gray-50 transition">
                        Login
                    </Link>
                </div>

                <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-left max-w-5xl mx-auto px-4">
                    <div className="p-6 bg-white rounded-xl shadow-md border border-gray-100">
                        <div className="text-blue-500 text-4xl mb-4">📄</div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">ATS Resume Scorer</h3>
                        <p className="text-gray-600">
                            Get instant feedback on how well your resume matches job descriptions with our advanced AI analysis.
                        </p>
                    </div>
                    <div className="p-6 bg-white rounded-xl shadow-md border border-gray-100">
                        <div className="text-purple-500 text-4xl mb-4">🎤</div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Interview Coach</h3>
                        <p className="text-gray-600">
                            Practice with realistic AI-generated questions tailored to your role and get real-time feedback.
                        </p>
                    </div>
                    <div className="p-6 bg-white rounded-xl shadow-md border border-gray-100">
                        <div className="text-green-500 text-4xl mb-4">📈</div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Skill Gap Analysis</h3>
                        <p className="text-gray-600">
                            Identify missing skills and get personalized recommendations to improve your candidacy.
                        </p>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Landing;
