import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Pressable,
  ScrollView,
  Alert
} from 'react-native';
import { useCartStore } from '../store/cartStore';
import Icon from 'react-native-vector-icons/Ionicons';

export default function ProductDetailScreen({ route, navigation }: any) {
  const { item } = route.params;
  const addToCart = useCartStore(s => s.addToCart);

  return (
    <View style={styles.container}>

      <View style={styles.imageSection}>
        <Pressable style={styles.back} onPress={() => navigation.goBack()}>
          <Icon name="chevron-back" size={28} color="#000" />
        </Pressable>

        <Pressable style={styles.wishlist}>
          <Icon name="heart-outline" size={26} color="#000" />
        </Pressable>

        <Image source={{ uri: item.image }} style={styles.mainImage} />
      </View>

    
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
   
        <View style={styles.row}>
          <Text style={styles.brand}>Nike</Text>
          <Text style={styles.price}>${item.price}</Text>
        </View>

       
        <Text style={styles.title}>{item.title}</Text>


        <Text style={styles.desc} numberOfLines={4}>
          {item.description}
        </Text>
        <Text style={styles.readMore}>Read more</Text>

   
        <View style={styles.ratingRow}>
          <Text style={styles.ratingTitle}>Rating</Text>
          <View style={styles.stars}>
            {'★★★★★'.split('').map((s, i) => (
              <Text
                key={i}
                style={{
                  fontSize: 20,
                  color: i < Math.round(item.rating.rate) ? '#FFC107' : '#DDD',
                }}
              >
                ★
              </Text>
            ))}
            <Text style={styles.count}>({item.rating.count})</Text>
          </View>
        </View>
      </ScrollView>

     
      <View style={styles.footer}>
        <Pressable
          style={styles.cartBtn}
          onPress={() => {
            addToCart(item);
            Alert.alert(
              'Added to Cart 🛒',
              'Product successfully added to your cart',
              [{ text: 'OK' }],
            );
          }}
        >
          <Text style={styles.cartText}>ADD TO CART</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },

  imageSection: {
    height: 320,
    backgroundColor: '#F6F6F6',
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },

  mainImage: {
    width: '85%',
    height: '70%',
    resizeMode: 'contain',
  },

  back: {
    position: 'absolute',
    top: 30,
    left: 20,
  },

  wishlist: {
    position: 'absolute',
    top: 30,
    right: 20,
  },

  content: {
    padding: 20,
    paddingBottom: 120,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  brand: {
    fontSize: 22,
    fontWeight: '800',
  },

  price: {
    fontSize: 22,
    fontWeight: '900',
  },

  title: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 8,
  },

  desc: {
    color: '#666',
    marginTop: 10,
    lineHeight: 22,
  },

  readMore: {
    marginTop: 6,
    fontWeight: '600',
  },

  ratingRow: {
    marginTop: 20,
  },

  ratingTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 6,
  },

  stars: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  count: {
    marginLeft: 8,
    color: '#777',
  },

  footer: {
    position: 'absolute',
    bottom: 80,
    width: '100%',
    padding: 16,
    backgroundColor: '#fff',
  },

  cartBtn: {
    backgroundColor: '#000',
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
  },

  cartText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 16,
  },
});
