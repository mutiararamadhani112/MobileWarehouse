
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Alert,
} from 'react-native';

export default function App() {

  const handlePress = () => {
    Alert.alert(
      'Mobile Warehouse',
      'Selamat datang di aplikasi Gudang Mutiara Logistik!\n\nProject berhasil dijalankan dan siap digunakan.',
      [
        {
          text: 'OK',
          onPress: () => console.log('Tombol OK ditekan'),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>


      {/* Identitas Mahasiswa */}
      <Text style={styles.title}>
        Mutiara Ramadhani
      </Text>

      <Text style={styles.nim}>
        202413012
      </Text>

      {/* Nama Aplikasi */}
      <Text style={styles.subtitle}>
        MOBILE WAREHOUSE
      </Text>

      {/* Nama Perusahaan / Gudang */}
      <Text style={styles.company}>
        Gudang Mutiara Logistik
      </Text>

      {/* Deskripsi */}
      <Text style={styles.description}>
        Aplikasi mobile untuk membantu pengelolaan
        data barang dan aktivitas gudang secara
        praktis dan efisien.
      </Text>

      {/* Statistik Barang */}
      <View style={styles.statCard}>

        <Text style={styles.statNumber}>
          150
        </Text>

        <Text style={styles.statLabel}>
          Barang Aktif
        </Text>
      </View>

      {/* Tombol Interaksi */}
      <Pressable
        style={styles.button}
        onPress={handlePress}
      >
        <Text style={styles.buttonText}>
          Klik untuk Mulai Aplikasi
        </Text>
      </Pressable>

      {/* Footer */}
      <Text style={styles.footer}>
        Modul 1 — Project Initialization
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#f0f5f4',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },

  icon: {
    fontSize: 65,
    marginBottom: 15,
  },

  title: {
    fontSize: 27,
    fontWeight: '800',
    color: '#164e45',
    textAlign: 'center',
  },

  nim: {
    fontSize: 15,
    color: '#64748b',
    marginTop: 5,
  },

  subtitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#15977f',
    marginTop: 20,
    letterSpacing: 1,
  },

  company: {
    fontSize: 16,
    fontWeight: '700',
    color: '#164e45',
    marginTop: 8,
  },

  description: {
    fontSize: 14,
    lineHeight: 22,
    color: '#64748b',
    textAlign: 'center',
    marginTop: 15,
    marginBottom: 25,
  },

  statCard: {
    width: '100%',
    backgroundColor: '#ffffff',
    padding: 22,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 25,
    elevation: 4,
  },

  statIcon: {
    fontSize: 30,
    marginBottom: 5,
  },

  statNumber: {
    fontSize: 34,
    fontWeight: '800',
    color: '#15977f',
  },

  statLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#64748b',
    marginTop: 4,
  },

  button: {
    width: '100%',
    height: 52,
    borderRadius: 12,
    backgroundColor: '#15977f',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },

  buttonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '800',
  },

  footer: {
    marginTop: 25,
    fontSize: 12,
    color: '#94a3b8',
  },

});
