import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useCartStore } from '../store/cartStore';
import { useNavigation } from '@react-navigation/native';

export default function CartIcon() {
  const count = useCartStore(state => state.items.length);
  const navigation = useNavigation<any>();

  return (
    <Pressable
      onPress={() => navigation.navigate('Cart')}
      style={styles.container}
      hitSlop={10}
    >
      <Text style={styles.icon}>🛒</Text>

      {count > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{count}</Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 40,        
    height: 40,      
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  icon: {
    fontSize: 20,
  },
  badge: {
    position: 'absolute',
    top: 2,           
    right: 2,         
    minWidth: 15,
    height: 15,
    borderRadius: 10,
    backgroundColor: '#E53935',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 5,
  },
  badgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
    lineHeight: 13,
    textAlign: 'center',
  },
});

