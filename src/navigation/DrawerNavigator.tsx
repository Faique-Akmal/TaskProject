import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import BottomTabs from './BottomTabs';
import { Text } from 'react-native';

const Drawer = createDrawerNavigator();

function AboutScreen() {
  return <Text style={{ margin: 20 }}>About App</Text>;
}

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator>
      <Drawer.Screen
        name="Shop"
        component={BottomTabs}
        options={{ headerShown: false }}
      />
      <Drawer.Screen
        name="About"
        component={AboutScreen}
      />
    </Drawer.Navigator>
  );
}
