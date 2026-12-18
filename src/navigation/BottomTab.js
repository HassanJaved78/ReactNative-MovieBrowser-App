import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import { vs } from "react-native-size-matters"

import ExploreStack from "./ExploreStack"
import SearchStack from "./SearchStack"
import WishlistStack from "./WishlistStack"

import { Home, Search, Heart } from "lucide-react-native";

const Tab = createBottomTabNavigator();

export default function BottomTab() {
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                // tabBarActiveTintColor: '#E50914',
                tabBarInactiveTintColor: '#888888',
                tabBarStyle: {
                    backgroundColor: '#242427ff',
                    borderTopColor: '#25252B',
                    height: vs(55),
                    paddingBottom: vs(8),
                    paddingTop: vs(8),
                },
            }}
        >
            <Tab.Screen 
                name="Explore" 
                component={ExploreStack} 
                options={{
                    tabBarIcon: ({color, size}) => (
                        <Home color={color} size={size} />
                    )
                }}
            />
            <Tab.Screen 
                name="Search" 
                component={SearchStack} 
                options={{
                    tabBarIcon: ({color, size}) => (
                        <Search color={color} size={size} />
                    )
                }}
            />
            <Tab.Screen 
                name="Wishlist" 
                component={WishlistStack} 
                options={{
                    tabBarIcon: ({color, size}) => (
                        <Heart color={color} size={size} />
                    )
                }}
            />
        </Tab.Navigator>
    )
}