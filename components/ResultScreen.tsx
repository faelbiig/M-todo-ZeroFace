import React from 'react';
import CheckIcon from './icons/CheckIcon';

interface ResultScreenProps {
  score: number;
}

const ResultScreen: React.FC<ResultScreenProps> = ({ score }) => {
  const getResult = () => {
    const checkoutLink = "https://pay.cakto.com.br/k2me8h9_625213";

    if (score >= 25) {
      return {
        title: "PERFIL IDEAL: Você Está Pronto!",
        description: "Seu perfil e suas respostas mostram um alinhamento perfeito com o Método ZeroFace. Você tem o potencial para gerar resultados expressivos em tempo recorde.",
        cta: "Acessar o Método ZeroFace",
        features: ["Alto Potencial de Lucro", "Mentalidade Alinhada", "Pronto para Ação Imediata"],
        color: "green",
        link: checkoutLink
      };
    } else if (score >= 15) {
      return {
        title: "Alto Potencial Detectado",
        description: "Você possui as características de quem pode se beneficiar imensamente do método. Com o direcionamento certo, seus objetivos são totalmente alcançáveis.",
        cta: "Descubra o Caminho",
        features: ["Curiosidade Estratégica", "Potencial Inexplorado", "Disposto a Aprender"],
        color: "yellow",
        link: checkoutLink
      };
    } else {
      return {
        title: "Análise Concluída",
        description: "Identificamos alguns pontos que precisam de atenção. O Método ZeroFace pode ser o que falta para você destravar, mas é importante começar com as expectativas certas.",
        cta: "Veja Mais Detalhes",
        features: ["Ponto de Partida Sólido", "Buscando Clareza", "Oportunidade de Crescimento"],
        color: "gray",
        link: checkoutLink
      };
    }
  };

  const result = getResult();
  const colorClass = {
    green: "border-green-500 text-green-400 shadow-[0_0_25px_rgba(0,255,155,0.6)]",
    yellow: "border-yellow-500 text-yellow-400 shadow-[0_0_25px_rgba(255,255,0,0.5)]",
    gray: "border-gray-600 text-gray-300"
  };

  return (
    <div className={`text-center bg-gray-900/60 backdrop-blur-sm border ${colorClass[result.color]} rounded-2xl p-8 max-w-lg mx-auto animate-fade-in`}>
      <h1 className={`text-3xl font-bold mb-4`}>{result.title}</h1>
      <p className="text-gray-300 mb-6">
        {result.description}
      </p>
      <div className="border-t border-b border-gray-700 py-4 my-6">
         <ul className="text-left space-y-2 inline-block">
          {result.features.map(feature => (
             <li key={feature} className="flex items-center"><CheckIcon className={`h-5 w-5 mr-2`} /> {feature}</li>
          ))}
        </ul>
      </div>
      <p className="mb-6 text-lg">O próximo passo é seu.</p>
      <a
        href={result.link} // Use the result link here
        className="bg-green-500 text-black font-bold py-3 px-10 rounded-lg text-xl hover:bg-green-400 transition-all duration-300 transform hover:scale-105 shadow-[0_0_20px_rgba(0,255,155,0.5)]"
      >
        {result.cta}
      </a>
    </div>
  );
};

export default ResultScreen;