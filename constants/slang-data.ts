// constants/slang-data.ts
import { Href } from 'expo-router';

// ----------------------------------------------------
// 1. Type Definitions
// ----------------------------------------------------
export interface SlangItem {
    slang: string;
    meaning: string;
    example: string;
}
export type SlangTopicId = 'amazing' | 'angry' | 'compliment';

// ----------------------------------------------------
// 2. Topic List (All English)
// ----------------------------------------------------
export const slangTopics: {
    id: SlangTopicId;
    title: string;
    description: string;
    href: Href;
}[] = [
        {
            id: 'amazing' as SlangTopicId,
            title: 'Slang for Awe & Surprise',
            description: 'Use slang to express amazement or surprise.',
            href: { pathname: '/topic/[id]', params: { id: 'amazing' } },
        },
        {
            id: 'angry' as SlangTopicId,
            title: 'Slang for Anger',
            description: 'Use slang when expressing anger or frustration.',
            href: { pathname: '/topic/[id]', params: { id: 'angry' } },
        },
        {
            id: 'compliment' as SlangTopicId,
            title: 'Slang for Compliments',
            description: 'Use slang to give praise or show appreciation.',
            href: { pathname: '/topic/[id]', params: { id: 'compliment' } },
        },
    ];

// ----------------------------------------------------
// 3. Slang Data Details (All English)
// ----------------------------------------------------
export const SLANG_DATA: Record<SlangTopicId, SlangItem[]> = {
    amazing: [
        { slang: 'Mind-blowing', meaning: 'Unbelievable, extremely astonishing, or overwhelming.', example: 'The concert was absolutely mind-blowing!' },
        { slang: 'Epic', meaning: 'Terrific, outstanding, or impressive in scale.', example: 'That touchdown was epic.' },
        { slang: 'Savage', meaning: '(Usually referring to a witty response) Brutally honest, fierce, or impressive.', example: 'Her comeback was savage.' },
    ],
    angry: [
        { slang: 'Fuming', meaning: 'Extremely angry, boiling with rage.', example: 'He was fuming after the meeting.' },
        { slang: 'Rage quit', meaning: '(Commonly used in gaming) To furiously quit an activity due to anger.', example: 'He rage quit after losing the match for the tenth time.' },
    ],
    compliment: [
        { slang: 'Killing it', meaning: 'Doing an excellent job, performing exceptionally well.', example: 'You are killing it on the piano!' },
        { slang: 'On point', meaning: 'Perfect, flawless, or exactly right.', example: 'Your outfit is totally on point today.' },
    ],
};