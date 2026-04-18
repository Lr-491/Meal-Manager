import CopyButton from "@/src/components/CopyButton";
import HomeHeader from "@/src/components/HomeHeader";
import MacroGrid from "@/src/components/MacroGrid";
import RecentMeals from "@/src/components/RecentMeals";
import ReminderToggle from "@/src/components/ReminderToggle";
import ShareButton from "@/src/components/ShareButton";
import { getMeal, Meal } from "@/src/storage/meals";
import { globalStyles } from "@/src/styles/global";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Platform, ScrollView, Text, View } from "react-native";

export default function HomeScreen() {
  const [ meals, setMeals ] = useState<Meal[]>([]);

  const loadMeals = async () => {
    const data = await getMeal();
    setMeals(data);
  };

  useFocusEffect(
    useCallback(() => {
      loadMeals();
    }, [])
  );


  return (
    <ScrollView style={globalStyles.container}>
      <View style={globalStyles.header}>
        <Text style={globalStyles.title}>Lawal Rafiou</Text>
        <ShareButton meals={meals} />
      </View>
      <HomeHeader />
      <MacroGrid meals={meals}/>
      <CopyButton meals={meals}/>
      {Platform.OS === 'android' && <ReminderToggle />}
      <RecentMeals meals={meals} onDelete={loadMeals}/>
    </ScrollView>
  );
}
