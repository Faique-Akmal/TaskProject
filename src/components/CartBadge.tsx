import React from 'react';
import { Text } from 'react-native';
import { useCartStore } from '../store/cartStore';

export default function CartBadge() {
  const count = useCartStore(s => s.items.length);
  return count ? <Text>🛒 {count}</Text> : null;
}
