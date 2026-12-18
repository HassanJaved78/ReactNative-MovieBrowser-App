import { createNativeStackNavigator } from "@react-navigation/native-stack";

const Stack = createNativeStackNavigator();

import ExploreScreen from "../screens/ExploreScreen"
import MoviesDetailsScreen from "../screens/MoviesDetailsScreen"

export default function ExploreStack() {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false
            }}
        >
            <Stack.Screen name="Explore" component={ExploreScreen} />
            <Stack.Screen name="MovieDetails" component={MoviesDetailsScreen} />
        </Stack.Navigator>
    )
}