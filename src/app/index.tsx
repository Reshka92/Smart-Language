import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useTheme } from '@/hooks/use-theme';

const WORDS_KNOWN = 0;
const STREAK_DAYS = 0;

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const { width } = useWindowDimensions();

  const horizontalPadding = 24;
  const dotSize = 48;
  const gap = 12;
  const circleSize = Math.min(
    150,
    Math.floor((width - horizontalPadding * 2 - dotSize - gap * 2) / 2)
  );

  return (
    <ThemedView
      style={[
        styles.screen,
        { paddingTop: insets.top + 16, paddingHorizontal: horizontalPadding },
      ]}>
      <View style={styles.header}>
        <View style={styles.headerSide}>
          <View style={[styles.streak, { backgroundColor: theme.flameBackground }]}>
            <SymbolView
              name={{
                ios: 'flame.fill',
                android: 'local_fire_department',
                web: 'local_fire_department',
              }}
              size={22}
              tintColor={theme.flame}
            />
            <ThemedText type="smallBold" style={{ color: theme.flame }}>
              {STREAK_DAYS} дн.
            </ThemedText>
          </View>
        </View>

        <View style={styles.known}>
          <ThemedText style={styles.knownValue}>{WORDS_KNOWN}</ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            слов знаю
          </ThemedText>
        </View>

        <View style={[styles.headerSide, styles.headerRight]}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Статистика"
            style={({ pressed }) => [
              styles.statsButton,
              { backgroundColor: theme.backgroundElement },
              pressed && styles.pressed,
            ]}>
            <SymbolView
              name={{ ios: 'chart.bar.fill', android: 'bar_chart', web: 'bar_chart' }}
              size={22}
              tintColor={theme.text}
            />
          </Pressable>
        </View>
      </View>

      <View style={styles.actions}>
        <Pressable
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.actionButton,
            { width: circleSize, height: circleSize, backgroundColor: theme.accent },
            pressed && styles.pressed,
          ]}>
          <SymbolView
            name={{ ios: 'plus', android: 'add', web: 'add' }}
            size={30}
            tintColor={theme.accentText}
          />
          <ThemedText style={[styles.actionLabel, { color: theme.accentText }]}>
            Новые слова
          </ThemedText>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Настройки"
          onPress={() => router.navigate('/settings')}
          style={({ pressed }) => [
            styles.dotsButton,
            { width: dotSize, height: dotSize, backgroundColor: theme.backgroundElement },
            pressed && styles.pressed,
          ]}>
          <SymbolView
            name={{ ios: 'ellipsis', android: 'more_horiz', web: 'more_horiz' }}
            size={24}
            tintColor={theme.text}
          />
        </Pressable>

        <Pressable
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.actionButton,
            { width: circleSize, height: circleSize, backgroundColor: theme.backgroundElement },
            pressed && styles.pressed,
          ]}>
          <SymbolView
            name={{ ios: 'arrow.clockwise', android: 'refresh', web: 'refresh' }}
            size={30}
            tintColor={theme.accent}
          />
          <ThemedText style={styles.actionLabel}>Повторить</ThemedText>
        </Pressable>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerSide: {
    flex: 1,
    alignItems: 'flex-start',
  },
  headerRight: {
    alignItems: 'flex-end',
  },
  streak: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    height: 36,
    paddingHorizontal: 10,
    borderRadius: 18,
  },
  known: {
    alignItems: 'center',
  },
  knownValue: {
    fontSize: 24,
    lineHeight: 28,
    fontWeight: 700,
  },
  statsButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    marginTop: 48,
  },
  actionButton: {
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
    gap: 8,
  },
  actionLabel: {
    fontSize: 15,
    lineHeight: 19,
    fontWeight: 600,
    textAlign: 'center',
  },
  dotsButton: {
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.75,
  },
});
