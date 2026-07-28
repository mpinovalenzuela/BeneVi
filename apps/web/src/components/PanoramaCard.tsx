import React from 'react';
import { PanoramaResponse } from '@benevi/shared-types';
import { Clock, MapPin, Tag, Heart } from 'lucide-react';

interface PanoramaCardProps {
  panorama: PanoramaResponse;
  onFavoriteToggle?: (id: string) => void;
}

export const PanoramaCard: React.FC<PanoramaCardProps> = ({
  panorama,
  onFavoriteToggle,
}) => {
  const fallbackImage =
    'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80';

  const categoryColor = panorama.categoria?.color || '#8B5CF6';

  return (
    <div className="group relative bg-slate-800/60 backdrop-blur-md rounded-2xl border border-slate-700/60 overflow-hidden shadow-lg hover:shadow-2xl hover:border-indigo-500/50 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
      <div>
        {/* Imagen del panorama */}
        <div className="relative h-48 w-full overflow-hidden bg-slate-900">
          <img
            src={panorama.imagenUrl || fallbackImage}
            alt={panorama.titulo}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />

          {/* Badge de Categoría */}
          <div className="absolute top-3 left-3">
            <span
              style={{ backgroundColor: `${categoryColor}DD` }}
              className="px-2.5 py-1 text-[11px] font-bold text-white uppercase tracking-wider rounded-lg shadow-md backdrop-blur-sm"
            >
              {panorama.categoria?.nombre || 'General'}
            </span>
          </div>

          {/* Badge Gratis / Precio */}
          <div className="absolute top-3 right-3">
            {panorama.esGratis ? (
              <span className="px-2.5 py-1 text-[11px] font-extrabold bg-emerald-500/90 text-slate-950 uppercase tracking-wider rounded-lg shadow-md backdrop-blur-sm border border-emerald-400/50">
                Gratis
              </span>
            ) : (
              <span className="px-2.5 py-1 text-[11px] font-bold bg-slate-900/80 text-amber-300 rounded-lg shadow-md backdrop-blur-sm border border-amber-500/30">
                ${panorama.costo.toLocaleString('es-CL')}
              </span>
            )}
          </div>

          {/* Botón de Favorito */}
          {onFavoriteToggle && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onFavoriteToggle(panorama.id);
              }}
              className="absolute bottom-3 right-3 p-2 rounded-full bg-slate-900/60 hover:bg-slate-900/90 border border-slate-700/60 text-slate-300 hover:text-rose-500 transition-colors"
            >
              <Heart className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Contenido */}
        <div className="p-4 space-y-2.5">
          <h3 className="text-base font-bold text-white group-hover:text-indigo-400 transition-colors line-clamp-1">
            {panorama.titulo}
          </h3>

          <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
            {panorama.descripcion}
          </p>

          <div className="pt-2 border-t border-slate-700/50 space-y-1.5 text-xs text-slate-300">
            {/* Horario */}
            <div className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
              <span className="font-medium text-slate-200">{panorama.horario}</span>
            </div>

            {/* Ubicación Corta */}
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-rose-400 shrink-0" />
              <span className="truncate text-slate-300">
                {panorama.comuna}, {panorama.ciudad}
                {panorama.barrio ? ` (${panorama.barrio})` : ''}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Card */}
      <div className="px-4 pb-4 pt-2">
        <button className="w-full py-2 text-xs font-semibold text-indigo-300 hover:text-white bg-indigo-950/40 hover:bg-indigo-600 border border-indigo-500/30 hover:border-indigo-500 rounded-xl transition-all duration-200">
          Ver Detalles
        </button>
      </div>
    </div>
  );
};
