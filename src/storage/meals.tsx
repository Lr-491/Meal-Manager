import AsyncStorage from '@react-native-async-storage/async-storage';





export type Meal = {
    id: string;
    name: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    createdAt: string
};


const MEALS_KEY = 'meals';



// Function pour recuperer les repas enregistres
export const getMeal = async (): Promise<Meal[]> => {
    // Récuperer les repas depuis le localStorage
    const data = await AsyncStorage.getItem(MEALS_KEY);

    // Renvoie les répas enregistré  ou alors renvoyé un tableay vide
    return data ? JSON.parse(data) : [];
}; 


// Function pour ajouter un repas 
export const addMeal = async (meal : Omit<Meal, 'id' | 'createdAt'>,): Promise<Meal> => {
    const meals = await getMeal();
    const newMeal: Meal = { ...meal, id: Date.now().toString(), createdAt: new Date().toISOString()};

    await AsyncStorage.setItem(MEALS_KEY, JSON.stringify([newMeal, ...meals]))

    return newMeal;
};

// Function pour supprimer un répas
export const deleteMeal = async (id: string): Promise<void> => {
    const meals = await getMeal();
    const filtered = meals.filter((meal) => meal.id !== id);
    await AsyncStorage.setItem(MEALS_KEY, JSON.stringify(filtered));
};


// Function pour vider sa liste de répas
export const clearAll = async (): Promise<void> => {
    await AsyncStorage.removeItem(MEALS_KEY);
};


