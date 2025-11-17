
import React from 'react';
import Leaderboard from './Leaderboard';
import { StarIcon, LevelUpIcon, BadgeIcon, UsersGroupIcon, ChartBarIcon } from './Icons';

interface GamificationItemProps {
    icon: React.ReactNode;
    title: string;
    description: string;
}

const GamificationItem: React.FC<GamificationItemProps> = ({ icon, title, description }) => (
    <div className="bg-gray-800 p-6 rounded-lg hover:bg-gray-700/80 transition-all duration-300 transform hover:-translate-y-1 shadow-lg border border-gray-700 h-full">
        <div className="flex items-center mb-3">
            <div className="text-teal-400 mr-3">{icon}</div>
            <h3 className="font-bold text-xl text-white">{title}</h3>
        </div>
        <p className="text-gray-400 text-base">{description}</p>
    </div>
);

interface GamificationElementsProps {
    currentUserXp: number;
}

const GamificationElements: React.FC<GamificationElementsProps> = ({ currentUserXp }) => {
    const items = [
        { 
            icon: <StarIcon />, 
            title: "Xal Sistemi", 
            description: "Hər tapşırıq və aktiv iştiraka görə xallar qazanılır. Komanda və fərdi xallar toplanır." 
        },
        { 
            icon: <LevelUpIcon />, 
            title: "Səviyyələr (Level Up)", 
            description: "Toplanan xallara görə səviyyələr artır. Hər səviyyə yeni bir 'status' və 'imtiyaz' qazandırır." 
        },
        { 
            icon: <BadgeIcon />, 
            title: "Badge-lər (Nişanlar)", 
            description: "Xüsusi nailiyyətlərə görə fərqli nişanlar: 'Lider Ruhlu', 'Kreativ Düşünür', 'Komanda Oyunçusu'." 
        },
        { 
            icon: <UsersGroupIcon />, 
            title: "Komanda Challenge-ləri", 
            description: "Komandalar müəyyən missiyaları yerinə yetirərək bonus xallar və xüsusi mükafatlar qazanır." 
        },
         { 
            icon: <ChartBarIcon />, 
            title: "Liderlər Cədvəli", 
            description: "Fərdi və komanda reytinqləri canlı olaraq göstərilir, bu da rəqabət və motivasiyanı artırır." 
        }
    ];

    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                 {items.slice(0, 4).map((item, index) => (
                    <GamificationItem key={index} icon={item.icon} title={item.title} description={item.description} />
                ))}
                <div className="md:col-span-2 lg:col-span-1">
                    <GamificationItem icon={items[4].icon} title={items[4].title} description={items[4].description} />
                </div>
            </div>
            <Leaderboard currentUserXp={currentUserXp} />
        </div>
    );
};

export default GamificationElements;
