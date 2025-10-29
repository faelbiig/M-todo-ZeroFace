
import React, { useState, useMemo } from 'react';
import { quizData } from './constants/quizData';
import type { Stage } from './types';
import WelcomeScreen from './components/WelcomeScreen';
import QuizScreen from './components/QuizScreen';
import ResultScreen from './components/ResultScreen';
import ZeroFaceLogo from './components/ZeroFaceLogo';

const App: React.FC = () => {
  const [currentStageIndex, setCurrentStageIndex] = useState(-1); // -1 for welcome, 0+ for quiz
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [score, setScore] = useState(0);

  // Filter for a specific variation for a consistent quiz experience.
  // Change 'A' to 'B' or 'C' to test other variations.
  const activeQuizData: Stage[] = useMemo(() => 
    quizData.map(stage => ({
      ...stage,
      questions: stage.questions.filter(q => q.variation === 'A')
    })).filter(stage => stage.questions.length > 0 && stage.stage_id !== 'micro_quiz_checkout'), // Excluding checkout quiz for main flow
    []
  );

  const handleStart = () => {
    setCurrentStageIndex(0);
  };

  const handleAnswer = (questionId: string, answer: string | string[], questionScore: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
    setScore(prev => prev + questionScore);

    setTimeout(() => {
      const currentStage = activeQuizData[currentStageIndex];
      const currentQuestionIndex = currentStage.questions.findIndex(q => q.id === questionId.split('-')[0]);

      if (currentQuestionIndex < currentStage.questions.length - 1) {
        // Next question in the same stage
        // This logic is handled within QuizScreen
      } else {
        // Next stage
        if (currentStageIndex < activeQuizData.length - 1) {
          setCurrentStageIndex(prev => prev + 1);
        } else {
          // End of quiz
          setCurrentStageIndex(activeQuizData.length);
        }
      }
    }, 800); // Delay to show feedback
  };

  const isQuizStarted = currentStageIndex > -1;
  const isQuizFinished = currentStageIndex >= activeQuizData.length;

  return (
    <div className="bg-black min-h-screen text-white font-sans flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_rgba(0,255,155,0.1)_0,_transparent_40%)] opacity-50"></div>
      <div className="relative z-10 w-full max-w-2xl mx-auto flex flex-col items-center">
        <header className="mb-8">
          <ZeroFaceLogo />
        </header>

        <main className="w-full">
          {!isQuizStarted && <WelcomeScreen onStart={handleStart} />}
          {isQuizStarted && !isQuizFinished && (
            <QuizScreen
              stage={activeQuizData[currentStageIndex]}
              onAnswer={handleAnswer}
              totalStages={activeQuizData.length}
              currentStageIndex={currentStageIndex}
            />
          )}
          {isQuizFinished && <ResultScreen score={score} />}
        </main>
      </div>
    </div>
  );
};

export default App;
