import React, { FC, ReactNode } from 'react';
import {
  View,
  ActivityIndicator,
  StyleProp,
  ViewStyle,
  ActivityIndicatorProps,
  StyleSheet,
} from 'react-native';

type LoaderProps = {
  containerStyle?: StyleProp<ViewStyle>;
  indicatorProps?: ActivityIndicatorProps;
  children?: ReactNode;
  fullScreen?: boolean;
};

const Loader: FC<LoaderProps> = ({
  containerStyle,
  indicatorProps,
  children,
  fullScreen,
}) => {
  return (
    <View style={[fullScreen && styles.container, containerStyle]}>
      {children || (
        <ActivityIndicator
          color={'skyblue'}
          size={'large'}
          {...indicatorProps}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    zIndex: 1000,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
});

export default Loader;
