import { View, Text, Alert, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../constants/colors';
import { deleteMeal } from '../storage/meals';
import * as Haptics from 'expo-haptics';


type MealItemProps = {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  onDelete: () => void;
};

const MealItem = ({
  id,
  name,
  calories,
  protein,
  carbs,
  fat,
  onDelete,
}: MealItemProps) => {
  const handleLongPress = () => {
    Alert.alert('Delete Meal', `Êtes-vous sûr de vouloir supprimer ${name}?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await deleteMeal(id);
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          onDelete();
        },
      },
    ]);
  };

  return (
    <TouchableOpacity style={styles.container} onLongPress={handleLongPress}>
      <Text style={styles.name}>{name}</Text>
      <View style={styles.macrosRow}>
        <Text style={styles.macro}>{calories} cal</Text>
        <Text style={styles.macro}>{protein}g P</Text>
        <Text style={styles.macro}>{carbs}g C</Text>
        <Text style={styles.macro}>{fat}g F</Text>
      </View>
    </TouchableOpacity>
  );
};

export default MealItem;

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderRadius: 10,
    padding: 16,
    marginBottom: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  macrosRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  macro: {
    fontSize: 13,
    color: colors.textSecondary,
  },
});
