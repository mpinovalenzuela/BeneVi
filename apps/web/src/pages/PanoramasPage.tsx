import React, { useEffect, useState, useRef, useCallback } from 'react';
import { CategoryResponse, PanoramaResponse, formatDateToYYYYMMDD } from '@benevi/shared-types';
import { panoramasService } from '../services/panoramas.service';
import { DateStrip } from '../components/DateStrip';
import { CategoryChips } from '../components/CategoryChips';
import { PanoramaCard } from '../components/PanoramaCard';
import { PanoramaSkeletonGrid } from '../components/PanoramaSkeleton';
import { Search, Filter, Frown, Sparkles, CheckCircle2 } from 'lucide-react';

export const PanoramasPage: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<string>(formatDateToYYYYMMDD(new Date()));
  const [categories, setCategories] = useState<CategoryResponse[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('');
  const [searchText, setSearchText] = useState<string>('');
  const [onlyGratis, setOnlyGratis] = useState<boolean>(false);

  const [panoramas, setPanoramas] = useState<PanoramaResponse[]>([]);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState<boolean>(false);
  const [loadingInitial, setLoadingInitial] = useState<boolean>(true);
  const [loadingMore, setLoadingMore] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const observerTargetRef = useRef<HTMLDivElement | null>(null);

  // Cargar categorías al montar
  useEffect(() => {
    panoramasService
      .getCategorias()
      .then(setCategories)
      .catch((err) => console.error('Error al cargar categorías:', err));
  }, []);

  // Función para cargar datos (inicial o con reset de filtros)
  const fetchPanoramas = useCallback(
    async (cursorToUse?: string, append = false) => {
      if (!append) {
        setLoadingInitial(true);
        setErrorMsg(null);
      } else {
        setLoadingMore(true);
      }

      try {
        const response = await panoramasService.getPanoramas({
          fecha: selectedDate,
          categoriaId: selectedCategoryId || undefined,
          texto: searchText.trim() || undefined,
          gratis: onlyGratis ? true : undefined,
          cursor: cursorToUse,
          limit: 9,
        });

        if (append) {
          setPanoramas((prev) => [...prev, ...response.data]);
        } else {
          setPanoramas(response.data);
        }

        setNextCursor(response.meta.nextCursor);
        setHasMore(response.meta.hasMore);
      } catch (err: any) {
        console.error('Error al consultar panoramas:', err);
        setErrorMsg('No se pudieron obtener los panoramas. Por favor reintenta.');
      } finally {
        setLoadingInitial(false);
        setLoadingMore(false);
      }
    },
    [selectedDate, selectedCategoryId, searchText, onlyGratis]
  );

  // Efecto cuando cambian los filtros principales
  useEffect(() => {
    fetchPanoramas();
  }, [fetchPanoramas]);

  // Cargar siguiente página
  const handleLoadMore = useCallback(() => {
    if (hasMore && nextCursor && !loadingMore && !loadingInitial) {
      fetchPanoramas(nextCursor, true);
    }
  }, [hasMore, nextCursor, loadingMore, loadingInitial, fetchPanoramas]);

  // Observer para Infinite Scroll
  useEffect(() => {
    const target = observerTargetRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loadingMore && !loadingInitial) {
          handleLoadMore();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [hasMore, loadingMore, loadingInitial, handleLoadMore]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      {/* Header & Filtros Rápidos */}
      <div className="bg-slate-900 border-b border-slate-800 pt-8 pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2">
                Explorar Panoramas <Sparkles className="w-6 h-6 text-indigo-400" />
              </h1>
              <p className="text-sm text-slate-400 mt-1">
                Descubre actividades, eventos culturales y entretención cerca de ti.
              </p>
            </div>

            {/* Búsqueda por texto y Filtro Gratis */}
            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="relative flex-1 md:w-72">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="Buscar eventos o lugares..."
                  className="w-full pl-10 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-xl text-sm text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                />
              </div>

              <button
                onClick={() => setOnlyGratis(!onlyGratis)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-xl border flex items-center gap-1.5 whitespace-nowrap transition-all ${
                  onlyGratis
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50 shadow-md shadow-emerald-500/10'
                    : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                Gratis
              </button>
            </div>
          </div>

          {/* Categorías */}
          <CategoryChips
            categories={categories}
            selectedCategoryId={selectedCategoryId}
            onSelectCategory={setSelectedCategoryId}
          />
        </div>
      </div>

      {/* Date Strip Sticky Header */}
      <DateStrip selectedDate={selectedDate} onSelectDate={setSelectedDate} />

      {/* Contenido Principal / Resultados */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {errorMsg && (
          <div className="mb-6 p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm">
            {errorMsg}
          </div>
        )}

        {/* Loading Inicial */}
        {loadingInitial ? (
          <PanoramaSkeletonGrid count={6} />
        ) : panoramas.length === 0 ? (
          /* Estado Vacío */
          <div className="flex flex-col items-center justify-center py-16 text-center space-y-4 bg-slate-900/40 rounded-3xl border border-slate-800/60 p-8 my-4">
            <div className="p-4 bg-slate-800/80 rounded-full text-indigo-400 border border-slate-700">
              <Frown className="w-10 h-10" />
            </div>
            <div className="space-y-1 max-w-md">
              <h3 className="text-lg font-bold text-white">No se encontraron panoramas</h3>
              <p className="text-xs text-slate-400">
                No hay actividades disponibles para los filtros seleccionados en este día. Prueba seleccionando otra fecha o limpiando la búsqueda.
              </p>
            </div>
            <button
              onClick={() => {
                setSelectedCategoryId('');
                setSearchText('');
                setOnlyGratis(false);
              }}
              className="px-4 py-2 text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl shadow-lg transition-all"
            >
              Restablecer Filtros
            </button>
          </div>
        ) : (
          /* Grid de Panoramas */
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {panoramas.map((panorama) => (
                <PanoramaCard key={panorama.id} panorama={panorama} />
              ))}
            </div>

            {/* Target Element para IntersectionObserver (Infinite Scroll) */}
            <div ref={observerTargetRef} className="h-10 flex justify-center items-center">
              {loadingMore && (
                <div className="w-full">
                  <PanoramaSkeletonGrid count={3} />
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
