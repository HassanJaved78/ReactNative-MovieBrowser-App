import { createNativeStackNavigator } from "@react-navigation/native-stack";

import WishlistScreen from "../screens/WishlistScreen";
import MovieDetailsScreen from "../screens/MoviesDetailsScreen";

const Stack = createNativeStackNavigator();

export default function WishlistStack() {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false
            }}
        >
            <Stack.Screen
                name="WishlistHome"
                component={WishlistScreen}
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