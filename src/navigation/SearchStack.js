import { createNativeStackNavigator } from "@react-navigation/native-stack";

import SearchScreen from "../screens/SearchScreen";
import MovieDetailsScreen from "../screens/MoviesDetailsScreen";

const Stack = createNativeStackNavigator();

export default function SearchStack() {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false
            }}
        >
            <Stack.Screen
                name="SearchHome"
                component={SearchScreen}
                options={{ headerShown: false }}
            />

            <Stack.Screen
                name="MovieDetails"
                component={MovieDetailsScreen}
                options={{ title: "Movie Details" }}
            />
        </Stack.Navigator>
    );
}