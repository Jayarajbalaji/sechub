import { View, Text, ScrollView, TouchableOpacity, StyleSheet, TextInput } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTheme } from '../../context/ThemeContext';
import { useEffect, useState } from 'react';
import { doc, getDoc, updateDoc, collection, addDoc } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { useAuth } from '../../context/AuthContext';
import ProgressRing from '../../components/ui/ProgressRing';
import { Ionicons } from '@expo/vector-icons';

export default function CourseDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useTheme();
  const { user } = useAuth();
  const router = useRouter();
  const [course, setCourse] = useState<any>(null);
  const [newModule, setNewModule] = useState('');

  useEffect(() => {
    if (!user || id === 'new') return;
    const fetchCourse = async () => {
      const snap = await getDoc(doc(db, 'courses', id));
      if (snap.exists()) {
        setCourse({ id: snap.id, ...snap.data() });
      }
    };
    fetchCourse();
  }, [id, user]);

  const toggleModule = async (moduleId: string) => {
    if (!course) return;
    const updated = course.modules.map((m: any) =>
      m.id === moduleId ? { ...m, completed: !m.completed } : m
    );
    await updateDoc(doc(db, 'courses', id), { modules: updated });
    setCourse({ ...course, modules: updated });
  };

  const addModule = async () => {
    if (!newModule.trim() || !course) return;
    const module = { id: Date.now().toString(), title: newModule, completed: false };
    const updated = [...course.modules, module];
    await updateDoc(doc(db, 'courses', id), { modules: updated });
    setCourse({ ...course, modules: updated });
    setNewModule('');
  };

  if (id === 'new') {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={[styles.title, { color: colors.textPrimary }]}>Create New Course</Text>
        <Text style={{ color: colors.textSecondary }}>Use the Courses tab to add courses</Text>
      </View>
    );
  }

  if (!course) return null;

  const completed = course.modules?.filter((m: any) => m.completed).length || 0;
  const total = course.modules?.length || 1;
  const progress = total > 0 ? (completed / total) * 100 : 0;

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: course.color || colors.primary }]}>
        <Text style={styles.headerTitle}>{course.title}</Text>
        <Text style={styles.headerDesc}>{course.description}</Text>
        <ProgressRing progress={progress} size={100} />
        <Text style={styles.progressLabel}>{completed}/{total} modules complete</Text>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Modules</Text>
        {course.modules?.map((m: any) => (
          <TouchableOpacity
            key={m.id}
            style={[styles.moduleItem, { backgroundColor: colors.surface }]}
            onPress={() => toggleModule(m.id)}
          >
            <Ionicons
              name={m.completed ? 'checkbox' : 'square-outline'}
              size={24}
              color={m.completed ? colors.success : colors.textSecondary}
            />
            <Text style={[
              styles.moduleText,
              { color: colors.textPrimary },
              m.completed && styles.completedText
            ]}>
              {m.title}
            </Text>
          </TouchableOpacity>
        ))}
        <View style={styles.addRow}>
          <TextInput
            style={[styles.addInput, { backgroundColor: colors.surface, color: colors.textPrimary }]}
            placeholder="Add module..."
            placeholderTextColor={colors.textSecondary}
            value={newModule}
            onChangeText={setNewModule}
          />
          <TouchableOpacity style={[styles.addBtn, { backgroundColor: colors.accent }]} onPress={addModule}>
            <Ionicons name="add" size={24} color="#FFF" />
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { padding: 24, alignItems: 'center' },
  headerTitle: { fontSize: 24, fontWeight: '700', color: '#FFF' },
  headerDesc: { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginTop: 4 },
  progressLabel: { color: '#FFF', marginTop: 12, fontSize: 14 },
  section: { padding: 16 },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginBottom: 12 },
  moduleItem: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 12, marginBottom: 8 },
  moduleText: { marginLeft: 12, fontSize: 16 },
  completedText: { textDecorationLine: 'line-through', opacity: 0.6 },
  addRow: { flexDirection: 'row', gap: 8, marginTop: 8 },
  addInput: { flex: 1, padding: 12, borderRadius: 8 },
  addBtn: { width: 48, height: 48, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: '700', padding: 16 },
});