import React, { FC, useMemo } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { SkeletonCard } from '../skeletonCard';
import { CARD_HEIGHT } from '../alertsList/alertListItem';
import { SEPARATOR_HEIGHT } from '../alertsList';

type Props = {
  count?: number;
  contentContainerStyle?: object;
};

export const SkeletonList: FC<Props> = ({
  count = 6,
  contentContainerStyle,
}) => {
  const data = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({ key: `skeleton-${i}`, i })),
    [count],
  );

  const renderItem = ({ item }: { item: { key: string; i: number } }) => (
    <SkeletonCard index={item.i} />
  );

  return (
    <FlatList
      data={data}
      keyExtractor={it => it.key}
      renderItem={renderItem}
      contentContainerStyle={contentContainerStyle}
      getItemLayout={(_, index) => ({
        length: CARD_HEIGHT + SEPARATOR_HEIGHT,
        offset: (CARD_HEIGHT + SEPARATOR_HEIGHT) * index,
        index,
      })}
      initialNumToRender={count}
      maxToRenderPerBatch={count}
      windowSize={5}
      removeClippedSubviews
      showsVerticalScrollIndicator={false}
      ItemSeparatorComponent={() => (
        <View style={{ height: SEPARATOR_HEIGHT }} />
      )}
    />
  );
};
