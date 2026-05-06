import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import axios from 'axios';
import { useFocusEffect } from '@react-navigation/native';

export default function ListScreen({ navigation }) {
  const [data, setData] = useState([]);

  const getData = async () => {
    try {
      const res = await axios.get('http://172.23.80.1:8080/phonebooks');
      setData(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      getData();
    }, [])
  );

  const getStatusInitial = (status) => {
    if (!status) return '?';
    return status.charAt(0).toUpperCase();
  };

  const getBadgeStyle = (status) => {
    const initial = getStatusInitial(status);
    return initial === 'M'
      ? { backgroundColor: '#F5A623' }
      : { backgroundColor: '#4CAF50' };
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.header}>Phonebooks Apps</Text>
        <TouchableOpacity
          style={styles.newButton}
          onPress={() => navigation.navigate('Detail')}
        >
          <Text style={styles.newButtonText}>+ New</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={data}
        keyExtractor={(item) => item.idContact.toString()}
        renderItem={({ item, index }) => (
          <TouchableOpacity
            style={styles.row}
            onPress={() => navigation.navigate('Detail', { item })}
          >
            <Text style={styles.index}>{index + 1}</Text>

            <View style={styles.info}>
              <Text style={styles.name}>
                {item.firstName} {item.lastName}
              </Text>
              <Text style={styles.phone}>{item.phoneNumber}</Text>
            </View>

            <View style={[styles.badge, getBadgeStyle(item.status)]}>
              <Text style={styles.badgeText}>{getStatusInitial(item.status)}</Text>
            </View>
          </TouchableOpacity>
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  header: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111',
  },
  newButton: {
    backgroundColor: '#5B9BD5',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 6,
  },
  newButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  index: {
    width: 28,
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111',
  },
  phone: {
    fontSize: 13,
    color: '#666',
    marginTop: 2,
  },
  badge: {
    width: 36,
    height: 36,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
  },
  separator: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginLeft: 56,
  },
});