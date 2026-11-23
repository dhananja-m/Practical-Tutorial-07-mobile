import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import {
    ImageBackground,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

interface Task {
  id: string;
  taskName: string;
  taskDescription: string;
}

const BG_IMAGE_URL =
  'https://img.magnific.com/free-vector/isometric-time-management-concept-illustrated_52683-55534.jpg?semt=ais_hybrid&w=740&q=80';

export default function DashboardScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const loadTasks = async () => {
    try {
      const storedTasks = await AsyncStorage.getItem('tasks');
      if (storedTasks !== null) {
        setTasks(JSON.parse(storedTasks));
      } else {
        setTasks([]);
      }
    } catch (error) {
      console.error('Failed to load tasks', error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadTasks();
    }, [])
  );

  return (
    <ImageBackground source={{ uri: BG_IMAGE_URL }} style={styles.background} resizeMode="cover">
      <View style={styles.overlay}>
        <Text style={styles.heading}>Your Tasks</Text>

        <ScrollView style={styles.list} contentContainerStyle={styles.listContent}>
          {tasks.length === 0 ? (
            <View style={styles.emptyCard}>
              <Text style={styles.empty}>No tasks saved yet. Add one!</Text>
            </View>
          ) : (
            tasks.map((task) => (
              <View key={task.id} style={styles.taskCard}>
                <Text style={styles.taskTitle}>{task.taskName}</Text>
                {task.taskDescription ? (
                  <Text style={styles.taskDescription}>{task.taskDescription}</Text>
                ) : null}
              </View>
            ))
          )}
        </ScrollView>

        <TouchableOpacity
          style={styles.addButton}
          onPress={() => router.push('/add-task')}
        >
          <Text style={styles.addButtonText}>+ Add New Task</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    padding: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.78)',
  },
  heading: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 12,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 16,
  },
  emptyCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  empty: {
    fontSize: 16,
    color: '#4b5563',
  },
  taskCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#1d4ed8',
    elevation: 2,
  },
  taskTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1e3a8a',
    marginBottom: 4,
  },
  taskDescription: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
  },
  addButton: {
    backgroundColor: '#15803d',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});