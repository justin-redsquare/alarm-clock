import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <View style={styles.content}>
        <ThemedText type="title" style={styles.title}>
          Alarm Clock
        </ThemedText>
        <ThemedText type="subtitle" style={styles.subtitle}>
          Hello World! 👋
        </ThemedText>
        <ThemedText style={styles.message}>
          Your React Native alarm clock app is ready to build amazing features.
        </ThemedText>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  content: {
    alignItems: 'center',
    gap: 16,
  },
  title: {
    textAlign: 'center',
    fontSize: 32,
    fontWeight: 'bold',
  },
  subtitle: {
    textAlign: 'center',
    fontSize: 20,
  },
  message: {
    textAlign: 'center',
    fontSize: 16,
    marginTop: 16,
  },
});
