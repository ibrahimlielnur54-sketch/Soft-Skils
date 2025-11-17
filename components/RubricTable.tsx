
import React from 'react';

const RubricTable: React.FC = () => {
  const levels = ['Əla (90-100 xal)', 'Yaxşı (70-89 xal)', 'Kafi (50-69 xal)', 'Zəif (<50 xal)'];
  const criteria = [
    {
      skill: 'Komanda İşi',
      descriptions: [
        'Komanda hədəflərinə çatmaq üçün fəal iştirak edir, digərlərini dinləyir və konstruktiv rəy verir. Liderlik nümayiş etdirir.',
        'Komanda müzakirələrində iştirak edir, öz fikirlərini bildirir və digərlərinin fikirlərinə hörmətlə yanaşır.',
        'Əsasən tapşırıqları yerinə yetirir, ancaq müzakirələrdə az iştirak edir və ya təşəbbüskarlıq göstərmir.',
        'Komanda işinə cəlb olunmur, məsuliyyətdən qaçır və ya komanda dinamikasını pozur.'
      ]
    },
    {
      skill: 'Problem Həlli',
      descriptions: [
        'Problemi hərtərəfli analiz edir, bir neçə kreativ həll yolu təklif edir və ən effektivini əsaslandıraraq seçir.',
        'Problemin əsas səbəblərini anlayır və məntiqli həll yolu təklif edir.',
        'Problemin yalnız səthi tərəflərini görür və standart həll yolları ilə kifayətlənir.',
        'Problemi anlamaqda çətinlik çəkir və ya qeyri-adekvat həllər təklif edir.'
      ]
    },
    {
      skill: 'Ünsiyyət',
      descriptions: [
        'Fikirlərini çox aydın, səlis və inandırıcı şəkildə ifadə edir. Aktiv dinləyici olduğunu nümayiş etdirir.',
        'Fikirlərini aydın ifadə edir, lakin bəzən auditoriya ilə əlaqə qurmaqda çətinlik çəkir.',
        'Fikirlərini ifadə etməkdə çətinlik çəkir və ya başqalarını dinləməkdə diqqətsizdir.',
        'Ünsiyyət qurmaqdan çəkinir və ya anlaşılmaz danışır.'
      ]
    }
  ];

  return (
    <div className="overflow-x-auto bg-gray-800 rounded-lg shadow-md">
      <table className="w-full text-sm text-left text-gray-400">
        <thead className="text-xs text-gray-200 uppercase bg-gray-700/50">
          <tr>
            <th scope="col" className="px-6 py-3 w-1/5">Bacarıq</th>
            {levels.map(level => (
              <th key={level} scope="col" className="px-6 py-3">{level}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {criteria.map((criterion, index) => (
            <tr key={criterion.skill} className="border-b border-gray-700 hover:bg-gray-700/30 transition-colors">
              <th scope="row" className="px-6 py-4 font-medium text-white whitespace-nowrap">
                {criterion.skill}
              </th>
              {criterion.descriptions.map((desc, i) => (
                <td key={i} className="px-6 py-4">
                  {desc}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RubricTable;
