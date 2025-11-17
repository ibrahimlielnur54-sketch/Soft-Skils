
import React from 'react';
import { Badge } from '../App';
import { UserCircleIcon, BadgeIcon } from './Icons';

interface UserProfileProps {
    xp: number;
    level: number;
    badges: Badge[];
    max_xp: number;
}

const UserProfile: React.FC<UserProfileProps> = ({ xp, level, badges, max_xp }) => {
    const currentLevelXp = xp % max_xp;
    const progressPercentage = (xp === 0 && level === 1) ? 0 : (xp >= (level * max_xp) ? 100 : (currentLevelXp / max_xp) * 100);
    const xpForNextLevel = level * max_xp;

    return (
        <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 shadow-xl flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <div className="text-cyan-400">
                <UserCircleIcon />
            </div>
            <div className="flex-grow w-full">
                <div className="flex justify-between items-baseline mb-2">
                    <h3 className="text-xl font-bold text-white">İştirakçı Profili</h3>
                    <span className="font-semibold text-lg text-cyan-300">Səviyyə {level}</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-4 relative overflow-hidden border border-gray-600">
                    <div
                        className="bg-gradient-to-r from-teal-500 to-cyan-400 h-full rounded-full transition-all duration-500 ease-out"
                        style={{ width: `${progressPercentage}%` }}
                    ></div>
                     <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white mix-blend-difference">
                        {xp} / {xpForNextLevel} XP
                    </span>
                </div>
            </div>
            {badges.length > 0 && (
                 <div className="flex items-center space-x-2 pt-4 sm:pt-0 sm:pl-6 sm:border-l border-gray-700">
                     <h4 className="font-semibold text-gray-300 hidden md:block">Nişanlar:</h4>
                     <div className="flex space-x-2">
                        {badges.map(badge => (
                            <div key={badge.id} className="relative group">
                                <span className="text-teal-400"><BadgeIcon/></span>
                                <div className="absolute bottom-full z-10 mb-2 w-48 bg-gray-900 text-white text-xs rounded py-2 px-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none left-1/2 -translate-x-1/2 shadow-lg border border-gray-700">
                                    <p className="font-bold text-cyan-400">{badge.name}</p>
                                    <p>{badge.description}</p>
                                </div>
                            </div>
                        ))}
                     </div>
                </div>
            )}
        </div>
    );
};

export default UserProfile;
