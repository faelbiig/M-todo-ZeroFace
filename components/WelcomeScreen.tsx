
import React from 'react';
import CheckIcon from './icons/CheckIcon';

interface WelcomeScreenProps {
  onStart: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  return (
    <div className="text-center bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 max-w-lg mx-auto animate-fade-in">
      <h1 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-300 to-green-500 mb-4">
        Descubra seu Potencial ZeroFace
      </h1>
      <p className="text-gray-300 mb-6 text-lg">
        Este quiz rápido de 1 minuto vai revelar se você está pronto para lucrar com vídeos de IA, sem nunca mostrar seu rosto.
      </p>
      <ul className="text-left mb-8 space-y-2 inline-block">
        <li className="flex items-center"><CheckIcon className="h-5 w-5 text-green-400 mr-2" /> Análise de Perfil</li>
        <li className="flex items-center"><CheckIcon className="h-5 w-5 text-green-400 mr-2" /> Potencial de Lucro</li>
        <li className="flex items-center"><CheckIcon className="h-5 w-5 text-green-400 mr-2" /> Próximos Passos</li>
      </ul>
      <div>
        <button
          onClick={onStart}
          className="bg-green-500 text-black font-bold py-3 px-10 rounded-lg text-xl hover:bg-green-400 transition-all duration-300 transform hover:scale-105 shadow-[0_0_20px_rgba(0,255,155,0.5)]"
        >
          COMEÇAR AGORA
        </button>
      </div>
       <p className="text-gray-500 mt-4 text-sm">Sem cadastros, sem compromisso.</p>
    </div>
  );
};

export default WelcomeScreen;
