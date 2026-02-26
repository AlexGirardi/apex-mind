import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { ScreenContainer } from '@/components/layout';
import { Text, Button, Card } from '@/components/ui';
import { SessionHeader } from '@/components/modules/SessionHeader';
import { Timer } from '@/components/modules/Timer';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

// Demo problem for scaffold
const demoProblem = {
  question:
    'You roll a fair 6-sided die. You can keep the result or pay $1 to re-roll (once). What is the expected value of the optimal strategy?',
  options: ['$3.50', '$4.25', '$4.50', '$4.75'],
  correct: '$4.25',
};

export default function ProblemScreen() {
  const [selected, setSelected] = useState<string | null>(null);
  const [answered, setAnswered] = useState(false);

  const handleSubmit = () => {
    if (!selected) return;
    setAnswered(true);
    setTimeout(() => {
      router.push('/(modules)/quant-arena/solution');
    }, 1000);
  };

  return (
    <ScreenContainer scrollable={false} padded>
      <SessionHeader current={1} total={20} streak={3} />
      <Timer totalSeconds={120} variant="countdown" />

      <View style={styles.problemArea}>
        <Text variant="h3" style={styles.question}>
          {demoProblem.question}
        </Text>

        <View style={styles.options}>
          {demoProblem.options.map((opt) => {
            const isSelected = selected === opt;
            const isCorrect = answered && opt === demoProblem.correct;
            const isWrong = answered && isSelected && opt !== demoProblem.correct;

            return (
              <Card
                key={opt}
                onPress={() => !answered && setSelected(opt)}
                style={[
                  isSelected && !answered ? styles.selected : undefined,
                  isCorrect ? styles.correct : undefined,
                  isWrong ? styles.incorrect : undefined,
                ].filter(Boolean) as import('react-native').ViewStyle[]}
              >
                <Text variant="bodyMedium">{opt}</Text>
              </Card>
            );
          })}
        </View>
      </View>

      <View style={styles.actions}>
        <Button label="Submit" onPress={handleSubmit} fullWidth disabled={!selected || answered} />
        <Button label="Skip" onPress={() => router.push('/(modules)/quant-arena/solution')} variant="ghost" fullWidth />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  problemArea: { flex: 1, paddingVertical: spacing[4] },
  question: { marginBottom: spacing[6] },
  options: { gap: spacing[3] },
  selected: { borderColor: colors.accent.red, borderWidth: 2 },
  correct: { borderColor: colors.semantic.correct, borderWidth: 2 },
  incorrect: { borderColor: colors.semantic.incorrect, borderWidth: 2 },
  actions: { gap: spacing[2], paddingBottom: spacing[4] },
});
