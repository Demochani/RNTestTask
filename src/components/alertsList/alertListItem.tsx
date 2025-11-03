import React, { FC, useMemo } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { IFaceDetectionAlert } from '../../models/faceDetectionAlert';
import { IConcealmentAlert, RiskLevel } from '../../models/concealmentAlert';

export const CARD_HEIGHT = 100;

interface IFaceAlertListItemProps {
  alert: IFaceDetectionAlert;
  index: number;
  highlighted?: boolean;
  onPress: (id: string) => void;
}

interface IConcealmentAlertListItemProps {
  alert: IConcealmentAlert;
  index: number;
  highlighted?: boolean;
  onPress: (id: string) => void;
}

export const FaceAlertListItem: FC<IFaceAlertListItemProps> = React.memo(
  function FaceAlertListItem({ alert, index, highlighted = false, onPress }) {
    const time = useMemo(
      () => new Date(alert.timestamp).toLocaleString(),
      [alert.timestamp],
    );

    return (
      <Pressable
        onPress={() => onPress(alert.id)}
        style={[styles.card, highlighted ? styles.cardHighlighted : undefined]}
        accessibilityRole="button"
        accessibilityLabel={`Face alert ${alert.id}`}
      >
        <Text style={styles.title}>🚨 Banned Individual Detected</Text>
        <Text style={styles.subtitle}>👤 #{alert.individual.id}</Text>
        <Text style={styles.line}>
          {alert.store.name} | {alert.camera.location}
        </Text>
        <Text style={styles.time}>🕒 {time}</Text>
      </Pressable>
    );
  },
  (prev, next) => {
    return (
      prev.alert.id === next.alert.id &&
      prev.highlighted === next.highlighted &&
      prev.alert.timestamp === next.alert.timestamp
    );
  },
);

export const ConcealmentAlertListItem: FC<IConcealmentAlertListItemProps> =
  React.memo(
    function ConcealmentAlertListItem({
      alert,
      index,
      highlighted = false,
      onPress,
    }) {
      const time = useMemo(
        () => new Date(alert.timestamp).toLocaleString(),
        [alert.timestamp],
      );

      const riskStyle =
        alert.riskLevel === RiskLevel.HIGH
          ? styles.riskHigh
          : alert.riskLevel === RiskLevel.MEDIUM
          ? styles.riskMed
          : styles.riskLow;

      return (
        <Pressable
          onPress={() => onPress(alert.id)}
          style={[
            styles.card,
            highlighted ? styles.cardHighlighted : undefined,
          ]}
          accessibilityRole="button"
          accessibilityLabel={`Concealment alert ${alert.id}`}
        >
          <Text style={styles.title}>🚨 Concealment Detected</Text>
          <Text style={styles.line}>
            📍 {alert.store.name} | {alert.camera.location}
          </Text>
          <Text style={styles.time}>🕒 {time}</Text>
          <Text style={[styles.risk, riskStyle]}>
            ❗️ {alert.riskLevel.toUpperCase()}
          </Text>
        </Pressable>
      );
    },
    (a, b) =>
      a.alert.id === b.alert.id &&
      a.highlighted === b.highlighted &&
      a.alert.riskLevel === b.alert.riskLevel,
  );

const styles = StyleSheet.create({
  card: {
    height: CARD_HEIGHT,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 10,
    backgroundColor: 'white',
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.17,
    shadowRadius: 3.05,
    elevation: 4,
    rowGap: 5,
  },
  cardHighlighted: {
    backgroundColor: '#fff9e6',
    borderColor: '#ffd54f',
    borderWidth: 1,
  },
  title: { fontWeight: '700', fontSize: 13 },
  subtitle: { color: '#333', fontSize: 12 },
  line: { fontSize: 12, color: '#666' },
  time: { fontSize: 11, color: '#999' },
  label: {
    fontWeight: 600,
  },
  risk: { fontWeight: '800', marginBottom: 8 },
  riskHigh: { color: '#b00020' },
  riskMed: { color: '#ff9800' },
  riskLow: { color: '#4caf50' },
});
