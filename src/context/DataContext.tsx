import React, { createContext, useContext, useState, useEffect } from 'react';

export type ImportanceCard = { icon: string; title: string; text: string };

export type SlideData = {
  intro: {
    heroImg: string;
    title: string;
    subtitle: string;
    description: string;
  };
  history: {
    heroImg: string;
    card1Title: string;
    card1Text: string;
    card2Title: string;
    card2Text: string;
    card3Title: string;
    card3Text: string;
  };
  evolution: {
    heroImg: string;
    evolutionImg: string;
    card1Title: string;
    card1Text: string;
    card2Title: string;
    card2Text: string;
    quote: string;
  };
  importance: {
    commerceImg: string;
    description: string;
    cards: ImportanceCard[];
  };
  cultural: {
    culturalImg: string;
    historyImg: string;
    subtitle: string;
    description1: string;
    description2: string;
    quote: string;
  };
  conclusion: {
    heroImg: string;
    text: string;
  };
  credits: {
    school: string;
    subject: string;
    teacher: string;
    students: string[];
    class: string;
    year: string;
  };
};

// Default strings imported directly or passed as values
import heroBaroque from "@/assets/hero-baroque.jpg";
import historyVintage from "@/assets/history-vintage.jpg";
import evolutionPainting from "@/assets/evolution-painting.jpg";
import commercePainting from "@/assets/commerce-painting.jpg";
import culturalPainting from "@/assets/cultural-painting.jpg";

export const defaultData: SlideData = {
  intro: {
    heroImg: heroBaroque,
    title: "Carnaval",
    subtitle: "de Santo Estêvão",
    description: "O Carnaval de Santo Estêvão é uma forma de identidade local, que une cultura do Recôncavo Baiano e dos trios elétricos. Ele possui várias festas e nesse trabalho iremos conhecer seus aspectos."
  },
  history: {
    heroImg: historyVintage,
    card1Title: "Décadas de 40 a 60",
    card1Text: "Era dominado por caretas e charangas e ocorria no Cruzeiro do Monte, um dos locais mais tradicionais da cidade.",
    card2Title: "Décadas de 70 a 80",
    card2Text: "Começou a ocorrer na Avenida no dia 21 de setembro, data da emancipação política do município.",
    card3Title: "Tradição",
    card3Text: "As raízes do carnaval estão profundamente ligadas à cultura do Recôncavo Baiano e às manifestações populares da região."
  },
  evolution: {
    heroImg: heroBaroque,
    evolutionImg: evolutionPainting,
    card1Title: "Os Trios Elétricos",
    card1Text: "A partir das Décadas de 80 o Carnaval de Santo Estêvão cresceu de forma acelerada. Recebendo os primeiros trios elétricos e grandes artistas da época.",
    card2Title: "A Desigualdade",
    card2Text: "Mas a evolução também traz desigualdade, os abadás por exemplo limitam foliões e vendedores. O acesso à festa se torna restrito para uma parcela da população.",
    quote: "\"A festa cresceu, mas nem todos puderam acompanhar.\""
  },
  importance: {
    commerceImg: commercePainting,
    description: "O Carnaval santo-estevense aumenta muito o comércio e turismo da cidade, se tornando mais importante e popular, além de ser uma importante fonte de renda.",
    cards: [
      { icon: "💰", title: "Comércio", text: "Impulsiona a economia local com aumento significativo nas vendas durante o período festivo." },
      { icon: "🏨", title: "Turismo", text: "Atrai visitantes de toda a região, movimentando hotéis, pousadas e serviços." },
      { icon: "📈", title: "Renda", text: "Fonte importante de renda para trabalhadores informais e formais da cidade." },
    ]
  },
  cultural: {
    culturalImg: culturalPainting,
    historyImg: historyVintage,
    subtitle: "Modernidade e História",
    description1: "Podemos perceber que Santo Estêvão não esquece de sua história. A abertura da micareta de 2025 ocorreu no Cruzeiro do Monte, palco do seu antigo Carnaval.",
    description2: "Isso torna essa festa única, combinando modernidade e história — um exemplo raro de respeito às raízes culturais em meio ao crescimento urbano.",
    quote: "\"A festa muda, mas a memória permanece.\""
  },
  conclusion: {
    heroImg: heroBaroque,
    text: "Concluímos que a Micareta de Santo Estêvão é a evolução de uma festa simples que não esquece sua história. Ela movimenta o comércio e turismo da cidade, mas também apresenta desigualdade."
  },
  credits: {
    school: "[Nome da Escola]",
    subject: "[Disciplina]",
    teacher: "[Nome do Professor]",
    students: ["[Aluno 1]", "[Aluno 2]", "[Aluno 3]", "[Aluno 4]", "[Aluno 5]", "[Aluno 6]"],
    class: "[Turma]",
    year: "2025"
  }
};

import { supabase } from '../lib/supabase';

type DataContextType = {
  data: SlideData;
  updateData: (newData: SlideData) => void;
};

const DataContext = createContext<DataContextType>({
  data: defaultData,
  updateData: () => {},
});

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<SlideData>(() => {
    const saved = localStorage.getItem("carnaval_slide_data");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return {
          ...defaultData,
          ...parsed,
          importance: {
            ...defaultData.importance,
            ...(parsed.importance || {}),
          }
        };
      } catch (e) {
        return defaultData;
      }
    }
    return defaultData;
  });

  useEffect(() => {
    async function loadData() {
      try {
        const { data: configData, error } = await supabase
          .from('site_config')
          .select('data')
          .eq('id', 1)
          .single();
        
        if (configData && configData.data) {
          const parsed = configData.data;
          setData({
            ...defaultData,
            ...parsed,
            importance: {
              ...defaultData.importance,
              ...(parsed.importance || {}),
            }
          });
        }
      } catch (err) {
        console.error("Error loading config from Supabase", err);
      }
    }
    loadData();
  }, []);

  const updateDataWithSupabase = async (newData: SlideData) => {
    setData(newData);
    localStorage.setItem("carnaval_slide_data", JSON.stringify(newData));
    
    try {
      await supabase
        .from('site_config')
        .upsert({ id: 1, data: newData });
    } catch(err) {
      console.error("Error saving config to Supabase", err);
    }
  };

  return (
    <DataContext.Provider value={{ data, updateData: updateDataWithSupabase }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => useContext(DataContext);
