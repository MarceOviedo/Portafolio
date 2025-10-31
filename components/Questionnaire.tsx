
import React, { useState } from 'react';
import type { Answers, Question } from '../types';
import { Button } from './ui/Button';

interface QuestionnaireProps {
  questions: Question[];
  answers: Answers;
  setAnswers: React.Dispatch<React.SetStateAction<Answers>>;
  onSubmit: (answers: Answers) => void;
  error: string | null;
}

export const Questionnaire: React.FC<QuestionnaireProps> = ({ questions, answers, setAnswers, onSubmit, error }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const currentQuestion = questions[currentQuestionIndex];

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setAnswers(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(answers);
  };
  
  const isLastQuestion = currentQuestionIndex === questions.length - 1;
  const isCurrentAnswerEmpty = !answers[currentQuestion.id];

  return (
    <div className="w-full max-w-2xl mx-auto bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl shadow-2xl border border-gray-700">
        <h1 className="text-3xl font-bold text-center text-cyan-400 mb-2">Crea tu Portafolio</h1>
        <p className="text-center text-gray-400 mb-8">Responde 5 preguntas para empezar.</p>

      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-400">Pregunta {currentQuestionIndex + 1} de {questions.length}</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2.5">
          <div className="bg-cyan-500 h-2.5 rounded-full" style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%`, transition: 'width 0.3s ease-in-out' }}></div>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="mb-6 min-h-[220px]">
          <label htmlFor={currentQuestion.id} className="block text-xl font-semibold mb-3 text-gray-100">{currentQuestion.label}</label>
          {currentQuestion.type === 'textarea' ? (
            <textarea
              id={currentQuestion.id}
              name={currentQuestion.id}
              value={answers[currentQuestion.id]}
              onChange={handleChange}
              placeholder={currentQuestion.placeholder}
              rows={5}
              className="w-full p-3 bg-gray-900 border-2 border-gray-700 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors text-gray-200 placeholder-gray-500"
              required
            />
          ) : (
            <input
              type="text"
              id={currentQuestion.id}
              name={currentQuestion.id}
              value={answers[currentQuestion.id]}
              onChange={handleChange}
              placeholder={currentQuestion.placeholder}
              className="w-full p-3 bg-gray-900 border-2 border-gray-700 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors text-gray-200 placeholder-gray-500"
              required
            />
          )}
          {currentQuestion.info && <p className="text-xs text-gray-400 mt-2">{currentQuestion.info}</p>}
        </div>

        {error && <div className="bg-red-500/20 border border-red-500 text-red-300 p-3 rounded-lg mb-4 text-center">{error}</div>}

        <div className="flex justify-between items-center">
          <Button type="button" onClick={handlePrev} disabled={currentQuestionIndex === 0} variant="secondary">
            Anterior
          </Button>
          
          {isLastQuestion ? (
            <Button type="submit" disabled={isCurrentAnswerEmpty}>
              Generar Portafolio
            </Button>
          ) : (
            <Button type="button" onClick={handleNext} disabled={isCurrentAnswerEmpty}>
              Siguiente
            </Button>
          )}
        </div>
      </form>
    </div>
  );
};
