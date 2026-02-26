import React, { useState, useEffect, useCallback } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { ScreenContainer } from '@/components/layout';
import { Text } from '@/components/ui';
import { SessionHeader } from '@/components/modules/SessionHeader';
import { Timer } from '@/components/modules/Timer';
import { colors } from '@/theme/colors';
import { spacing, radii } from '@/theme/spacing';
import { generateArithmeticProblem } from '@/lib/problem-generators';

const TOTAL_PROBLEMS = 20;

export default function MentalMathBlitzScreen() {
  const [problemNum, setProblemNum] = useState(1);
  const [answer, setAnswer] = useState('');
  const [streak, setStreak] = useState(0);
  const [problem, setProblem] = useState(() => generateArithmeticProblem('tier1'));

  const nextProblem = useCallback(() => {
    if (problemNum >= TOTAL_PROBLEMS) {
      router.replace('/(modules)/mental-math/summary');
      return;
    }
    setProblem(generateArithmeticProblem('tier1'));
    setProblemNum((p) => p + 1);
    setAnswer('');
  }, [problemNum]);

  const handleKeyPress = (key: string) => {
    if (key === 'DEL') {
      setAnswer((prev) => prev.slice(0, -1));
      return;
    }
    if (key === 'GO') {
      const isCorrect = answer === problem.correctAnswer;
      setStreak(isCorrect ? streak + 1 : 0);
      setTimeout(nextProblem, 300);
      return;
    }
    setAnswer((prev) => prev + key);
  };

  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'DEL', '0', 'GO'];

  return (
    <ScreenContainer scrollable={false} padded>
      <SessionHeader current={problemNum} total={TOTAL_PROBLEMS} streak={streak} />
      <Timer totalSeconds={0} variant="countup" />

      <View style={styles.problemArea}>
        <Text variant="stat">{problem.question}</Text>
        <Text variant="stat" color={colors.accent.red}>
          = {answer || '_'}
        </Text>
      </View>

      <View style={styles.keypad}>
        {keys.map((key) => (
          <TouchableOpacity
            key={key}
            style={[
              styles.key,
              key === 'GO' && styles.keyGo,
              key === 'DEL' && styles.keyDel,
            ]}
            onPress={() => handleKeyPress(key)}
          >
            <Text
              variant="bodyMedium"
              color={key === 'GO' ? colors.text.inverse : colors.text.primary}
            >
              {key}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  problemArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing[2],
  },
  keypad: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing[2],
    justifyContent: 'center',
    paddingBottom: spacing[4],
  },
  key: {
    width: '30%',
    height: 56,
    backgroundColor: colors.bg.tertiary,
    borderRadius: radii.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  keyGo: { backgroundColor: colors.accent.red },
  keyDel: { backgroundColor: colors.bg.input },
});
