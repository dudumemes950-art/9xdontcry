import React, { useState } from 'react';
import { useData, SlideData, ImportanceCard } from '../context/DataContext';

const Edit = () => {
  const { data, updateData } = useData();
  const [localData, setLocalData] = useState<SlideData>(data);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");

  const handleChange = (section: keyof SlideData, field: string, value: string) => {
    setLocalData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const handleImportanceCardChange = (index: number, field: keyof ImportanceCard, value: string) => {
    setLocalData(prev => {
      const newCards = [...prev.importance.cards];
      newCards[index] = { ...newCards[index], [field]: value };
      return {
        ...prev,
        importance: {
          ...prev.importance,
          cards: newCards
        }
      };
    });
  };

  const handleStudentChange = (index: number, value: string) => {
    setLocalData(prev => {
      const newStudents = [...prev.credits.students];
      newStudents[index] = value;
      return {
        ...prev,
        credits: {
          ...prev.credits,
          students: newStudents
        }
      };
    });
  };

  const save = () => {
    updateData(localData);
    alert('Salvo com sucesso!');
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#110c08] text-[#f4ecd8] p-8 flex items-center justify-center">
        <div className="max-w-md w-full space-y-6 text-center">
          <h1 className="text-3xl font-serif text-[#c8aa78] mb-2">Painel de Edição</h1>
          <p className="opacity-80">Por favor, insira a senha para alterar o conteúdo do site.</p>
          <div className="space-y-4">
            <input 
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-black bg-opacity-40 border border-[#c8aa78] border-opacity-30 rounded px-3 py-3 text-white text-center text-lg focus:outline-none focus:border-opacity-100"
              placeholder="Sua senha"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  if (password === "9xlindo") setIsAuthenticated(true);
                  else alert("Senha incorreta!");
                }
              }}
            />
            <button 
              onClick={() => {
                if (password === "9xlindo") setIsAuthenticated(true);
                else alert("Senha incorreta!");
              }}
              className="w-full bg-[#c8aa78] text-[#110c08] font-bold py-3 rounded hover:bg-[#d8ba88] transition-colors"
            >
              Acessar
            </button>
          </div>
          <button onClick={() => window.location.href = '/'} className="mt-4 text-[#c8aa78] hover:underline text-sm">
            ← Voltar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#110c08] text-[#f4ecd8] p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-10 border-b border-[#c8aa78] pb-4 border-opacity-30">
          <h1 className="text-4xl font-serif text-[#c8aa78]">Editar Informações</h1>
          <button 
            onClick={save}
            className="bg-[#c8aa78] text-[#110c08] px-6 py-2 rounded font-bold hover:bg-[#d8ba88] transition-colors"
          >
            Salvar Alterações
          </button>
        </div>

        <div className="space-y-12">
          {/* Intro Section */}
          <section className="bg-white bg-opacity-5 p-6 rounded-lg pointer-events-auto">
            <h2 className="text-2xl font-serif mb-4 text-[#c8aa78]">Página 1: Apresentação Cultural</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-1 opacity-80">Imagem de Fundo (URL)</label>
                <input type="text" value={localData.intro.heroImg} onChange={(e) => handleChange('intro', 'heroImg', e.target.value)} className="w-full bg-black bg-opacity-20 border border-[#c8aa78] border-opacity-30 rounded px-3 py-2 text-white" />
              </div>
              <div>
                <label className="block text-sm mb-1 opacity-80">Título</label>
                <input type="text" value={localData.intro.title} onChange={(e) => handleChange('intro', 'title', e.target.value)} className="w-full bg-black bg-opacity-20 border border-[#c8aa78] border-opacity-30 rounded px-3 py-2 text-white" />
              </div>
              <div>
                <label className="block text-sm mb-1 opacity-80">Subtítulo</label>
                <input type="text" value={localData.intro.subtitle} onChange={(e) => handleChange('intro', 'subtitle', e.target.value)} className="w-full bg-black bg-opacity-20 border border-[#c8aa78] border-opacity-30 rounded px-3 py-2 text-white" />
              </div>
              <div>
                <label className="block text-sm mb-1 opacity-80">Descrição</label>
                <textarea value={localData.intro.description} onChange={(e) => handleChange('intro', 'description', e.target.value)} className="w-full bg-black bg-opacity-20 border border-[#c8aa78] border-opacity-30 rounded px-3 py-2 text-white h-24" />
              </div>
            </div>
          </section>

          {/* History Section */}
          <section className="bg-white bg-opacity-5 p-6 rounded-lg pointer-events-auto">
            <h2 className="text-2xl font-serif mb-4 text-[#c8aa78]">Página 2: História</h2>
            <div className="space-y-6">
              <div>
                <label className="block text-sm mb-1 opacity-80">Imagem Card 1 (URL)</label>
                <input type="text" value={localData.history.heroImg} onChange={(e) => handleChange('history', 'heroImg', e.target.value)} className="w-full bg-black bg-opacity-20 border border-[#c8aa78] border-opacity-30 rounded px-3 py-2 text-white" />
              </div>
              
              <div className="p-4 bg-black bg-opacity-20 rounded border border-[#c8aa78] border-opacity-10">
                <h3 className="text-lg font-bold mb-3">Card 1</h3>
                <div className="space-y-3">
                  <input type="text" value={localData.history.card1Title} onChange={(e) => handleChange('history', 'card1Title', e.target.value)} className="w-full bg-black bg-opacity-40 border border-[#c8aa78] border-opacity-30 rounded px-3 py-2" placeholder="Título" />
                  <textarea value={localData.history.card1Text} onChange={(e) => handleChange('history', 'card1Text', e.target.value)} className="w-full bg-black bg-opacity-40 border border-[#c8aa78] border-opacity-30 rounded px-3 py-2 h-20" placeholder="Texto" />
                </div>
              </div>
              <div className="p-4 bg-black bg-opacity-20 rounded border border-[#c8aa78] border-opacity-10">
                <h3 className="text-lg font-bold mb-3">Card 2</h3>
                <div className="space-y-3">
                  <input type="text" value={localData.history.card2Title} onChange={(e) => handleChange('history', 'card2Title', e.target.value)} className="w-full bg-black bg-opacity-40 border border-[#c8aa78] border-opacity-30 rounded px-3 py-2" placeholder="Título" />
                  <textarea value={localData.history.card2Text} onChange={(e) => handleChange('history', 'card2Text', e.target.value)} className="w-full bg-black bg-opacity-40 border border-[#c8aa78] border-opacity-30 rounded px-3 py-2 h-20" placeholder="Texto" />
                </div>
              </div>
              <div className="p-4 bg-black bg-opacity-20 rounded border border-[#c8aa78] border-opacity-10">
                <h3 className="text-lg font-bold mb-3">Card 3</h3>
                <div className="space-y-3">
                  <input type="text" value={localData.history.card3Title} onChange={(e) => handleChange('history', 'card3Title', e.target.value)} className="w-full bg-black bg-opacity-40 border border-[#c8aa78] border-opacity-30 rounded px-3 py-2" placeholder="Título" />
                  <textarea value={localData.history.card3Text} onChange={(e) => handleChange('history', 'card3Text', e.target.value)} className="w-full bg-black bg-opacity-40 border border-[#c8aa78] border-opacity-30 rounded px-3 py-2 h-20" placeholder="Texto" />
                </div>
              </div>
            </div>
          </section>

          {/* Evolution Section */}
          <section className="bg-white bg-opacity-5 p-6 rounded-lg pointer-events-auto">
            <h2 className="text-2xl font-serif mb-4 text-[#c8aa78]">Página 3: Evolução</h2>
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm mb-1 opacity-80">Imagem à Direita (URL)</label>
                  <input type="text" value={localData.evolution.heroImg} onChange={(e) => handleChange('evolution', 'heroImg', e.target.value)} className="w-full bg-black bg-opacity-20 border border-[#c8aa78] border-opacity-30 rounded px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-sm mb-1 opacity-80">Imagem Menor do Card 1 (URL)</label>
                  <input type="text" value={localData.evolution.evolutionImg} onChange={(e) => handleChange('evolution', 'evolutionImg', e.target.value)} className="w-full bg-black bg-opacity-20 border border-[#c8aa78] border-opacity-30 rounded px-3 py-2 text-white" />
                </div>
              </div>

              <div className="p-4 bg-black bg-opacity-20 rounded border border-[#c8aa78] border-opacity-10">
                <input type="text" value={localData.evolution.card1Title} onChange={(e) => handleChange('evolution', 'card1Title', e.target.value)} className="w-full bg-black bg-opacity-40 border border-[#c8aa78] border-opacity-30 rounded px-3 py-2 mb-3" placeholder="Título Card 1" />
                <textarea value={localData.evolution.card1Text} onChange={(e) => handleChange('evolution', 'card1Text', e.target.value)} className="w-full bg-black bg-opacity-40 border border-[#c8aa78] border-opacity-30 rounded px-3 py-2 h-20" placeholder="Texto Card 1" />
              </div>
              <div className="p-4 bg-black bg-opacity-20 rounded border border-[#c8aa78] border-opacity-10">
                <input type="text" value={localData.evolution.card2Title} onChange={(e) => handleChange('evolution', 'card2Title', e.target.value)} className="w-full bg-black bg-opacity-40 border border-[#c8aa78] border-opacity-30 rounded px-3 py-2 mb-3" placeholder="Título Card 2" />
                <textarea value={localData.evolution.card2Text} onChange={(e) => handleChange('evolution', 'card2Text', e.target.value)} className="w-full bg-black bg-opacity-40 border border-[#c8aa78] border-opacity-30 rounded px-3 py-2 h-20" placeholder="Texto Card 2" />
              </div>
              <div>
                <label className="block text-sm mb-1 opacity-80">Frase de Destaque</label>
                <input type="text" value={localData.evolution.quote} onChange={(e) => handleChange('evolution', 'quote', e.target.value)} className="w-full bg-black bg-opacity-20 border border-[#c8aa78] border-opacity-30 rounded px-3 py-2 text-white" />
              </div>
            </div>
          </section>

          {/* Importance Section */}
          <section className="bg-white bg-opacity-5 p-6 rounded-lg pointer-events-auto">
            <h2 className="text-2xl font-serif mb-4 text-[#c8aa78]">Página 4: Importância</h2>
            <div className="space-y-6">
              <div>
                <label className="block text-sm mb-1 opacity-80">Imagem (URL)</label>
                <input type="text" value={localData.importance.commerceImg} onChange={(e) => handleChange('importance', 'commerceImg', e.target.value)} className="w-full bg-black bg-opacity-20 border border-[#c8aa78] border-opacity-30 rounded px-3 py-2 text-white" />
              </div>
              <div>
                <label className="block text-sm mb-1 opacity-80">Descrição Principal</label>
                <textarea value={localData.importance.description} onChange={(e) => handleChange('importance', 'description', e.target.value)} className="w-full bg-black bg-opacity-20 border border-[#c8aa78] border-opacity-30 rounded px-3 py-2 text-white h-24" />
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                {localData.importance.cards.map((card, i) => (
                  <div key={i} className="p-4 bg-black bg-opacity-20 rounded border border-[#c8aa78] border-opacity-10 space-y-3">
                    <input type="text" value={card.icon} onChange={(e) => handleImportanceCardChange(i, 'icon', e.target.value)} className="w-full bg-black bg-opacity-40 border border-[#c8aa78] border-opacity-30 rounded px-3 py-2 text-2xl text-center" placeholder="Ícone (Emoji)" />
                    <input type="text" value={card.title} onChange={(e) => handleImportanceCardChange(i, 'title', e.target.value)} className="w-full bg-black bg-opacity-40 border border-[#c8aa78] border-opacity-30 rounded px-3 py-2" placeholder="Título" />
                    <textarea value={card.text} onChange={(e) => handleImportanceCardChange(i, 'text', e.target.value)} className="w-full bg-black bg-opacity-40 border border-[#c8aa78] border-opacity-30 rounded px-3 py-2 h-24" placeholder="Texto" />
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Cultural Preservation Section */}
          <section className="bg-white bg-opacity-5 p-6 rounded-lg pointer-events-auto">
            <h2 className="text-2xl font-serif mb-4 text-[#c8aa78]">Página 5: Resgate Cultural</h2>
            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm mb-1 opacity-80">Imagem Principal (Cima)</label>
                  <input type="text" value={localData.cultural.culturalImg} onChange={(e) => handleChange('cultural', 'culturalImg', e.target.value)} className="w-full bg-black bg-opacity-20 border border-[#c8aa78] border-opacity-30 rounded px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-sm mb-1 opacity-80">Imagem Inferior (Baixo)</label>
                  <input type="text" value={localData.cultural.historyImg} onChange={(e) => handleChange('cultural', 'historyImg', e.target.value)} className="w-full bg-black bg-opacity-20 border border-[#c8aa78] border-opacity-30 rounded px-3 py-2 text-white" />
                </div>
              </div>

              <div>
                <label className="block text-sm mb-1 opacity-80">Subtítulo</label>
                <input type="text" value={localData.cultural.subtitle} onChange={(e) => handleChange('cultural', 'subtitle', e.target.value)} className="w-full bg-black bg-opacity-20 border border-[#c8aa78] border-opacity-30 rounded px-3 py-2 text-white" />
              </div>
              <div>
                <label className="block text-sm mb-1 opacity-80">Primeiro Parágrafo</label>
                <textarea value={localData.cultural.description1} onChange={(e) => handleChange('cultural', 'description1', e.target.value)} className="w-full bg-black bg-opacity-20 border border-[#c8aa78] border-opacity-30 rounded px-3 py-2 text-white h-24" />
              </div>
              <div>
                <label className="block text-sm mb-1 opacity-80">Segundo Parágrafo</label>
                <textarea value={localData.cultural.description2} onChange={(e) => handleChange('cultural', 'description2', e.target.value)} className="w-full bg-black bg-opacity-20 border border-[#c8aa78] border-opacity-30 rounded px-3 py-2 text-white h-24" />
              </div>
              <div>
                <label className="block text-sm mb-1 opacity-80">Frase de Destaque</label>
                <input type="text" value={localData.cultural.quote} onChange={(e) => handleChange('cultural', 'quote', e.target.value)} className="w-full bg-black bg-opacity-20 border border-[#c8aa78] border-opacity-30 rounded px-3 py-2 text-white" />
              </div>
            </div>
          </section>

          {/* Conclusion Section */}
          <section className="bg-white bg-opacity-5 p-6 rounded-lg pointer-events-auto">
            <h2 className="text-2xl font-serif mb-4 text-[#c8aa78]">Página 6: Conclusão</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-1 opacity-80">Imagem de Fundo (URL)</label>
                <input type="text" value={localData.conclusion.heroImg} onChange={(e) => handleChange('conclusion', 'heroImg', e.target.value)} className="w-full bg-black bg-opacity-20 border border-[#c8aa78] border-opacity-30 rounded px-3 py-2 text-white" />
              </div>
              <div>
                <label className="block text-sm mb-1 opacity-80">Texto de Conclusão</label>
                <textarea value={localData.conclusion.text} onChange={(e) => handleChange('conclusion', 'text', e.target.value)} className="w-full bg-black bg-opacity-20 border border-[#c8aa78] border-opacity-30 rounded px-3 py-2 text-white h-32" />
              </div>
            </div>
          </section>

          {/* Credits Section */}
          <section className="bg-white bg-opacity-5 p-6 rounded-lg pointer-events-auto">
            <h2 className="text-2xl font-serif mb-4 text-[#c8aa78]">Página 7: Créditos / Ficha Técnica</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm mb-1 opacity-80">Escola</label>
                <input type="text" value={localData.credits.school} onChange={(e) => handleChange('credits', 'school', e.target.value)} className="w-full bg-black bg-opacity-20 border border-[#c8aa78] border-opacity-30 rounded px-3 py-2 text-white" />
              </div>
              <div>
                <label className="block text-sm mb-1 opacity-80">Disciplina</label>
                <input type="text" value={localData.credits.subject} onChange={(e) => handleChange('credits', 'subject', e.target.value)} className="w-full bg-black bg-opacity-20 border border-[#c8aa78] border-opacity-30 rounded px-3 py-2 text-white" />
              </div>
              <div>
                <label className="block text-sm mb-1 opacity-80">Professor(a)</label>
                <input type="text" value={localData.credits.teacher} onChange={(e) => handleChange('credits', 'teacher', e.target.value)} className="w-full bg-black bg-opacity-20 border border-[#c8aa78] border-opacity-30 rounded px-3 py-2 text-white" />
              </div>
              <div>
                <label className="block text-sm mb-1 opacity-80">Turma</label>
                <input type="text" value={localData.credits.class} onChange={(e) => handleChange('credits', 'class', e.target.value)} className="w-full bg-black bg-opacity-20 border border-[#c8aa78] border-opacity-30 rounded px-3 py-2 text-white" />
              </div>
              <div>
                <label className="block text-sm mb-1 opacity-80">Ano</label>
                <input type="text" value={localData.credits.year} onChange={(e) => handleChange('credits', 'year', e.target.value)} className="w-full bg-black bg-opacity-20 border border-[#c8aa78] border-opacity-30 rounded px-3 py-2 text-white" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm mb-3 opacity-80">Alunos</label>
                <div className="grid grid-cols-2 gap-3">
                  {localData.credits.students.map((student, i) => (
                    <input 
                      key={i} 
                      type="text" 
                      value={student} 
                      onChange={(e) => handleStudentChange(i, e.target.value)} 
                      className="w-full bg-black bg-opacity-20 border border-[#c8aa78] border-opacity-30 rounded px-3 py-2 text-white" 
                      placeholder={`Aluno ${i + 1}`} 
                    />
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="mt-8 mb-20 text-center pointer-events-auto">
          <button 
            onClick={() => {
              window.location.href = '/';
            }}
            className="text-[#c8aa78] hover:underline"
          >
            ← Voltar para a apresentação
          </button>
        </div>
      </div>
    </div>
  );
};

export default Edit;
