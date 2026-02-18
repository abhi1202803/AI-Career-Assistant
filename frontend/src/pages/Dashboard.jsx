import React, { useEffect, useState } from 'react';
import { resumeService, interviewService } from '../services/services';
import Layout from '../components/Layout';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const [stats, setStats] = useState({ resumes: 0, interviews: 0, avgAts: 0 });
    const [recentResumes, setRecentResumes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadDashboardData = async () => {
            try {
                const [resumes, interviews] = await Promise.all([
                    resumeService.getHistory(),
                    interviewService.getHistory()
                ]);

                const avg = resumes.length > 0
                    ? resumes.reduce((acc, curr) => acc + curr.ats_score, 0) / resumes.length
                    : 0;

                setStats({
                    resumes: resumes.length,
                    interviews: interviews.length,
                    avgAts: Math.round(avg),
                });
                setRecentResumes(resumes.slice(0, 3));
            } catch (error) {
                console.error("Failed to load dashboard data", error);
            } finally {
                setLoading(false);
            }
        };
        loadDashboardData();
    }, []);

    if (loading) return <Layout><div className="flex justify-center p-10">Loading...</div></Layout>;

    return (
        <Layout>
            <div className="space-y-8">
                <header>
                    <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                    <p className="text-gray-600 mt-2">Welcome back! Here's your career preparation overview.</p>
                </header>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <div className="text-gray-500 text-sm font-medium uppercase">Resumes Analyzed</div>
                        <div className="mt-2 text-3xl font-bold text-blue-600">{stats.resumes}</div>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <div className="text-gray-500 text-sm font-medium uppercase">Average ATS Score</div>
                        <div className="mt-2 text-3xl font-bold text-green-600">{stats.avgAts}%</div>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <div className="text-gray-500 text-sm font-medium uppercase">Interviews Practiced</div>
                        <div className="mt-2 text-3xl font-bold text-purple-600">{stats.interviews}</div>
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Recent Resumes */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                            <h3 className="font-semibold text-gray-800">Recent Resumes</h3>
                            <Link to="/resume" className="text-sm text-blue-600 hover:text-blue-800">New Analysis</Link>
                        </div>
                        <div className="divide-y divide-gray-100">
                            {recentResumes.length === 0 ? (
                                <div className="p-6 text-center text-gray-500">No resumes analyzed yet.</div>
                            ) : (
                                recentResumes.map((resume) => (
                                    <div key={resume.id} className="px-6 py-4 hover:bg-gray-50 transition">
                                        <div className="flex justify-between items-center">
                                            <div>
                                                <p className="font-medium text-gray-800">{resume.filename}</p>
                                                <p className="text-xs text-gray-500">{new Date(resume.created_at).toLocaleDateString()}</p>
                                            </div>
                                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${resume.ats_score >= 80 ? 'bg-green-100 text-green-800' :
                                                    resume.ats_score >= 60 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                                                }`}>
                                                ATS: {resume.ats_score}
                                            </span>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <h3 className="font-semibold text-gray-800 mb-4">Quick Actions</h3>
                        <div className="space-y-4">
                            <Link to="/resume" className="block w-full text-center py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-500 hover:text-blue-500 transition">
                                + Upload New Resume
                            </Link>
                            <Link to="/interview" className="block w-full text-center py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-purple-500 hover:text-purple-500 transition">
                                + Start Interview Session
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Dashboard;
