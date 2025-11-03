import React, { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type AppHeaderProps = {
  children?: ReactNode;
};

const AppHeader = ({ children }: AppHeaderProps) => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Text style={[styles.logo]}>Quantumeye</Text>
      {children}
    </SafeAreaView>
  );
};

export default AppHeader;

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#15213dc0',
    paddingHorizontal: 24,
    paddingVertical: 16,
    alignItems: 'center',
    borderBottomWidth: 0.5,
    borderBottomColor: '#ff9900',
  },
  logo: {
    color: 'white',
    flexGrow: 1,
    fontSize: 20,
    fontWeight: '500',
    textAlign: 'left',
  },
  actions: {
    flexDirection: 'row',
    gap: '1rem',
    justifyContent: 'flex-end',
  },
  actionBtn: {
    paddingVertical: 10,
    paddingHorizontal: 10,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 700,
    borderRadius: 8,
  },
});
