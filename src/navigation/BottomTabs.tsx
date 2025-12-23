import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Image, StyleSheet } from 'react-native';
import ProductStack from './ProductStack';
import { Text } from 'react-native';

const Tab = createBottomTabNavigator();

function Dummy({ title }: { title: string }) {
  return <Text style={{ margin: 20 }}>{title}</Text>;
}


const icons = {
  Home: require('../assets/tab/home.png'),
  Category: require('../assets/tab/category.png'),
  Cart: require('../assets/tab/cart.png'),
  Wishlist: require('../assets/tab/wishlist.png'),
  Profile: require('../assets/tab/profile.png'),
};

export default function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: styles.tabBar,
        tabBarIcon: ({ focused }) => (
          <View
            style={[
              styles.iconWrap,
              focused && styles.activeWrap,
            ]}
          >
            <Image
              source={icons[route.name as keyof typeof icons]}
              style={[
                styles.icon,
                focused && styles.activeIcon,
              ]}
            />
          </View>
        ),
      })}
    >
      <Tab.Screen name="Home" component={ProductStack} />
      <Tab.Screen
        name="Category"
        children={() => <Dummy title="Category" />}
      />
      <Tab.Screen
        name="Cart"
        children={() => <Dummy title="Cart" />}
      />
      <Tab.Screen
        name="Wishlist"
        children={() => <Dummy title="Wishlist" />}
      />
      <Tab.Screen
        name="Profile"
        children={() => <Dummy title="Profile" />}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#000',
    height: 70,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    position: 'absolute',
    overflow: 'hidden',
    paddingTop:10
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeWrap: {
    backgroundColor: '#1C1C1C',
  },
  icon: {
    width: 22,
    height: 22,
    tintColor: '#fff',
    resizeMode: 'contain',
  },
  activeIcon: {
    tintColor: '#B57BFF', 
  },
});
