
import React, { useState, useCallback } from 'react';
import { Questionnaire } from './components/Questionnaire';
import { PortfolioView } from './components/PortfolioView';
import { LoadingIndicator } from './components/LoadingIndicator';
import { generatePortfolioContent } from './services/geminiService';
import { portfolioQuestions } from './constants';
import type { Answers, PortfolioData } from './types';

type AppState = 'questionnaire' | 'loading' | 'portfolio';

const initialAnswers: Answers = {
  fullName: '',
  headline: '',
  passion: '',
  skills: '',
  project: '',
};

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('questionnaire');
  const [answers, setAnswers] = useState<Answers>(initialAnswers);
  const [portfolioData, setPortfolioData] = useState<PortfolioData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleQuizComplete = useCallback(async (finalAnswers: Answers) => {
    setAppState('loading');
    setError(null);
    try {
      const generatedContent = await generatePortfolioContent(finalAnswers);

      const skillList = finalAnswers.skills.split(',').map(s => s.trim()).filter(s => s);

      const [projectName, projectDesc, projectTech] = finalAnswers.project.split(';').map(s => s.trim());
      
      const projectTechnologies = projectTech ? projectTech.split(',').map(t => t.trim()) : [];

      setPortfolioData({
        fullName: finalAnswers.fullName,
        headline: finalAnswers.headline,
        professionalSummary: generatedContent.professionalSummary,
        skills: skillList,
        project: {
            name: projectName || "Proyecto Destacado",
            description: generatedContent.projectDescription,
            technologies: projectTechnologies,
        },
      });
      setAppState('portfolio');
    } catch (err) {
      console.error('Error generating portfolio:', err);
      setError('Hubo un error al generar el portafolio. Por favor, revisa tus respuestas y vuelve a intentarlo.');
      setAppState('questionnaire');
    }
  }, []);

  const handleReset = () => {
    setAnswers(initialAnswers);
    setPortfolioData(null);
    setError(null);
    setAppState('questionnaire');
  };

  const renderContent = () => {
    switch (appState) {
      case 'questionnaire':
        return (
          <Questionnaire
            questions={portfolioQuestions}
            answers={answers}
            setAnswers={setAnswers}
            onSubmit={handleQuizComplete}
            error={error}
          />
        );
      case 'loading':
        return <LoadingIndicator />;
      case 'portfolio':
        return portfolioData ? (
          <PortfolioView data={portfolioData} onReset={handleReset} />
        ) : null;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 transition-all duration-500">
      <div className="w-full max-w-4xl mx-auto">
        {renderContent()}
      </div>
    </div>
  );
};

export default App;
