import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  View,
  FlatList,
  ListRenderItemInfo,
  StyleSheet,
  RefreshControl,
  TouchableOpacity,
  Text,
} from 'react-native';
import {
  CARD_HEIGHT,
  ConcealmentAlertListItem,
  FaceAlertListItem,
} from './alertListItem';
import { Alert } from '../../api/alerts';
import { scrollTo } from 'react-native-reanimated';

export const SEPARATOR_HEIGHT = 20;

interface Props {
  alerts: Array<Alert>;
  onPressAlert: (id: string) => void;
  refreshing?: boolean;
  onRefresh?: () => void;
  highlightId?: string | null;
  afterScroll: () => void;
}

export const AlertsList: React.FC<Props> = ({
  alerts,
  onPressAlert,
  refreshing = false,
  onRefresh,
  highlightId,
  afterScroll,
}) => {
  const listRef = useRef<FlatList<Alert>>(null);
  const [localHighlighted, setLocalHighlighted] = useState<string | null>(null);
  const scrollToAlert = useCallback(
    (id: string) => {
      const idx = alerts.findIndex(a => a.id === id);

      if (idx === -1) return;
      try {
        listRef.current?.scrollToIndex({
          index: idx,
          animated: true,
          viewPosition: 0.2,
        });
      } catch (e) {
        listRef.current?.scrollToOffset({
          offset: idx * CARD_HEIGHT,
          animated: true,
        });
      }
      setLocalHighlighted(id);
      afterScroll();
      setTimeout(() => {
        setLocalHighlighted(null);
      }, 3000);
    },
    [alerts],
  );

  useEffect(() => {
    if (highlightId) scrollToAlert(highlightId);
  }, [highlightId]);

  const keyExtractor = useCallback((item: Alert) => item.id, []);

  const getItemLayout = useCallback((data: any, index: number) => {
    return {
      length: CARD_HEIGHT,
      offset: (CARD_HEIGHT + SEPARATOR_HEIGHT) * index,
      index,
    };
  }, []);

  const renderItem = useCallback(
    ({ item, index }: ListRenderItemInfo<Alert>) => {
      const isHighlighted = localHighlighted === item.id;
      if ('individual' in item) {
        return (
          <FaceAlertListItem
            alert={item}
            index={index}
            highlighted={isHighlighted}
            onPress={onPressAlert}
          />
        );
      } else {
        return (
          <ConcealmentAlertListItem
            alert={item}
            index={index}
            highlighted={isHighlighted}
            onPress={onPressAlert}
          />
        );
      }
    },
    [localHighlighted, onPressAlert],
  );

  const memoizedData = useMemo(() => alerts, [alerts]);

  const renderSeparator = () => {
    return <View style={{ height: 20 }} />;
  };

  const scrollToTop = () => {
    listRef.current?.scrollToOffset({ offset: 0, animated: true });
  };

  return (
    <View style={styles.wrapper}>
      <FlatList
        style={styles.container}
        ref={listRef}
        data={memoizedData}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        getItemLayout={getItemLayout}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={11}
        ItemSeparatorComponent={renderSeparator}
        removeClippedSubviews={true}
        refreshControl={
          onRefresh ? (
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          ) : undefined
        }
        contentContainerStyle={{ paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
      />

      <TouchableOpacity style={styles.scrollToTop} onPress={scrollToTop}>
        <Text style={styles.scrollToTopText}>↑</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: { flex: 1 },
  container: { paddingHorizontal: 10 },
  scrollToTop: {
    position: 'absolute',
    bottom: 32,
    right: 24,
    backgroundColor: '#007AFF',
    borderRadius: 25,
    padding: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  scrollToTopText: {
    color: 'white',
    fontSize: 20,
    fontWeight: '600',
  },
});
