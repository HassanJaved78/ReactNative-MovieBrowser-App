import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { vs } from 'react-native-size-matters';

import { View, StyleSheet } from 'react-native';

import ExploreStack from './ExploreStack';
import SearchStack from './SearchStack';
import WishlistStack from './WishlistStack';
import Header from '../components/Header';

import { Home, Search, Heart } from 'lucide-react-native';

const Tab = createBottomTabNavigator();

export default function BottomTab() {
  return (
    <View style={styles.container}>
      <Header />

      <View style={styles.tabContainer}>
        <Tab.Navigator
          screenOptions={{
            headerShown: false,
            // tabBarActiveTintColor: '#E50914',
            popToTopOnBlur: true,
            tabBarInactiveTintColor: '#888888',
            tabBarStyle: {
              backgroundColor: '#242427ff',
              borderTopColor: '#25252B',
              height: vs(56),
              paddingBottom: vs(8),
              paddingTop: vs(6),
            },
          }}
        >
          <Tab.Screen
            name="Explore"
            component={ExploreStack}
            options={{
              tabBarIcon: ({ color, size }) => (
                <Home color={color} size={size} />
              ),
            }}
          />
          <Tab.Screen
            name="Search"
            component={SearchStack}
            options={{
              tabBarIcon: ({ color, size }) => (
                <Search color={color} size={size} />
              ),
            }}
          />
          <Tab.Screen
            name="Wishlist"
            component={WishlistStack}
            options={{
              tabBarIcon: ({ color, size }) => (
                <Heart color={color} size={size} />
              ),
            }}
          />
        </Tab.Navigator>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  tabContainer: {
    flex: 1,
  },
});
