import React, { useState } from 'react';
import { Calendar as CalendarIcon, MapPin, Search, Filter, Sparkles, Tag, Heart } from 'lucide-react';

export const HomePage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('Región Metropolitana de Santiago');
  const [selectedComuna, setSelectedComuna] = useState('Todas');
  const [selectedCategory, setSelectedCategory] = useState('Todas');

  // Categorías de ejemplo para el MVP inicial
  const categories = [
    { id: 'all', nombre: 'Todas', icono: '✨', color: 'indigo' },
    { id: '1', nombre: 'Cultural', icono: '🎭', color: 'purple' },
    { id: '2', nombre: 'Ferias', icono: '🎪', color: 'amber' },
    { id: '3', nombre: 'Deportivo', icono: '⚽', color: 'emerald' },
    { id: '4', nombre: 'Gastronómico', icono: '🍷', color: 'rose' },
  ];

  // Comunas de la RM para demostración
  const comunasRM = ['Todas', 'Providencia', 'Santiago', 'Las Condes', 'Ñuñoa', 'Vitacura'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Hero Section */}
      <div className="relative rounded-3xl p-8 sm:p-12 overflow-hidden glass-panel border border-slate-800/80">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Ocio y Cultura en Chile
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Descubre qué hacer hoy en tu <span className="gradient-text">ciudad</span>
          </h1>
          <p className="text-slate-400 text-sm sm:text-base">
            Ferias, actividades culturales, deportivas y más en un solo lugar.
          </p>

          {/* Search & Location Bar */}
          <div className="pt-4 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar por título, lugar u organizador..."
                className="w-full bg-slate-900/90 border border-slate-800 rounded-2xl pl-11 pr-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-all"
              />
            </div>
            <div className="relative sm:w-56">
              <MapPin className="w-5 h-5 text-sky-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <select
                value={selectedComuna}
                onChange={(e) => setSelectedComuna(e.target.value)}
                className="w-full bg-slate-900/90 border border-slate-800 rounded-2xl pl-11 pr-8 py-3 text-sm text-slate-100 focus:outline-none focus:border-indigo-500 transition-all appearance-none cursor-pointer"
              >
                {comunasRM.map((comuna) => (
                  <option key={comuna} value={comuna} className="bg-slate-900 text-slate-100">
                    {comuna === 'Todas' ? 'Todas las Comunas' : comuna}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Category Pills */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Tag className="w-4 h-4 text-indigo-400" /> Categorías
          </h2>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.nombre)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat.nombre
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/25'
                  : 'bg-slate-900/80 border border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
              }`}
            >
              <span>{cat.icono}</span>
              <span>{cat.nombre}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Panoramas List Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-xl font-bold text-white">Panoramas Destacados</h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Mostrando panoramas para {selectedComuna === 'Todas' ? 'Santiago' : selectedComuna}
          </p>
        </div>
      </div>

      {/* Empty State Showcase */}
      <div className="glass-panel rounded-3xl p-12 text-center space-y-4 max-w-xl mx-auto border border-slate-800/80">
        <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 mx-auto flex items-center justify-center">
          <CalendarIcon className="w-8 h-8 text-indigo-400" />
        </div>
        <h4 className="text-lg font-bold text-white">Próximos eventos en preparación</h4>
        <p className="text-xs text-slate-400 leading-relaxed">
          El catálogo de panoramas está sincronizando con la API REST de NestJS. Puedes autenticarte o crear un usuario administrador para añadir eventos desde el panel.
        </p>
      </div>
    </div>
  );
};
