import React from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import { PanoramaResponse } from '@benevi/shared-types';

interface PanoramaCardNativeProps {
  panorama: PanoramaResponse;
  onPress?: (id: string) => void;
}

export const PanoramaCardNative: React.FC<PanoramaCardNativeProps> = ({ panorama, onPress }) => {
  const fallbackImage =
    'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80';
  const categoryColor = panorama.categoria?.color || '#8b5cf6';

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={() => onPress && onPress(panorama.id)}
      style={styles.card}
    >
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: panorama.imagenUrl || fallbackImage }}
          style={styles.image}
          resizeMode="cover"
        />
        {/* Category Badge */}
        <View style={[styles.badgeCategory, { backgroundColor: `${categoryColor}EE` }]}>
          <Text style={styles.badgeCategoryText}>
            {panorama.categoria?.nombre || 'General'}
          </Text>
        </View>

        {/* Price/Gratis Badge */}
        <View style={[styles.badgePrice, panorama.esGratis ? styles.badgeGratis : styles.badgePago]}>
          <Text style={[styles.badgePriceText, panorama.esGratis ? styles.textGratis : styles.textPago]}>
            {panorama.esGratis ? 'GRATIS' : `$${panorama.costo.toLocaleString('es-CL')}`}
          </Text>
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>
          {panorama.titulo}
        </Text>

        <Text style={styles.description} numberOfLines={2}>
          {panorama.descripcion}
        </Text>

        <View style={styles.footerInfo}>
          <Text style={styles.infoText}>
            🕒 <Text style={styles.infoHighlight}>{panorama.horario}</Text>
          </Text>
          <Text style={styles.infoText} numberOfLines={1}>
            📍 {panorama.comuna}, {panorama.ciudad}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1e293b',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#334155',
    marginBottom: 16,
    overflow: 'hidden',
  },
  imageContainer: {
    height: 160,
    width: '100%',
    position: 'relative',
    backgroundColor: '#0f172a',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  badgeCategory: {
    position: 'absolute',
    top: 10,
    left: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeCategoryText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  badgePrice: {
    position: 'absolute',
    top: 10,
    right: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeGratis: {
    backgroundColor: '#10b981',
  },
  badgePago: {
    backgroundColor: '#0f172a',
    borderWidth: 1,
    borderColor: '#f59e0b',
  },
  badgePriceText: {
    fontSize: 10,
    fontWeight: '800',
  },
  textGratis: {
    color: '#0f172a',
  },
  textPago: {
    color: '#fbbf24',
  },
  content: {
    padding: 14,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#f8fafc',
    marginBottom: 4,
  },
  description: {
    fontSize: 12,
    color: '#94a3b8',
    lineHeight: 16,
    marginBottom: 10,
  },
  footerInfo: {
    borderTopWidth: 1,
    borderTopColor: '#334155',
    paddingTop: 8,
    gap: 4,
  },
  infoText: {
    fontSize: 11,
    color: '#cbd5e1',
  },
  infoHighlight: {
    color: '#818cf8',
    fontWeight: '600',
  },
});
