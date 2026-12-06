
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
        <div className="max-w-xl mx-auto mt-10 bg-white p-6 rounded-lg shadow">

            <h2 className="text-2xl font-bold text-orange-600 mb-4">
                Emergency Fuel AI Chatbot
            </h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Ask your question..."
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    className="w-full border p-3 rounded mb-3"
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="bg-orange-600 text-white px-5 py-2 rounded hover:bg-orange-700"
                >
                    {loading ? "Loading..." : "Ask AI"}
                </button>

            </form>

            {answer && (
                <div className="mt-5 bg-gray-100 p-4 rounded">
                    <h3 className="font-bold mb-2">AI Answer:</h3>
                    <p>{answer}</p>
                </div>
            )}

        </div>
    );
};

export default Chatbot;
