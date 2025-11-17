
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import Section from './components/Section';
import GamificationElements from './components/GamificationElements';
import LessonStructure from './components/LessonStructure';
import RubricTable from './components/RubricTable';
import Summary from './components/Summary';
import UserProfile from './components/UserProfile';
import { TargetIcon, TrophyIcon, UsersIcon, CheckCircleIcon, SparklesIcon } from './components/Icons';

export interface Badge {
  id: string;
  name: string;
  description: string;
}

const badgeMap: { [key: string]: Badge } = {
    'Komanda Oyunçusu': { id: 'team-player', name: 'Komanda Oyunçusu', description: "'Səhra Macerası' aktivliyində uğurlu əməkdaşlıq."},
    'Kreativ Düşünür': { id: 'creative-thinker', name: 'Kreativ Düşünür', description: "'Müştəri Şikayəti' rol oyununda innovativ həll."},
    'Lider Ruhlu': { id: 'leader-spirit', name: 'Lider Ruhlu', description: "'Layihə Təqdimatı'nda təşəbbüskarlıq göstərmək."},
};


const App: React.FC = () => {
  const [xp, setXp] = useState(0);
  const [level, setLevel] = useState(1);
  const [badges, setBadges] = useState<Badge[]>([]);
  const [completedTasks, setCompletedTasks] = useState<string[]>([]);

  const MAX_XP_PER_LEVEL = 100;

  const handleCompleteTask = useCallback((taskId: string, awardedXp: number, badgeName?: string) => {
    if (completedTasks.includes(taskId)) return;

    const newXp = xp + awardedXp;
    setXp(newXp);
    setCompletedTasks(prev => [...prev, taskId]);

    if (Math.floor(newXp / MAX_XP_PER_LEVEL) + 1 > level) {
        setLevel(Math.floor(newXp / MAX_XP_PER_LEVEL) + 1);
    }
    
    if (badgeName && badgeMap[badgeName] && !badges.some(b => b.id === badgeMap[badgeName].id)) {
        setBadges(prev => [...prev, badgeMap[badgeName]]);
    }
  }, [xp, level, badges, completedTasks]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans leading-relaxed">
      <div className="container mx-auto p-4 sm:p-6 lg:p-8 max-w-5xl">
        <Header />

        <UserProfile xp={xp} level={level} badges={badges} max_xp={MAX_XP_PER_LEVEL} />

        <main className="space-y-12 mt-8">
          <Section title="1. Ümumi Məqsəd" icon={<TargetIcon />}>
            <div className="space-y-4 text-lg bg-gray-800/50 p-6 rounded-xl shadow-lg">
                <div>
                    <h3 className="font-semibold text-cyan-400 mb-2">Öyrədilən "Soft Skills" bacarıqları:</h3>
                    <ul className="list-disc list-inside space-y-1 text-gray-300">
                        <li><span className="font-medium text-white">Ünsiyyət (Kommunikasiya):</span> Effektiv dinləmə, fikri aydın ifadə etmə, bədən dili.</li>
                        <li><span className="font-medium text-white">Komanda İşi:</span> Əməkdaşlıq, ortaq hədəfə yönəlmə, məsuliyyət paylaşımı.</li>
                        <li><span className="font-medium text-white">Problem Həlli:</span> Analitik düşüncə, kreativ həll yolları tapma, qərar vermə.</li>
                        <li><span className="font-medium text-white">Liderlik:</span> Təşəbbüskarlıq, motivasiya etmə, istiqamətləndirmə.</li>
                    </ul>
                </div>
                <div>
                    <h3 className="font-semibold text-cyan-400 mb-2">Tələbələrin qazanacaqları:</h3>
                    <p className="text-gray-300">
                        Bu təlimin sonunda iştirakçılar real həyat ssenariləri üzərində çalışaraq yuxarıda sadalanan yumşaq bacarıqları təcrübədən keçirəcək, komanda daxilində öz rollarını daha yaxşı anlayacaq və gamifikasiya elementləri vasitəsilə həvəslə öyrənmə prosesində iştirak edərək bu bacarıqlarını nəzərəçarpacaq dərəcədə inkişaf etdirəcəklər.
                    </p>
                </div>
            </div>
          </Section>

          <Section title="2. Gamifikasiya Elementləri" icon={<TrophyIcon />}>
            <GamificationElements currentUserXp={xp} />
          </Section>

          <Section title="3. Dərs / Təlim Strukturu" icon={<UsersIcon />}>
            <LessonStructure onCompleteTask={handleCompleteTask} completedTasks={completedTasks} />
          </Section>

          <Section title="4. Qiymətləndirmə Rubrikası" icon={<CheckCircleIcon />}>
             <RubricTable />
          </Section>

          <Section title="5. Xülasə" icon={<SparklesIcon />}>
            <Summary />
          </section>
        </main>

        <footer className="text-center mt-12 py-6 border-t border-gray-700">
            <p className="text-gray-500">&copy; 2024 Gamified Soft Skills Planı. Bütün hüquqlar qorunur.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
