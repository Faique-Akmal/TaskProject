import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { Product } from '../store/productStore';

export default function ProductCard({
  item,
  onPress,
}: {
  item: Product;
  onPress: () => void;
}) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.imageWrap}>
        <Image source={{ uri: item.image }} style={styles.img} />
        <Text style={styles.heart}>♡</Text>
      </View>

      <Text style={styles.brand}>Nike</Text>

      <Text numberOfLines={2} style={styles.title}>
        {item.title}
      </Text>

      <Text style={styles.price}>${item.price}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 22,
    padding: 12,
    marginBottom: 14,
  },

  imageWrap: {
    backgroundColor: '#F5F5F5',
    borderRadius: 18,
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    marginBottom: 12,
  },

  img: {
    height: 110,
    resizeMode: 'contain',
  },

  heart: {
    position: 'absolute',
    top: 8,
    right: 10,
    fontSize: 22,
    color: '#000',
  },

  brand: {
    fontSize: 18,
    fontWeight: '800',
    color: '#000',
    marginBottom: 4,
  },

  title: {
    fontSize: 14,
    color: '#777',
    lineHeight: 18,
    marginBottom: 10,
  },

  price: {
    fontSize: 22,
    fontWeight: '900',
    color: '#000',
  },
  img: {
    width: '100%',
    height: 140,
    resizeMode: 'contain',
  },
});
