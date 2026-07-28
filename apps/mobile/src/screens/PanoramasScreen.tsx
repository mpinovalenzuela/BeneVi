import React, { useState, useEffect, useCallback } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import {
  CategoryResponse,
  PanoramaResponse,
  formatDateToYYYYMMDD,
  FilterPanoramasQuery,
  CursorPaginatedResponse,
} from '@benevi/shared-types';
import { DateStripNative } from '../components/DateStripNative';
import { CategoryChipsNative } from '../components/CategoryChipsNative';
import { PanoramaCardNative } from '../components/PanoramaCardNative';

// URL Config adaptable para simuladores/dispositivos (desarrollo local)
const API_BASE_URL = 'http://localhost:3000/api/v1';

export const PanoramasScreen: React.FC = () => {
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

  // Cargar categorías
  useEffect(() => {
    fetch(`${API_BASE_URL}/panoramas/categorias`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setCategories(data);
      })
      .catch(() => {
        // Fallback de categorías mock para pruebas locales
        setCategories([
          { id: 'cat-1', nombre: 'Cultura & Arte', slug: 'cultura-arte', color: '#8B5CF6' },
          { id: 'cat-2', nombre: 'Música & Conciertos', slug: 'musica', color: '#EC4899' },
          { id: 'cat-3', nombre: 'Gastronomía', slug: 'gastronomia', color: '#F59E0B' },
          { id: 'cat-4', nombre: 'Deporte & Aire Libre', slug: 'deporte', color: '#10B981' },
        ]);
      });
  }, []);

  // Consultar panoramas
  const fetchPanoramas = useCallback(
    async (cursorToUse?: string, append = false) => {
      if (!append) {
        setLoadingInitial(true);
      } else {
        setLoadingMore(true);
      }

      try {
        const params = new URLSearchParams();
        if (selectedDate) params.append('fecha', selectedDate);
        if (selectedCategoryId) params.append('categoriaId', selectedCategoryId);
        if (searchText.trim()) params.append('texto', searchText.trim());
        if (onlyGratis) params.append('gratis', 'true');
        if (cursorToUse) params.append('cursor', cursorToUse);
        params.append('limit', '10');

        const response = await fetch(`${API_BASE_URL}/panoramas?${params.toString()}`);
        const result: CursorPaginatedResponse<PanoramaResponse> = await response.json();

        if (result && Array.isArray(result.data)) {
          if (append) {
            setPanoramas((prev) => [...prev, ...result.data]);
          } else {
            setPanoramas(result.data);
          }
          setNextCursor(result.meta?.nextCursor || null);
          setHasMore(Boolean(result.meta?.hasMore));
        }
      } catch (err) {
        console.log('Error al consultar panoramas en mobile:', err);
      } finally {
        setLoadingInitial(false);
        setLoadingMore(false);
      }
    },
    [selectedDate, selectedCategoryId, searchText, onlyGratis]
  );

  useEffect(() => {
    fetchPanoramas();
  }, [fetchPanoramas]);

  const handleEndReached = () => {
    if (hasMore && nextCursor && !loadingMore && !loadingInitial) {
      fetchPanoramas(nextCursor, true);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          Explorar <Text style={styles.accentText}>Panoramas</Text>
        </Text>

        {/* Buscador & Filtro Gratis */}
        <View style={styles.searchRow}>
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar eventos o lugares..."
            placeholderTextColor="#64748b"
            value={searchText}
            onChangeText={setSearchText}
          />
          <TouchableOpacity
            onPress={() => setOnlyGratis(!onlyGratis)}
            style={[styles.gratisButton, onlyGratis && styles.gratisButtonActive]}
          >
            <Text style={[styles.gratisText, onlyGratis && styles.gratisTextActive]}>
              {onlyGratis ? '✓ Gratis' : 'Gratis'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Category Chips */}
        <CategoryChipsNative
          categories={categories}
          selectedCategoryId={selectedCategoryId}
          onSelectCategory={setSelectedCategoryId}
        />
      </View>

      {/* Date Strip */}
      <DateStripNative selectedDate={selectedDate} onSelectDate={setSelectedDate} />

      {/* Lista de Resultados */}
      {loadingInitial ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#6366f1" />
          <Text style={styles.loadingText}>Cargando panoramas...</Text>
        </View>
      ) : panoramas.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyTitle}>No hay panoramas</Text>
          <Text style={styles.emptySubtitle}>
            No se encontraron eventos para los filtros seleccionados en esta fecha.
          </Text>
        </View>
      ) : (
        <FlatList
          data={panoramas}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <PanoramaCardNative panorama={item} />}
          contentContainerStyle={styles.listContent}
          onEndReached={handleEndReached}
          onEndReachedThreshold={0.4}
          ListFooterComponent={
            loadingMore ? (
              <View style={styles.footerLoader}>
                <ActivityIndicator size="small" color="#6366f1" />
              </View>
            ) : null
          }
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#090d16',
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 12,
    backgroundColor: '#0f172a',
    borderBottomWidth: 1,
    borderBottomColor: '#1e293b',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: 8,
  },
  accentText: {
    color: '#6366f1',
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  searchInput: {
    flex: 1,
    height: 40,
    backgroundColor: '#1e293b',
    borderRadius: 12,
    paddingHorizontal: 12,
    color: '#f8fafc',
    fontSize: 13,
    borderWidth: 1,
    borderColor: '#334155',
  },
  gratisButton: {
    height: 40,
    paddingHorizontal: 12,
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: '#1e293b',
    borderWidth: 1,
    borderColor: '#334155',
  },
  gratisButtonActive: {
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
    borderColor: '#10b981',
  },
  gratisText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#94a3b8',
  },
  gratisTextActive: {
    color: '#34d399',
    fontWeight: '800',
  },
  listContent: {
    padding: 16,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    color: '#94a3b8',
    fontSize: 13,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#f8fafc',
    marginBottom: 4,
  },
  emptySubtitle: {
    fontSize: 13,
    color: '#64748b',
    textAlign: 'center',
  },
  footerLoader: {
    paddingVertical: 16,
    alignItems: 'center',
  },
});
