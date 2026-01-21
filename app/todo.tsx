import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Tipe data Todo
interface Todo {
  id: string;
  text: string;
}

const TodoScreen: React.FC = () => {
  const [todo, setTodo] = useState<string>('');
  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async (): Promise<void> => {
    try {
      const storedTodos = await AsyncStorage.getItem('TODOS');
      if (storedTodos) {
        setTodos(JSON.parse(storedTodos));
      }
    } catch (error) {
      console.log('Gagal load todos', error);
    }
  };

  const saveTodos = async (newTodos: Todo[]): Promise<void> => {
    try {
      setTodos(newTodos);
      await AsyncStorage.setItem('TODOS', JSON.stringify(newTodos));
    } catch (error) {
      console.log('Gagal simpan todos', error);
    }
  };

  const addTodo = (): void => {
    if (todo.trim() === '') return;

    const newTodo: Todo = {
      id: Date.now().toString(),
      text: todo,
    };

    saveTodos([...todos, newTodo]);
    setTodo('');
  };

  const deleteTodo = (id: string): void => {
    const filteredTodos = todos.filter(item => item.id !== id);
    saveTodos(filteredTodos);
  };

  const renderItem = ({ item }: { item: Todo }) => (
    <View style={styles.todoItem}>
      <Text style={styles.todoText}>{item.text}</Text>
      <TouchableOpacity onPress={() => deleteTodo(item.id)}>
        <Text style={styles.delete}>Hapus</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Todo List</Text>

      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Tambah todo..."
          value={todo}
          onChangeText={setTodo}
          style={styles.input}
        />
        <TouchableOpacity style={styles.addBtn} onPress={addTodo}>
          <Text style={styles.addText}>Tambah</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />
    </View>
  );
};

export default TodoScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 5,
  },
  addBtn: {
    backgroundColor: '#4CAF50',
    marginLeft: 10,
    paddingHorizontal: 15,
    justifyContent: 'center',
    borderRadius: 5,
  },
  addText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  todoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  todoText: {
    fontSize: 16,
  },
  delete: {
    color: 'red',
  },
});
