
import React from 'react';

const Summary: React.FC = () => {
    return (
        <div className="bg-gradient-to-br from-gray-800 to-gray-900/50 p-6 rounded-xl border border-gray-700 shadow-lg">
            <h3 className="text-xl font-bold text-cyan-300 mb-4">Gamifikasiyanın Bu Dərsdə Təsiri</h3>
            <p className="text-gray-300 mb-4">
                Gamifikasiya bu təlim planını quru bir nəzəriyyədən dinamik və həvəsləndirici bir təcrübəyə çevirir.
            </p>
            <ul className="list-disc list-inside space-y-3 text-gray-300">
                <li>
                    <span className="font-semibold text-white">Motivasiyanı Artırır:</span> 
                    Xal, səviyyə və liderlər cədvəli iştirakçılarda sağlam rəqabət hissi yaradır və onları daha fəal olmağa təşviq edir.
                </li>
                <li>
                    <span className="font-semibold text-white">Ani Geri Bildirim Təmin Edir:</span> 
                    Qazanılan xallar və badge-lər iştirakçıların hansı sahədə güclü olduqlarını anında görmələrinə imkan verir.
                </li>
                <li>
                    <span className="font-semibold text-white">Öyrənməni Əyləncəli Edir:</span> 
                    Oyun elementləri monotonluğu aradan qaldırır və öyrənmə prosesini daha yaddaqalan və maraqlı edir.
                </li>
                 <li>
                    <span className="font-semibold text-white">Təcrübəyə Əsaslanır:</span> 
                    İştirakçılar passiv dinləyici olmaq əvəzinə, missiyaları və "challenge"ləri yerinə yetirərək bacarıqlarını real təcrübədə tətbiq edirlər.
                </li>
            </ul>
        </div>
    );
};

export default Summary;
