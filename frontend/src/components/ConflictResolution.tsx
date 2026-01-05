import React, { useState } from "react";

interface Conflict {
    taskTitle: string;
    message: string;
}

const ConflictResolution: React.FC = () => {
    const [conflicts, setConflicts] = useState<Conflict[]>([]);

    const checkConflicts = async () => {
        try {
            const response = await fetch("http://localhost:5000/api/suggestions/conflicts");
            if (!response.ok) throw new Error("Failed to check conflicts");
            const data: Conflict[] = await response.json();
            setConflicts(data);
        } catch (err: unknown) {
            if (err instanceof Error) alert(err.message);
        }
    };

    return (
        <div className="p-4 border rounded-lg shadow-md bg-white mt-4">
            <h2 className="text-xl font-bold mb-2">⚠️ Conflict Resolution</h2>
            <button
                onClick={checkConflicts}
                className="bg-red-500 text-white px-4 py-2 rounded"
            >
                Check Conflicts
            </button>

            {conflicts.length > 0 ? (
                <ul className="mt-3 list-disc list-inside">
                    {conflicts.map((conflict, index) => (
                        <li key={index} className="text-red-600">
                            {conflict.message} (Task: {conflict.taskTitle})
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="mt-3 text-gray-600">No conflicts found ✅</p>
            )}
        </div>
    );
};

export default ConflictResolution;
