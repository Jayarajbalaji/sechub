import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { Ionicons } from '@expo/vector-icons';

interface DeadlineCardProps {
  assignment: any;
}

export default function DeadlineCard({ assignment }: DeadlineCardProps) {
  const { colors } = useTheme();
  const dueDate = new Date(assignment.dueDate);
  const now = new Date();
  const diff = dueDate.getTime() - now.getTime();
  const daysLeft = Math.ceil(diff / (1000 * 60 * 60 * 24));
  const urgencyColor = daysLeft < 0 ? colors.danger : daysLeft <= 2 ? colors.warning : colors.success;

  return (
    <View style={[styles.card, { backgroundColor: colors.surface }]}>
      <View style={[styles.indicator, { backgroundColor: assignment.color || colors.primary }]} />
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.textPrimary }]}>{assignment.title}</Text>
        <Text style={[styles.course, { color: colors.textSecondary }]}>{assignment.courseName}</Text>
      </View>
      <Text style={[styles.days, { color: urgencyColor }]}>
        {daysLeft < 0 ? 'Overdue' : daysLeft === 0 ? 'Today' : `${daysLeft}d`}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: 12, marginBottom: 8 },
  indicator: { width: 4, height: 40, borderRadius: 2, marginRight: 12 },
  content: { flex: 1 },
  title: { fontSize: 14, fontWeight: '600' },
  course: { fontSize: 12, marginTop: 2 },
  days: { fontSize: 14, fontWeight: '700' },
});