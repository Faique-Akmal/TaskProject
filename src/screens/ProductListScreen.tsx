import React, { useEffect, useState } from 'react';
import {
  View,
  FlatList,
  TextInput,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';
import { useProductStore } from '../store/productStore';
import ProductCard from '../components/ProductCard';
import CartIcon from '../components/CartIcon';
import Icon from 'react-native-vector-icons/Ionicons';



export default function ProductListScreen({ navigation }: any) {
  const { visible, load, loadMore, setSearch, setFilters } =
    useProductStore();

  const [ratingInput, setRatingInput] = useState('');
  const [priceInput, setPriceInput] = useState('');

  useEffect(() => {
    load();
  }, []);

  const applyFilters = () => {
    const rating = Number(ratingInput) || 0;
    const price = Number(priceInput) || 100000;
    setFilters(rating, price);
  };

  return (
    <View style={styles.container}>

  <View style={styles.header}>
  <Pressable onPress={() => navigation.openDrawer()}>
    <Icon name="menu-outline" size={36} color="#000" />
  </Pressable>

  <TextInput
    placeholder="Search product"
    onChangeText={setSearch}
    style={styles.search}
  />

  <CartIcon />
</View>


     

  
<View style={styles.filterRow}>
  <View style={styles.inputBox}>
    <Text style={styles.label}>Rating</Text>
    <TextInput
      value={ratingInput}
      onChangeText={setRatingInput}
      keyboardType="numeric"
      placeholder="0-5"
      style={styles.inlineInput}
    />
  </View>

  <View style={styles.inputBox}>
    <Text style={styles.label}>Price</Text>
    <TextInput
      value={priceInput}
      onChangeText={setPriceInput}
      keyboardType="numeric"
      placeholder="≤1000"
      style={styles.inlineInput}
    />
  </View>

  <Pressable style={styles.filterBtn} onPress={applyFilters}>
    <Text style={styles.filterBtnText}>Filter</Text>
  </Pressable>
</View>


      <View style={styles.titleRow}>
        <Text style={styles.title}>Sneakers</Text>
        <Text style={styles.count}>
          {visible.length} products found
        </Text>
      </View>



      <FlatList
        data={visible}
        numColumns={2}
        keyExtractor={(i) => i.id.toString()}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        renderItem={({ item }) => (
          <ProductCard
            item={item}
            onPress={() =>
              navigation.navigate('ProductDetail', { item })
            }
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F6F6F6', padding: 12 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  menu: { fontSize: 22, marginRight: 8 },
  search: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginHorizontal:15,
    },
  filter: { fontSize: 18, marginLeft: 8 },
  titleRow: {
    marginBottom: 10,
  },
  title: { fontSize: 22, fontWeight: '700' },
  count: { color: '#777', marginTop: 2 },
  
  label: { fontSize: 12, color: '#666' },

  
  applyText: { color: '#fff', fontWeight: '700' },
  filterRow: {
  flexDirection: 'row',
  alignItems: 'flex-end',
  backgroundColor: '#fff',
  borderRadius: 14,
  padding: 10,
  marginBottom: 14,
  gap: 10,
},

inputBox: {
  flex: 1,
},

label: {
  fontSize: 11,
  color: '#777',
  marginBottom: 4,
},

inlineInput: {
  backgroundColor: '#F2F2F2',
  borderRadius: 10,
  paddingVertical: 8,
  paddingHorizontal: 10,
  fontSize: 13,
},

filterBtn: {
  backgroundColor: '#000',
  height: 40,
  paddingHorizontal: 14,
  borderRadius: 10,
  justifyContent: 'center',
  alignItems: 'center',
},

filterBtnText: {
  color: '#fff',
  fontWeight: '700',
  fontSize: 13,
},

});
