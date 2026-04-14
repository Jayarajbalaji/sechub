import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { useAuth } from '../../context/AuthContext';

export default function Courses() {
  const { colors } = useTheme();
  const router = useRouter();
  const { user } = useAuth();
  const [courses, setCourses] = useState<any[]>([]);

  useEffect(() => {
    if (!user) return;
    const fetchCourses = async () => {
      const q = query(collection(db, 'courses'), where('userId', '==', user.uid));
      const snap = await getDocs(q);
      setCourses(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    };
    fetchCourses();
  }, [user]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={courses}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.courseCard, { backgroundColor: colors.surface }]}
            onPress={() => router.push(`/course/${item.id}`)}
          >
            <View style={[styles.colorDot, { backgroundColor: item.color || colors.primary }]} />
            <View style={styles.courseInfo}>
              <Text style={[styles.courseTitle, { color: colors.textPrimary }]}>{item.title}</Text>
              <Text style={[styles.courseDesc, { color: colors.textSecondary }]}>{item.description}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={[styles.empty, { color: colors.textSecondary }]}>No courses yet. Add one!</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  courseCard: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 12, marginBottom: 12 },
  colorDot: { width: 12, height: 12, borderRadius: 6, marginRight: 12 },
  courseInfo: { flex: 1 },
  courseTitle: { fontSize: 16, fontWeight: '600' },
  courseDesc: { fontSize: 14, marginTop: 4 },
  empty: { textAlign: 'center', marginTop: 40, fontSize: 16 },
});