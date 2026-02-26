import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { ScreenContainer } from '@/components/layout';
import { Text, Button, Card, ProgressBar } from '@/components/ui';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { useAuthStore } from '@/stores';

const diagnosticQuestions = [
  {
    question: 'What is 47 × 8?',
    options: ['356', '376', '386', '396'],
    correct: '376',
  },
  {
    question: 'A coin is flipped 3 times. What is P(all heads)?',
    options: ['1/4', '1/6', '1/8', '1/3'],
    correct: '1/8',
  },
  {
    question: 'What is 15% of 240?',
    options: ['32', '34', '36', '38'],
    correct: '36',
  },
  {
    question: 'If you roll two dice, what is P(sum = 7)?',
    options: ['1/8', '1/6', '1/9', '1/12'],
    correct: '1/6',
  },
  {
    question: 'What is 123 + 789?',
    options: ['892', '902', '912', '922'],
    correct: '912',
  },
];

export default function DiagnosticScreen() {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const setOnboardingData = useAuthStore((s) => s.setOnboardingData);

  const q = diagnosticQuestions[currentQ];

  const handleAnswer = (answer: string) => {
    setSelectedAnswer(answer);
    const isCorrect = answer === q.correct;
    const newScore = isCorrect ? score + 1 : score;

    setTimeout(() => {
      if (currentQ < diagnosticQuestions.length - 1) {
        setCurrentQ(currentQ + 1);
        setScore(newScore);
        setSelectedAnswer(null);
      } else {
        setOnboardingData({ diagnosticScore: newScore });
        router.push('/(onboarding)/daily-goal');
      }
    }, 600);
  };

  return (
    <ScreenContainer>
      <ProgressBar progress={0.66} style={styles.progress} />

      <Text variant="h2">Quick Assessment</Text>
      <Text variant="caption" color={colors.text.secondary} style={styles.subtitle}>
        {currentQ + 1} of {diagnosticQuestions.length}
      </Text>

      <Text variant="h3" style={styles.question}>
        {q.question}
      </Text>

      <View style={styles.options}>
        {q.options.map((opt) => {
          const isSelected = selectedAnswer === opt;
          const isCorrect = selectedAnswer !== null && opt === q.correct;
          const isWrong = isSelected && opt !== q.correct;

          return (
            <Card
              key={opt}
              onPress={() => !selectedAnswer && handleAnswer(opt)}
              style={[
                isCorrect ? styles.correct : undefined,
                isWrong ? styles.incorrect : undefined,
              ].filter(Boolean) as import('react-native').ViewStyle[]}
            >
              <Text
                variant="bodyMedium"
                color={
                  isCorrect
                    ? colors.semantic.correct
                    : isWrong
                      ? colors.semantic.incorrect
                      : colors.text.primary
                }
              >
                {opt}
              </Text>
            </Card>
          );
        })}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  progress: { marginBottom: spacing[6] },
  subtitle: { marginTop: spacing[1], marginBottom: spacing[6] },
  question: { marginBottom: spacing[6] },
  options: { gap: spacing[3] },
  correct: { borderColor: colors.semantic.correct, borderWidth: 2 },
  incorrect: { borderColor: colors.semantic.incorrect, borderWidth: 2 },
});
