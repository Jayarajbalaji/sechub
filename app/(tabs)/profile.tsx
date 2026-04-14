import { View, Text, TouchableOpacity, StyleSheet, Switch } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';

export default function Profile() {
  const { colors, mode, toggleTheme } = useTheme();
  const { user, logout } = useAuth();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.profileCard, { backgroundColor: colors.surface }]}>
        <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
          <Text style={styles.avatarText}>{user?.email?.[0]?.toUpperCase() || 'U'}</Text>
        </View>
        <Text style={[styles.email, { color: colors.textPrimary }]}>{user?.email}</Text>
      </View>

      <View style={[styles.settingRow, { backgroundColor: colors.surface }]}>
        <Text style={[styles.settingLabel, { color: colors.textPrimary }]}>Dark Mode</Text>
        <Switch value={mode === 'dark'} onValueChange={toggleTheme} trackColor={{ true: colors.accent }} />
      </View>

      <TouchableOpacity
        style={[styles.logoutBtn, { backgroundColor: colors.danger }]}
        onPress={logout}
      >
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  profileCard: { alignItems: 'center', padding: 24, borderRadius: 16, marginBottom: 24 },
  avatar: { width: 80, height: 80, borderRadius: 40, justifyContent: 'center', alignItems: 'center' },
  avatarText: { fontSize: 32, color: '#FFF', fontWeight: '700' },
  email: { fontSize: 16, marginTop: 12 },
  settingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderRadius: 12, marginBottom: 12 },
  settingLabel: { fontSize: 16 },
  logoutBtn: { padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 24 },
  logoutText: { color: '#FFF', fontSize: 16, fontWeight: '600' },
});