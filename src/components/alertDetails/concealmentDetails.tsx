import React, { FC, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import Video from 'react-native-video';
import convertToProxyURL from 'react-native-video-cache';
import { IConcealmentAlert, RiskLevel } from '../../models/concealmentAlert';
import { formatDate } from '../../utils/formatDate';

const { width } = Dimensions.get('window');

const ConcealmentDetails: FC<{ alert: IConcealmentAlert }> = ({
  alert: { id, timestamp, riskLevel, store, camera, detection_video },
}) => {
  const formattedTime = useMemo(() => formatDate(timestamp), []);

  const riskColor =
    riskLevel === RiskLevel.HIGH
      ? '#e53935'
      : riskLevel === RiskLevel.MEDIUM
      ? '#fb8c00'
      : '#43a047';

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.headerTitle}>🚨 Concealment Detected</Text>
        </View>
        <View style={[styles.badge, { backgroundColor: `${riskColor}20` }]}>
          <Text style={[styles.badgeText, { color: riskColor }]}>
            {riskLevel.toUpperCase()}
          </Text>
        </View>
      </View>

      <View style={styles.videoContainer}>
        <VideoPlayer sourceUri={detection_video} />
      </View>

      <View style={styles.details}>
        <Text style={styles.id}>#{id}</Text>
        <View style={styles.row}>
          <Text style={styles.detailText}>📍 {store.name}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.detailText}>🕒 {formattedTime}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.detailText}>🎥 {camera.location}</Text>
        </View>
      </View>

      <View style={styles.actions}>
        <Pressable style={[styles.btn, styles.reject]}>
          <Text style={[styles.btnText, styles.rejectLabel]}>
            ❌ Not a threat
          </Text>
        </Pressable>
        <Pressable style={[styles.btn, styles.confirm]}>
          <Text style={[styles.btnText, styles.confirmLabel]}>
            ✅ Confirm concealment
          </Text>
        </Pressable>
      </View>
    </View>
  );
};

export default ConcealmentDetails;

function VideoPlayer({ sourceUri }: { sourceUri: string }) {
  const [loading, setLoading] = useState(false);
  const isHLS = sourceUri.endsWith('.m3u8');

  const uri = isHLS ? sourceUri : convertToProxyURL(sourceUri);

  return (
    <View style={styles.videoOverlay}>
      <Video
        source={{
          uri,
          bufferConfig: {
            minBufferMs: isHLS ? 5000 : 15000,
            maxBufferMs: isHLS ? 20000 : 50000,
            bufferForPlaybackMs: 1000,
            bufferForPlaybackAfterRebufferMs: 2000,
          },
        }}
        style={{ width: '100%', height: 220 }}
        controls
        resizeMode="cover"
        onLoadStart={() => setLoading(true)}
        onLoad={() => setLoading(false)}
        paused={false}
        onError={e => console.warn('Video error', e)}
      />
      {loading && (
        <View style={styles.videoLoadingIndicator}>
          <ActivityIndicator size={'small'} color={'#d97934'} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#ff9900',
    padding: 16,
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
    marginBottom: 10,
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
    textTransform: 'uppercase',
  },
  videoContainer: {
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#000',
    marginVertical: 10,
  },
  video: {
    width: width - 64,
    height: 220,
    backgroundColor: '#000',
  },
  videoOverlay: {
    position: 'relative',
  },
  videoLoadingIndicator: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#b8aca3',
    alignItems: 'center',
    justifyContent: 'center',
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
    fontWeight: '500',
    fontSize: 13,
    textAlign: 'center',
  },
  rejectLabel: {
    color: '#d32f2f',
  },
  confirmLabel: {
    color: '#2e7d32',
  },
});
