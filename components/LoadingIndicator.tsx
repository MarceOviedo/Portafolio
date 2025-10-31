
import React from 'react';

export const LoadingIndicator: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-gray-700">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-cyan-500 mb-6"></div>
      <h2 className="text-2xl font-bold text-white mb-2">Generando tu portafolio...</h2>
      <p className="text-gray-400 max-w-sm">La inteligencia artificial está personalizando tu contenido. ¡Esto solo tomará un momento!</p>
    </div>
  );
};
