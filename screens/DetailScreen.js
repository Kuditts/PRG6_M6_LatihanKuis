import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, Modal, } from 'react-native';
import axios from 'axios';

export default function DetailScreen({ route, navigation }) {
  const item = route.params?.item;

  const [firstName, setFirstName] = useState(item?.firstName || '');
  const [lastName, setLastName] = useState(item?.lastName || '');
  const [birthDate, setBirthDate] = useState(item?.birthDate || '');
  const [phoneNumber, setPhoneNumber] = useState(item?.phoneNumber || '');
  const [status, setStatus] = useState(item?.status || '');
  const [address, setAddress] = useState(item?.address || '');
  const [showConfirm, setShowConfirm] = useState(false); // state modal

  const isEdit = !!item;
  const itemId = item?.idContact || item?.id;

  const createData = async () => {
    try {
      await axios.post('http://172.23.80.1:8080/phonebooks', {
        firstName, lastName, birthDate, phoneNumber, status, address,
      });
      navigation.goBack();
    } catch (error) {
      console.log('Create error:', error.response?.data || error.message);
    }
  };

  const updateData = async () => {
    try {
      await axios.put(`http://172.23.80.1:8080/phonebooks/${itemId}`, {
        firstName, lastName, birthDate, phoneNumber, status, address,
      });
      navigation.goBack();
    } catch (error) {
      console.log('Update error:', error.response?.data || error.message);
    }
  };

  const confirmDelete = async () => {
    setShowConfirm(false);
    try {
      console.log('Hitting URL:', `http://172.23.80.1:8080/phonebooks/${itemId}`);
      const res = await axios.delete(
        `http://172.23.80.1:8080/phonebooks/${itemId}`
      );
      console.log('Delete response:', res.status, res.data);
      navigation.goBack();
    } catch (error) {
      console.log('Delete error status:', error.response?.status);
      console.log('Delete error data:', error.response?.data);
      console.log('Delete error message:', error.message);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>

        <Text style={styles.label}>First Name</Text>
        <TextInput style={styles.input} value={firstName} onChangeText={setFirstName} />

        <Text style={styles.label}>Last Name</Text>
        <TextInput style={styles.input} value={lastName} onChangeText={setLastName} />

        <Text style={styles.label}>Birth Date</Text>
        <TextInput style={styles.input} value={birthDate} onChangeText={setBirthDate} />

        <Text style={styles.label}>Phone Number</Text>
        <TextInput style={styles.input} value={phoneNumber} onChangeText={setPhoneNumber} keyboardType="phone-pad" />

        <Text style={styles.label}>Status</Text>
        <TextInput style={styles.input} value={status} onChangeText={setStatus} />

        <Text style={styles.label}>Address</Text>
        <TextInput style={styles.input} value={address} onChangeText={setAddress} />

        {!isEdit && (
          <TouchableOpacity style={styles.addButton} onPress={createData}>
            <Text style={styles.addButtonText}>+ Add Data</Text>
          </TouchableOpacity>
        )}

        {isEdit && (
          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.updateButton} onPress={updateData}>
              <Text style={styles.updateButtonText}>Update</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.deleteButton} onPress={() => setShowConfirm(true)}>
              <Text style={styles.deleteButtonText}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}

      </ScrollView>

      <Modal
        transparent
        animationType="fade"
        visible={showConfirm}
        onRequestClose={() => setShowConfirm(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Hapus Kontak</Text>
            <Text style={styles.modalMessage}>
              Yakin ingin menghapus kontak ini?
            </Text>
            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.modalCancel}
                onPress={() => setShowConfirm(false)}
              >
                <Text style={styles.modalCancelText}>Batal</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.modalDelete}
                onPress={confirmDelete}
              >
                <Text style={styles.modalDeleteText}>Hapus</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#FFFFFF' 
  },

  scrollContent: { 
    padding: 20 
  },

  label: { 
    fontSize: 14, 
    fontWeight: '600', 
    color: '#111', 
    marginBottom: 6, 
    marginTop: 14 
  },

  input: {
    backgroundColor: '#F0F0F0', 
    borderRadius: 6,
    paddingHorizontal: 12, 
    paddingVertical: 10, 
    fontSize: 15, 
    color: '#111',
  },

  addButton: {
    backgroundColor: '#D6EEFF', 
    borderRadius: 8,
    paddingVertical: 14, 
    alignItems: 'center', 
    marginTop: 28,
  },

  addButtonText: { 
    color: '#0077CC', 
    fontWeight: '600', 
    fontSize: 15 
  },

  actionRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginTop: 28, gap: 12 
  },

  updateButton: { 
    flex: 1, 
    backgroundColor: '#F5A623', 
    borderRadius: 8, 
    paddingVertical: 14, 
    alignItems: 'center' 
  },
  updateButtonText: { 
    color: '#FFFFFF', 
    fontWeight: '700', 
    fontSize: 15 
  },
  deleteButton: { 
    flex: 1, 
    backgroundColor: '#E53935', 
    borderRadius: 8, 
    paddingVertical: 14, 
    alignItems: 'center' 
  },
  deleteButtonText: { 
    color: '#FFFFFF', 
    fontWeight: '700', 
    fontSize: 15 
  },

  modalOverlay: {
    flex: 1, backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center', alignItems: 'center',
  },
  modalBox: {
    backgroundColor: '#FFF', borderRadius: 12,
    padding: 24, width: '80%', alignItems: 'center',
  },
  modalTitle: { fontSize: 18, fontWeight: '700', color: '#111', marginBottom: 8 },
  modalMessage: { fontSize: 14, color: '#555', textAlign: 'center', marginBottom: 24 },
  modalActions: { flexDirection: 'row', gap: 12, width: '100%' },
  modalCancel: {
    flex: 1, borderWidth: 1, borderColor: '#DDD',
    borderRadius: 8, paddingVertical: 12, alignItems: 'center',
  },
  modalCancelText: { color: '#555', fontWeight: '600' },
  modalDelete: {
    flex: 1, backgroundColor: '#E53935',
    borderRadius: 8, paddingVertical: 12, alignItems: 'center',
  },
  modalDeleteText: { color: '#FFF', fontWeight: '700' },
});