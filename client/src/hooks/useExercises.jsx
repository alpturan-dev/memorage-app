import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Shuffle, Repeat, Layers, Link2 } from 'lucide-react';

export const useExercises = () => {
    const { t, i18n } = useTranslation();
    const [exercises, setExercises] = useState([]);

    useEffect(() => {
        const updatedExercises = [
            {
                path: "shuffle",
                icon: Shuffle,
                name: t('shuffleExercise.name'),
                description: t('shuffleExercise.description')
            },
            {
                path: "reverse-shuffle",
                icon: Repeat,
                name: t('reverseShuffleExercise.name'),
                description: t('reverseShuffleExercise.description')
            },
            {
                path: "flashcards",
                icon: Layers,
                name: t('flashcardsExercise.name'),
                description: t('flashcardsExercise.description')
            },
            {
                path: "word-match",
                icon: Link2,
                name: t('wordMatchExercise.name'),
                description: t('wordMatchExercise.description')
            }
        ];
        setExercises(updatedExercises);
    }, [t, i18n.language]);

    return exercises;
};