import React, { useState } from 'react';
import { StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { SLANG_DATA, slangTopics, SlangTopicId, SlangItem } from '@/constants/slang-data';

const PlaceholderImage = require('@/assets/images/small_languages.png');

// ----------------------------------------------------
// component: TopicDetailScreen
// ----------------------------------------------------
export default function TopicDetailScreen() {
    const { id } = useLocalSearchParams();
    const topicId = Array.isArray(id) ? id[0] : id;

    // Use the topicId to get the relevant slang data
    const topicSlangs = SLANG_DATA[topicId as SlangTopicId] || [];

    // Get the topic title for display
    const topicTitle = slangTopics.find(t => t.id === topicId)?.title || 'Topic Details';

    return (
        <ThemedView style={styles.container}>
            <ThemedText type="title" style={styles.headerTitle}>{topicTitle}</ThemedText>

            <ScrollView contentContainerStyle={styles.scrollViewContent}>
                {topicSlangs.length > 0 ? (
                    topicSlangs.map((item, index) => (
                        <SlangCard key={index} slang={item} />
                    ))
                ) : (
                    <ThemedText>No slang found.</ThemedText>
                )}
            </ScrollView>
        </ThemedView>
    );
}

function SlangCard({ slang }: { slang: SlangItem }) {
    const [isRevealed, setIsRevealed] = useState(false);

    return (
        <ThemedView style={styles.card}>
            <Image source={PlaceholderImage} style={styles.cardImage} />

            <ThemedText type="subtitle" style={styles.slangText}>{slang.slang}</ThemedText>

            <TouchableOpacity
                style={styles.revealButton}
                onPress={() => setIsRevealed(true)}
                disabled={isRevealed}
            >
                <ThemedText style={styles.buttonText}>
                    {isRevealed ? 'answer revealed' : 'click to reveal meaning'}
                </ThemedText>
            </TouchableOpacity>

            {isRevealed && (
                <ThemedView style={styles.revealedContent}>
                    <ThemedText type="defaultSemiBold">meaning:</ThemedText>
                    <ThemedText>{slang.meaning}</ThemedText>
                    <ThemedText type="defaultSemiBold" style={{ marginTop: 5 }}>example:</ThemedText>
                    <ThemedText>{slang.example}</ThemedText>
                </ThemedView>
            )}
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    headerTitle: {
        padding: 20,
        textAlign: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
    },
    scrollViewContent: {
        padding: 20,
        gap: 20,
    },
    card: {
        padding: 15,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#ddd',
        alignItems: 'center',
    },
    cardImage: {
        width: 100,
        height: 100,
        borderRadius: 50,
        marginBottom: 10,
    },
    slangText: {
        fontSize: 22,
        marginBottom: 10,
    },
    revealButton: {
        backgroundColor: '#e74c3c',
        padding: 10,
        borderRadius: 5,
        marginTop: 5,
        width: '80%',
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    revealedContent: {
        marginTop: 15,
        paddingTop: 10,
        borderTopWidth: 1,
        borderTopColor: '#eee',
        width: '100%',
    },
});