import { View, Text, StyleSheet, Switch } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { cancelMealReminders, requestPermissions, scheduleMealReminders } from '@/src/utils/notifications';
import { useEffect, useState } from 'react';
import { colors } from '../constants/colors';



const REMINDERS_KEY = 'remindersEnable';

const ReminderToggle = () => {
    const [ enabled, setEnebled ] = useState(false);

    useEffect(() => {
        const load = async () => {
            const val = await AsyncStorage.getItem(REMINDERS_KEY);
            setEnebled(val === 'true');
        };
        load();
    }, []);


    const toggle = async (value: boolean) => {
        if(value) {
            const granted = await requestPermissions();
            if(!granted) return;
            await scheduleMealReminders();
        }else {
            await cancelMealReminders();
        }
        setEnebled(value);
        await AsyncStorage.setItem(REMINDERS_KEY, value.toString());
    }
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Meal Reminder</Text>
      <Switch value={enabled} onValueChange={toggle} trackColor={{ false: colors.surface, true: colors.primary}}/>
    </View>
  )
}

export default ReminderToggle;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 30,
  },
  label: {
    color: colors.text,
    fontSize: 16,
  },
});
