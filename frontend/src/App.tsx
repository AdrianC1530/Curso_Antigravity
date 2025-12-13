import React from 'react';

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      <div className="bg-white/10 backdrop-blur-lg rounded-xl p-8 shadow-2xl border border-white/20 max-w-md w-full text-center">
        <h1 className="text-4xl font-bold text-white mb-4 drop-shadow-md">
          Curso Antigravity 🚀
        </h1>
        <p className="text-lg text-white/90 mb-6">
          Entorno configurado exitosamente.
          <br />
          <span className="font-mono text-sm bg-black/20 px-2 py-1 rounded mt-2 inline-block">
            React + TS + Tailwind v3
          </span>
        </p>
        <button className="bg-white text-purple-600 font-semibold py-2 px-6 rounded-full hover:bg-opacity-90 transition-all shadow-lg hover:scale-105 active:scale-95">
          ¡Empecemos!
        </button>
      </div>
    </div>
  );
}

export default App;
