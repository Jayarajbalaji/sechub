import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { useEffect, useState } from 'react';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { useAuth } from '../../context/AuthContext';

export default function Grades() {
  const { colors } = useTheme();
  const { user } = useAuth();
  const [grades, setGrades] = useState<any[]>([]);

  useEffect(() => {
    if (!user) return;
    const fetchGrades = async () => {
      const q = query(collection(db, 'grades'), where('userId', '==', user.uid));
      const snap = await getDocs(q);
      setGrades(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    };
    fetchGrades();
  }, [user]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={grades}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={[styles.card, { backgroundColor: colors.surface }]}>
            <Text style={[styles.title, { color: colors.textPrimary }]}>{item.assignmentTitle || 'Assignment'}</Text>
            <Text style={[styles.score, { color: colors.accent }]}>{item.score}/{item.maxPoints}</Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={[styles.empty, { color: colors.textSecondary }]}>No grades recorded yet.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  card: { padding: 16, borderRadius: 12, marginBottom: 12 },
  title: { fontSize: 16, fontWeight: '600' },
  score: { fontSize: 20, fontWeight: '700', marginTop: 8 },
  empty: { textAlign: 'center', marginTop: 40, fontSize: 16 },
});