import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import ProgressRing from './ProgressRing';

interface CourseCardProps {
  course: any;
  onPress: () => void;
}

export default function CourseCard({ course, onPress }: CourseCardProps) {
  const { colors } = useTheme();
  const completed = course.modules?.filter((m: any) => m.completed).length || 0;
  const total = course.modules?.length || 1;
  const progress = (completed / total) * 100;

  return (
    <TouchableOpacity style={[styles.card, { backgroundColor: colors.surface }]} onPress={onPress}>
      <View style={[styles.colorBar, { backgroundColor: course.color || colors.primary }]} />
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.textPrimary }]}>{course.title}</Text>
        <Text style={[styles.desc, { color: colors.textSecondary }]} numberOfLines={1}>{course.description}</Text>
        <View style={styles.footer}>
          <View style={[styles.progressBar, { backgroundColor: colors.textSecondary + '30' }]}>
            <View style={[styles.progressFill, { width: `${progress}%`, backgroundColor: colors.accent }]} />
          </View>
          <Text style={[styles.progressText, { color: colors.textSecondary }]}>{completed}/{total}</Text>
        </View>
      </View>
      <ProgressRing progress={progress} size={50} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 12, marginBottom: 12 },
  colorBar: { width: 4, height: '100%', borderRadius: 2, marginRight: 12 },
  content: { flex: 1 },
  title: { fontSize: 16, fontWeight: '600' },
  desc: { fontSize: 14, marginTop: 2 },
  footer: { flexDirection: 'row', alignItems: 'center', marginTop: 8, gap: 8 },
  progressBar: { flex: 1, height: 6, borderRadius: 3 },
  progressFill: { height: '100%', borderRadius: 3 },
  progressText: { fontSize: 12, minWidth: 30 },
});