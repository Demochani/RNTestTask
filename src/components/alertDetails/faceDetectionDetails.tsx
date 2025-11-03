import React, { FC, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Pressable,
  Dimensions,
} from 'react-native';
import { IFaceDetectionAlert } from '../../models/faceDetectionAlert';
import { formatDate } from '../../utils/formatDate';

const { width } = Dimensions.get('window');

const FaceDetectionDetails: FC<{
  alert: IFaceDetectionAlert;
  onConfirm: () => void;
  onDismiss: () => void;
}> = ({
  alert: {
    id,
    timestamp,
    prediction,
    individual,
    store,
    camera,
    detection_image,
  },
  onConfirm,
  onDismiss,
}) => {
  const formattedTime = useMemo(() => formatDate(timestamp), []);
  const confidence = `${Math.round(prediction)}% Match`;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.headerTitle}>⚠️ Flagged Individual</Text>
        </View>
        <View style={[styles.badge, { backgroundColor: '#f57c00' }]}>
          <Text style={[styles.badgeText, { color: '#FFE8C2' }]}>
            Pending Review
          </Text>
        </View>
      </View>

      <View style={styles.imagesRow}>
        <Image
          source={{ uri: individual.image_url }}
          style={styles.faceImage}
        />
        <Image source={{ uri: detection_image }} style={styles.faceImage} />
      </View>

      <View style={styles.confidenceWrapper}>
        <Text style={styles.confidence}>{confidence}</Text>
      </View>

      <View style={styles.details}>
        <Text style={styles.id}>#{individual.id}</Text>
        <View style={styles.row}>
          <Text style={styles.detailText}>
            📍 {store.name} - {store.location}
          </Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.detailText}>🕒 {formattedTime}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.detailText}>🎥 {camera.location}</Text>
        </View>
      </View>

      <View style={styles.actions}>
        <Pressable style={[styles.btn, styles.reject]} onPress={onDismiss}>
          <Text style={[styles.btnText, styles.rejectLabel]}>
            ❌ Not a match
          </Text>
        </Pressable>
        <Pressable style={[styles.btn, styles.confirm]} onPress={onConfirm}>
          <Text style={[styles.btnText, styles.confirmLabel]}>
            ✅ Confirm match
          </Text>
        </Pressable>
      </View>
    </View>
  );
};

export default FaceDetectionDetails;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#ff9900',
    marginVertical: 16,
    marginHorizontal: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 4,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  headerTitle: {
    fontWeight: '700',
    fontSize: 16,
    color: '#222',
  },
  badge: {
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  badgeText: {
    fontWeight: '700',
    fontSize: 12,
  },
  imagesRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    marginVertical: 10,
  },
  faceImage: {
    width: (width - 64) / 2 - 10,
    height: 140,
    borderRadius: 12,
    backgroundColor: '#ccc',
  },
  confidenceWrapper: {
    alignItems: 'center',
    marginVertical: 8,
  },
  confidence: {
    backgroundColor: '#e3f2fd',
    color: '#1976d2',
    fontWeight: '600',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 4,
    fontSize: 13,
  },
  details: {
    marginTop: 10,
    gap: 6,
  },
  id: {
    fontWeight: '700',
    fontSize: 14,
    marginBottom: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  detailText: {
    fontSize: 13,
    color: '#555',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
    gap: 10,
  },
  btn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderRadius: 10,
    borderWidth: 2,
    paddingVertical: 10,
    paddingHorizontal: 5,
  },
  confirm: {
    borderColor: '#2e7d32',
  },
  reject: {
    borderColor: '#d32f2f',
  },
  btnText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 13,
  },
  rejectLabel: {
    color: '#d32f2f',
  },
  confirmLabel: {
    color: '#2e7d32',
  },
});
