import React from 'react';
import { StyleSheet, TouchableOpacity, Platform } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';
import { slangTopics } from '@/constants/slang-data';

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>
        English Slang Explorer
      </ThemedText>
      <ThemedText type="subtitle" style={styles.description}>
        Select a topic below to explore different categories of English slang.
      </ThemedText>
      <ThemedView style={styles.topicsContainer}>
        {slangTopics.map((topic) => (
          <Link
            key={topic.id}
            href={topic.href}
            asChild
          >
            <TouchableOpacity style={styles.button}>
              <ThemedText type="subtitle" style={styles.buttonTitle}>
                {topic.title}
              </ThemedText>
              <ThemedText style={styles.buttonDescription}>
                {topic.description}
              </ThemedText>
            </TouchableOpacity>
          </Link>
        ))}
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 30,
    marginTop: 20,
    marginBottom: 10,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 30,
    paddingHorizontal: 20,
  },
  topicsContainer: {
    width: '100%',
    paddingHorizontal: 10,
    gap: 15,
  },
  button: {
    backgroundColor: '#3498db',
    padding: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonTitle: {
    color: '#fff',
    fontSize: 20,
    marginBottom: 5,
  },
  buttonDescription: {
    color: '#e0e0e0',
    fontSize: 14,
  },
});