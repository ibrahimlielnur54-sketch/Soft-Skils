
import React from 'react';

interface TimelineItemProps {
    time: string;
    title: string;
    children: React.ReactNode;
}

const TimelineItem: React.FC<TimelineItemProps> = ({ time, title, children }) => (
    <li className="mb-10 ml-6">
        <span className="absolute flex items-center justify-center w-8 h-8 bg-cyan-900 rounded-full -left-4 ring-4 ring-gray-800">
            <svg className="w-4 h-4 text-cyan-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                <path d="M20 4a2 2 0 0 0-2-2h-2V1a1 1 0 0 0-2 0v1h-3V1a1 1 0 0 0-2 0v1H6V1a1 1 0 0 0-2 0v1H2a2 2 0 0 0-2 2v2h20V4Z M0 18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8H0v10Zm5-8h10a1 1 0 0 1 0 2H5a1 1 0 0 1 0-2Z"/>
            </svg>
        </span>
        <h3 className="flex items-center mb-1 text-xl font-semibold text-white">
            {title}
            <span className="bg-cyan-100 text-cyan-800 text-sm font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-cyan-900 dark:text-cyan-300 ml-3">{time}</span>
        </h3>
        <div className="mb-4 text-base font-normal text-gray-400">{children}</div>
    </li>
);

interface LessonStructureProps {
    onCompleteTask: (taskId: string, xp: number, badgeName?: string) => void;
    completedTasks: string[];
}

const TaskButton: React.FC<{taskId: string, xp: number, badgeName?: string, completedTasks: string[], onCompleteTask: Function}> = ({taskId, xp, badgeName, completedTasks, onCompleteTask}) => {
    const isCompleted = completedTasks.includes(taskId);
    return (
        <div className="mt-4">
            <button
                onClick={() => onCompleteTask(taskId, xp, badgeName)}
                disabled={isCompleted}
                className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-300 flex items-center shadow-lg ${
                    isCompleted
                        ? 'bg-green-600/90 text-white cursor-not-allowed'
                        : 'bg-cyan-500 hover:bg-cyan-400 text-black transform hover:-translate-y-0.5'
                }`}
            >
                {isCompleted ? '✓ Tamamlandı' : `+${xp} XP Qazan`}
            </button>
        </div>
    );
};

const LessonStructure: React.FC<LessonStructureProps> = ({ onCompleteTask, completedTasks }) => {
    return (
        <ol className="relative border-l border-gray-700 ml-4">
            <TimelineItem time="5 dəqiqə" title="Açılış və 'Buzqıran'">
                <p>Təlimin məqsədi, proqramı və gamifikasiya qaydaları izah edilir. Enerjili başlanğıc üçün qısa tanışlıq oyunu: "İki Həqiqət, Bir Yalan". Hər kəs özü haqqında 3 fakt deyir, qrup yalan olanı tapmağa çalışır.</p>
                <p className="mt-2 text-teal-400 font-medium">Qazanılan xal: +10 XP (İştiraka görə)</p>
                <TaskButton taskId="buzqiran" xp={10} completedTasks={completedTasks} onCompleteTask={onCompleteTask} />
            </TimelineItem>

            <TimelineItem time="25 dəqiqə" title="Aktivlik 1 – Komanda işi: 'Səhra Macerası'">
                <ul className="list-disc list-outside ml-5 space-y-2">
                    <li><span className="font-semibold text-gray-200">Situasiya:</span> Komandanız təyyarə qəzasından sonra səhrada sağ qalıb. Verilən 15 əşyadan ən vacib 5-ni seçərək sağ qalma planı hazırlamalısınız.</li>
                    <li><span className="font-semibold text-gray-200">Hədəf:</span> Komanda olaraq ortaq qərara gəlmək, hər kəsin fikrini dinləmək və zamanı effektiv idarə etmək.</li>
                    <li><span className="font-semibold text-gray-200">Müşahidə:</span> Fikirlərini necə əsaslandırırlar? Konfliktləri necə həll edirlər? Kimlər təşəbbüs göstərir?</li>
                    <li className="text-teal-400 font-medium">Qazanılan xal: +30 XP (Uğurlu plana görə). "Komanda Oyunçusu" badge-i qazanma şansı.</li>
                </ul>
                <TaskButton taskId="sehra" xp={30} badgeName="Komanda Oyunçusu" completedTasks={completedTasks} onCompleteTask={onCompleteTask} />
            </TimelineItem>

            <TimelineItem time="25 dəqiqə" title="Aktivlik 2 – Problem həlli: 'Müştəri Şikayəti'">
                 <ul className="list-disc list-outside ml-5 space-y-2">
                    <li><span className="font-semibold text-gray-200">Rol Oyunu:</span> Bir iştirakçı "narazı müştəri", digəri "müştəri xidmətləri nümayəndəsi" rolunu oynayır. Müştəri aldığı məhsulun keyfiyyətindən şikayətçidir.</li>
                    <li><span className="font-semibold text-gray-200">Hədəf:</span> Problemin kökünü anlamaq, müştərini sakitləşdirmək və hər iki tərəfi razı salacaq kreativ bir həll yolu təklif etmək.</li>
                    <li><span className="font-semibold text-gray-200">Müşahidə:</span> Empatiya qurma bacarığı, təzyiq altında soyuqqanlılıq, alternativ həllər təklif etmə qabiliyyəti.</li>
                    <li className="text-teal-400 font-medium">Qazanılan xal: +30 XP (Effektiv həllə görə). "Kreativ Düşünür" badge-i qazanma şansı.</li>
                </ul>
                <TaskButton taskId="musteri" xp={30} badgeName="Kreativ Düşünür" completedTasks={completedTasks} onCompleteTask={onCompleteTask} />
            </TimelineItem>

            <TimelineItem time="20 dəqiqə" title="Aktivlik 3 – Kommunikasiya: 'Layihə Təqdimatı'">
                 <ul className="list-disc list-outside ml-5 space-y-2">
                    <li><span className="font-semibold text-gray-200">Grup İşi:</span> Komandalara yeni bir "mobil tətbiq" ideyası verilir. Onlar 10 dəqiqə ərzində bu ideyanı inkişaf etdirib 3 dəqiqəlik qısa təqdimat hazırlamalıdırlar.</li>
                    <li><span className="font-semibold text-gray-200">Hədəf:</span> Mürəkkəb bir fikri qısa, aydın və inandırıcı şəkildə ifadə etmək. Komanda daxilində iş bölgüsü aparmaq.</li>
                    <li><span className="font-semibold text-gray-200">Müşahidə:</span> Fikrin strukturlaşdırılması, bədən dili, auditoriya ilə əlaqə, inandırma qabiliyyəti.</li>
                     <li className="text-teal-400 font-medium">Qazanılan xal: +25 XP (Təqdimatın keyfiyyətinə görə). "Lider Ruhlu" badge-i qazanma şansı.</li>
                </ul>
                <TaskButton taskId="teqdimat" xp={25} badgeName="Lider Ruhlu" completedTasks={completedTasks} onCompleteTask={onCompleteTask} />
            </TimelineItem>

            <TimelineItem time="15 dəqiqə" title="Yekun Qiymətləndirmə və Mükafatlandırma">
                <p>Liderlər cədvəli elan edilir. Fərdi və komanda xalları hesablanır. Ən yüksək xal toplayan komanda "Günün Komandası" elan olunur. Badge qazanan iştirakçılar təbrik edilir. Hər kəsə qısa fərdi rəy bildirilir.</p>
                <p className="mt-2 text-teal-400 font-medium">Qazanılan xal: Bonus +15 XP (Ən yaxşı komandaya)</p>
                 <TaskButton taskId="yekun" xp={15} completedTasks={completedTasks} onCompleteTask={onCompleteTask} />
            </TimelineItem>
        </ol>
    );
};

export default LessonStructure;
