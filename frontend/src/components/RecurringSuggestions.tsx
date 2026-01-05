import React, { useState } from "react";

type Frequency = "Daily" | "Weekly" | "Monthly";

const RecurringSuggestions: React.FC = () => {
    const [task, setTask] = useState<string>("");
    const [frequency, setFrequency] = useState<Frequency>("Daily");
    const [suggestions, setSuggestions] = useState<string[]>([]);

    const getRecurringSuggestion = async () => {
        try {
            const response = await fetch("http://localhost:5000/api/suggestions/recurring", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ task, frequency }),
            });
            if (!response.ok) throw new Error("Failed to fetch recurring suggestions");
            const data: string[] = await response.json();
            setSuggestions(data);
        } catch (err: unknown) {
            if (err instanceof Error) alert(err.message);
        }
    };

    return (
        <div className="p-4 border rounded-lg shadow-md bg-white mt-4">
            <h2 className="text-xl font-bold mb-2">🔁 Recurring Suggestions</h2>
            <input
                type="text"
                placeholder="Enter task..."
                value={task}
                onChange={(e) => setTask(e.target.value)}
                className="border p-2 rounded mr-2"
            />
            <select
                value={frequency}
                onChange={(e) => setFrequency(e.target.value as Frequency)}
                className="border p-2 rounded mr-2"
            >
                <option value="Daily">Daily</option>
                <option value="Weekly">Weekly</option>
                <option value="Monthly">Monthly</option>
            </select>
            <button
                onClick={getRecurringSuggestion}
                className="bg-green-500 text-white px-4 py-2 rounded"
            >
                Get Suggestion
            </button>

            {suggestions.length > 0 && (
                <ul className="mt-3 list-disc list-inside">
                    {suggestions.map((s, index) => (
                        <li key={index} className="text-green-600">
                            {s}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default RecurringSuggestions;
