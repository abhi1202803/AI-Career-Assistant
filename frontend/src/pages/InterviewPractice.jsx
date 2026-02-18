import React, { useState } from 'react';
import { interviewService } from '../services/services';
import Layout from '../components/Layout';

const InterviewPractice = () => {
    const [role, setRole] = useState('Data Scientist');
    const [level, setLevel] = useState('Junior');
    const [questions, setQuestions] = useState([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answer, setAnswer] = useState('');
    const [loading, setLoading] = useState(false);
    const [evaluation, setEvaluation] = useState(null);
    const [sessionStarted, setSessionStarted] = useState(false);

    const handleStartSession = async () => {
        setLoading(true);
        try {
            const qs = await interviewService.getQuestions(role, level);
            setQuestions(qs);
            setSessionStarted(true);
            setCurrentQuestionIndex(0);
            setEvaluation(null);
            setAnswer('');
        } catch (error) {
            console.error("Failed to start session", error);
        } finally {
            setLoading(false);
        }
    };

    const handleEvaluate = async () => {
        if (!answer.trim()) return;
        setLoading(true);
        try {
            const currentQ = questions[currentQuestionIndex];
            const evalResult = await interviewService.evaluate({
                role,
                question: currentQ,
                answer
            });
            setEvaluation(evalResult);
        } catch (error) {
            console.error("Failed to evaluate", error);
        } finally {
            setLoading(false);
        }
    };

    const handleNext = () => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
            setAnswer('');
            setEvaluation(null);
        } else {
            // End session or restart
            setSessionStarted(false);
            setQuestions([]);
        }
    };

    return (
        <Layout>
            <div className="max-w-3xl mx-auto space-y-8">
                <header>
                    <h1 className="text-3xl font-bold text-gray-900">Interview Practice</h1>
                    <p className="text-gray-600 mt-2">Sharpen your skills with AI-driven mock interviews.</p>
                </header>

                {!sessionStarted ? (
                    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 max-w-lg mx-auto">
                        <h2 className="text-xl font-bold mb-6">Setup Session</h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Target Role</label>
                                <select
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:border-blue-500"
                                    value={role}
                                    onChange={(e) => setRole(e.target.value)}
                                >
                                    <option>Data Scientist</option>
                                    <option>Data Analyst</option>
                                    <option>Machine Learning Engineer</option>
                                    <option>Business Analyst</option>
                                    <option>Software Engineer</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Experience Level</label>
                                <select
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:border-blue-500"
                                    value={level}
                                    onChange={(e) => setLevel(e.target.value)}
                                >
                                    <option>Junior</option>
                                    <option>Mid-Level</option>
                                    <option>Senior</option>
                                </select>
                            </div>
                            <button
                                onClick={handleStartSession}
                                disabled={loading}
                                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition mt-4"
                            >
                                {loading ? 'Generating Questions...' : 'Start Practice Session'}
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 flex flex-col min-h-[500px]">
                        {/* Question Header */}
                        <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                            <span className="text-sm font-medium text-blue-600">Question {currentQuestionIndex + 1} of {questions.length}</span>
                            <span className="text-xs text-gray-500">{role} - {level}</span>
                        </div>

                        <div className="p-6 flex-grow flex flex-col space-y-6">
                            <h3 className="text-xl font-medium text-gray-800">{questions[currentQuestionIndex]}</h3>

                            {!evaluation ? (
                                <div className="space-y-4 flex-grow flex flex-col">
                                    <textarea
                                        className="w-full flex-grow p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none bg-gray-50"
                                        placeholder="Type your answer here..."
                                        value={answer}
                                        onChange={(e) => setAnswer(e.target.value)}
                                    ></textarea>
                                    <button
                                        onClick={handleEvaluate}
                                        disabled={loading || !answer.trim()}
                                        className={`w-full py-3 rounded-lg font-semibold text-white transition ${loading || !answer.trim() ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700'
                                            }`}
                                    >
                                        {loading ? 'Evaluating...' : 'Submit Answer'}
                                    </button>
                                </div>
                            ) : (
                                <div className="space-y-6 animate-fade-in">
                                    <div className="bg-blue-50 p-4 rounded-lg">
                                        <p className="text-sm text-gray-500 mb-1">Your Answer:</p>
                                        <p className="text-gray-800">{answer}</p>
                                    </div>

                                    <div className="border border-gray-200 rounded-lg p-6">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className={`text-2xl font-bold ${evaluation.score >= 7 ? 'text-green-600' : 'text-yellow-600'}`}>
                                                {evaluation.score}/10
                                            </div>
                                            <h4 className="font-bold text-gray-800">AI Feedback</h4>
                                        </div>
                                        <p className="text-gray-600 leading-relaxed">{evaluation.feedback}</p>
                                    </div>

                                    <button
                                        onClick={handleNext}
                                        className="w-full bg-gray-800 text-white py-3 rounded-lg font-semibold hover:bg-gray-900 transition"
                                    >
                                        {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Finish Session'}
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </Layout>
    );
};

export default InterviewPractice;
