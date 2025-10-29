
import React, { useState, useEffect } from 'react';
import type { Question } from '../types';
import CheckIcon from './icons/CheckIcon';

interface QuestionCardProps {
  question: Question;
  onAnswer: (questionId: string, answer: string | string[], score: number) => void;
  onNext: () => void;
  isLastInStage: boolean;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question, onAnswer, onNext, isLastInStage }) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState('');
  const [answered, setAnswered] = useState(false);

  const handleSelect = (option: string) => {
    if (answered) return;
    setSelected(option);
    setAnswered(true);

    let score = 0;
    if (question.score_weights && question.score_weights[option]) {
      score = question.score_weights[option];
    }
    
    // Using a unique ID with variation to store answer
    const uniqueQuestionId = `${question.id}-${question.variation}`;
    
    onAnswer(uniqueQuestionId, option, score);
    
    if (!isLastInStage) {
        setTimeout(onNext, 800);
    }
  };
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  }

  const handleSubmitInput = (e: React.FormEvent) => {
    e.preventDefault();
    if (answered || !inputValue.trim()) return;
    setAnswered(true);
    
    const score = question.score_weight || 0;
    const uniqueQuestionId = `${question.id}-${question.variation}`;

    onAnswer(uniqueQuestionId, inputValue, score);

     if (!isLastInStage) {
        setTimeout(onNext, 800);
    }
  }

  const renderOptions = () => {
    switch (question.type) {
      case 'single_choice':
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
            {question.options?.map(option => {
              const isSelected = selected === option;
              return (
                <button
                  key={option}
                  onClick={() => handleSelect(option)}
                  disabled={answered}
                  className={`p-4 border-2 rounded-lg text-lg font-semibold transition-all duration-300 w-full text-left
                    ${isSelected 
                      ? 'bg-green-500 border-green-400 text-black scale-105' 
                      : 'bg-gray-800 border-gray-700 hover:border-green-500 hover:bg-gray-700'}
                    ${answered && !isSelected ? 'opacity-50' : ''}
                  `}
                >
                  {option}
                </button>
              );
            })}
          </div>
        );
       case 'open':
         return (
           <form onSubmit={handleSubmitInput} className="mt-6 flex gap-3">
             <input
              type="text"
              value={inputValue}
              onChange={handleInputChange}
              placeholder={question.placeholder}
              disabled={answered}
              className="flex-grow bg-gray-800 border-2 border-gray-700 rounded-lg p-4 text-lg focus:border-green-500 focus:ring-0 outline-none transition"
             />
             <button type="submit" disabled={answered} className="bg-green-500 text-black font-bold py-3 px-6 rounded-lg text-lg hover:bg-green-400 transition-all disabled:opacity-50">
                Enviar
             </button>
           </form>
         )
      default:
        return null;
    }
  };
  
  return (
    <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 w-full max-w-2xl mx-auto">
      <p className="text-2xl md:text-3xl font-bold text-center leading-tight">
        {question.question}
      </p>
      {renderOptions()}
      {answered && (
         <div className="mt-6 text-center text-green-300 flex items-center justify-center gap-2 animate-fade-in">
           <CheckIcon className="h-5 w-5"/>
           <p>{question.followup_microcopy}</p>
         </div>
      )}
    </div>
  );
};

export default QuestionCard;
