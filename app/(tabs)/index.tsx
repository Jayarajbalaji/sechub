import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../../lib/firebase';

export default function Dashboard() {
  const { colors } = useTheme();
  const { user } = useAuth();
  const router = useRouter();
  const [courses, setCourses] = useState<any[]>([]);
  const [assignments, setAssignments] = useState<any[]>([]);

  useEffect(() => {
    if (!user) return;
    const fetchData = async () => {
      const coursesQuery = query(collection(db, 'courses'), where('userId', '==', user.uid));
      const coursesSnap = await getDocs(coursesQuery);
      setCourses(coursesSnap.docs.map(d => ({ id: d.id, ...d.data() })));

      const assignmentsQuery = query(collection(db, 'assignments'), where('userId', '==', user.uid));
      const assignmentsSnap = await getDocs(assignmentsQuery);
      setAssignments(assignmentsSnap.docs.map(d => ({ id: d.id, ...d.data() })));
    };
    fetchData();
  }, [user]);

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.greeting, { color: colors.textPrimary }]}>Welcome back!</Text>
      <Text style={[styles.stats, { color: colors.textSecondary }]}>
        {courses.length} courses · {assignments.filter(a => !a.submitted).length} pending
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  greeting: { fontSize: 24, fontWeight: '700', marginBottom: 4 },
  stats: { fontSize: 14, marginBottom: 16 },
});