
import React, { useState } from "react";

const Chatbot = () => {

    const [question, setQuestion] = useState("");
    const [answer, setAnswer] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!question.trim()) {
            alert("Please enter a question");
            return;
        }

        setLoading(true);
        setAnswer("");

        try {
            const response = await fetch(
                "http://localhost:5001/api/ai/ask",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        question: question
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Something went wrong");
            }

            setAnswer(data.answer);
            setQuestion("");

        } catch (error) {
            setAnswer(error.message || "Unable to connect to the server");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 p-4 md:p-8">

            <div className="max-w-4xl mx-auto">

                {/* Heading */}
                <div className="mb-6">
                    <h1 className="text-3xl font-bold text-slate-800">
                        AI Assistant
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Get instant assistance with your fuel delivery queries.
                    </p>
                </div>

                {/* Chat Container */}
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

                    {/* Chat Header */}
                    <div className="bg-slate-800 text-white p-5 flex items-center gap-4">

                        <div className="bg-orange-500 p-3 rounded-full text-2xl">
                            🤖
                        </div>

                        <div>
                            <h2 className="font-bold text-lg">
                                Fuel Delivery AI
                            </h2>

                            <p className="text-green-400 text-sm">
                                ● Online Assistant
                            </p>
                        </div>

                    </div>

                    {/* Chat Messages */}
                    <div className="p-6 min-h-80 bg-gray-50">

                        {!answer && !loading && (
                            <div className="text-center py-12">
                                <div className="text-5xl mb-4">💬</div>

                                <h3 className="text-xl font-semibold text-slate-700">
                                    How can I help you?
                                </h3>

                                <p className="text-gray-500 mt-2">
                                    Ask me anything about fuel delivery.
                                </p>

                                <div className="mt-6 flex flex-wrap justify-center gap-2">
                                    <span className="bg-orange-100 text-orange-700 px-3 py-2 rounded-lg text-sm">
                                        How to order fuel?
                                    </span>

                                    <span className="bg-orange-100 text-orange-700 px-3 py-2 rounded-lg text-sm">
                                        How to track delivery?
                                    </span>
                                </div>
                            </div>
                        )}

                        {answer && (
                            <div className="flex justify-start mb-4">
                                <div className="bg-white border p-4 rounded-xl shadow-sm max-w-[90%]">
                                    <p className="font-semibold text-orange-600 mb-2">
                                        🤖 AI Assistant
                                    </p>

                                    <p className="text-gray-700 whitespace-pre-wrap">
                                        {answer}
                                    </p>
                                </div>
                            </div>
                        )}

                        {loading && (
                            <div className="flex items-center gap-3 text-gray-500">
                                <span className="animate-pulse text-2xl">🤖</span>
                                <p>AI is thinking...</p>
                            </div>
                        )}

                    </div>

                    {/* Input Area */}
                    <div className="border-t p-5">

                        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">

                            <input
                                type="text"
                                placeholder="Ask your question..."
                                value={question}
                                onChange={(e) => setQuestion(e.target.value)}
                                disabled={loading}
                                className="flex-1 border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                            />

                            <button
                                type="submit"
                                disabled={loading}
                                className="bg-orange-500 hover:bg-orange-600 disabled:bg-gray-400 text-white font-semibold px-6 py-3 rounded-lg"
                            >
                                {loading ? "Loading..." : "Send ➤"}
                            </button>

                        </form>

                        <p className="text-center text-gray-400 text-xs mt-3">
                            Powered by Gemini AI
                        </p>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default Chatbot;
