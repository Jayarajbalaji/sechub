import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { Ionicons } from '@expo/vector-icons';

interface StatWidgetProps {
  label: string;
  value: number | string;
  icon: keyof typeof Ionicons.glyphMap;
}

export default function StatWidget({ label, value, icon }: StatWidgetProps) {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.surface }]}>
      <Ionicons name={icon} size={24} color={colors.accent} />
      <Text style={[styles.value, { color: colors.textPrimary }]}>{value}</Text>
      <Text style={[styles.label, { color: colors.textSecondary }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', padding: 16, borderRadius: 12, marginHorizontal: 4 },
  value: { fontSize: 24, fontWeight: '700', marginTop: 8 },
  label: { fontSize: 12, marginTop: 4 },
});