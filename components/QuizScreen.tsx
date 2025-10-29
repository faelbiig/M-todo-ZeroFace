
import React, { useState, useEffect } from 'react';
import type { Stage, Question } from '../types';
import ProgressBar from './ProgressBar';
import QuestionCard from './QuestionCard';

interface QuizScreenProps {
  stage: Stage;
  onAnswer: (questionId: string, answer: string | string[], score: number) => void;
  totalStages: number;
  currentStageIndex: number;
}

const QuizScreen: React.FC<QuizScreenProps> = ({ stage, onAnswer, totalStages, currentStageIndex }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [key, setKey] = useState(0); // Used to re-render QuestionCard on stage change

  useEffect(() => {
    setCurrentQuestionIndex(0);
    setKey(prev => prev + 1); // Force re-render of QuestionCard for the new stage
  }, [stage]);

  const handleNextQuestion = () => {
    setCurrentQuestionIndex(prev => prev + 1);
  };
  
  const question = stage.questions[currentQuestionIndex];
  
  // Use a unique key for QuestionCard to ensure it resets its state when the question changes.
  const questionKey = `${stage.stage_id}-${question.id}-${currentQuestionIndex}`;

  return (
    <div className="w-full animate-fade-in">
       <ProgressBar current={currentStageIndex} total={totalStages} />
      <h2 className="text-center text-xl font-light text-green-400 mb-6">{stage.stage_title}</h2>
      <QuestionCard 
        key={questionKey}
        question={question} 
        onAnswer={onAnswer}
        onNext={handleNextQuestion}
        isLastInStage={currentQuestionIndex === stage.questions.length - 1}
      />
    </div>
  );
};

export default QuizScreen;
