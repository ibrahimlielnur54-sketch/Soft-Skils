
import React from 'react';
import { ChartBarIcon } from './Icons';

interface LeaderboardProps {
    currentUserXp: number;
}

const leaderboardData = [
    { name: 'Ayan', xp: 105 },
    { name: 'Murad', xp: 90 },
    { name: 'Leyla', xp: 75 },
    { name: 'Samir', xp: 60 },
    { name: 'Nərgiz', xp: 40 },
];

const Leaderboard: React.FC<LeaderboardProps> = ({ currentUserXp }) => {
    // Add current user to data and sort
    const fullData = [...leaderboardData, { name: 'Siz (İştirakçı)', xp: currentUserXp }]
        .sort((a, b) => b.xp - a.xp);

    const getRankColor = (rank: number) => {
        if (rank === 0) return 'text-yellow-400 border-yellow-400';
        if (rank === 1) return 'text-gray-300 border-gray-300';
        if (rank === 2) return 'text-amber-500 border-amber-500';
        return 'text-gray-500 border-gray-700';
    };

    return (
        <div className="mt-8 bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700">
             <div className="flex items-center mb-4">
                <h3 className="font-bold text-xl text-white">Liderlər Cədvəli</h3>
            </div>
            <ol className="space-y-3">
                {fullData.map((player, index) => (
                    <li key={player.name}
                        className={`flex items-center justify-between p-3 rounded-md transition-all duration-300 ${
                            player.name.startsWith('Siz') ? 'bg-cyan-900/50 border-l-4 border-cyan-400' : 'bg-gray-900/50'
                        }`}
                    >
                        <div className="flex items-center">
                            <span className={`w-8 h-8 flex items-center justify-center text-sm font-bold border rounded-full mr-4 ${getRankColor(index)}`}>
                                {index + 1}
                            </span>
                            <span className="font-medium text-gray-200">{player.name}</span>
                        </div>
                        <span className="font-bold text-teal-300">{player.xp} XP</span>
                    </li>
                ))}
            </ol>
        </div>
    );
};

export default Leaderboard;
