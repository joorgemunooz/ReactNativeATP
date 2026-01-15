import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import PlayerCard from '../componentes/PlayerCard';
import { players } from '../type/tipos';

// 1. Imports de seguridad y "cositas" curiosas
import * as Haptics from 'expo-haptics';
import * as LocalAuthentication from 'expo-local-authentication';
import * as Speech from 'expo-speech';

const doubles = () => {
   const [data, setData] = useState<players[]>([]);
   const [loading, setLoading] = useState<boolean>(true);
   const [error, setError] = useState<string | null>(null);
   
   // 2. Estado para saber si ha pasado el Face ID
   const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

   // 3. Función para validar la cara
   const authenticate = async () => {
       const result = await LocalAuthentication.authenticateAsync({
           promptMessage: 'Acceso Restringido: Doubles',
           disableDeviceFallback: false,
       });

       if (result.success) {
           Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
           Speech.speak('Bienvenido al ranking de dobles', { pitch: 1.1 });
           setIsAuthenticated(true);
       } else {
           Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
           Speech.speak('No te reconozco');
       }
   };

   // 4. Solo pedimos la cara al montar el componente
   useEffect(() => {
       authenticate();
   }, []);

   // 5. Solo llamamos a la API SI está autenticado
   useEffect(() => {
       if (isAuthenticated) {
           fetchData();
       }
   }, [isAuthenticated]);

   const fetchData = async (): Promise<void> => {
       try {
           const response = await fetch('http://www.ies-azarquiel.es/paco/apiatp/doubles');
           if (!response.ok) throw new Error('Error en la respuesta del servidor');
           const json = await response.json();
           setData(json.doubles as players[]);
       } catch (err: any) {
           setError(err?.message ?? 'Error desconocido');
       } finally {
           setLoading(false);
       }
   };

   // PANTALLA DE BLOQUEO (Si no está autenticado)
   if (!isAuthenticated) {
       return (
           <View style={[styles.centered, { backgroundColor: '#0A0B44' }]}>
               <Text style={{ fontSize: 80, marginBottom: 20 }}>👤🔍</Text>
               <Text style={styles.lockText}>Escaneando Face ID...</Text>
               <TouchableOpacity style={styles.retryButton} onPress={authenticate}>
                   <Text style={{ color: 'white', fontWeight: 'bold' }}>Reintentar Identificación</Text>
               </TouchableOpacity>
           </View>
       );
   }

   // RENDERIZADO NORMAL (Después del Face ID)
   if (loading) {
       return (
           <View style={styles.centered}>
               <ActivityIndicator size="large" color="#007AFF" />
               <Text style={styles.loadingText}>Cargando dobles...</Text>
           </View>
       );
   }

   if (error) {
       return (
           <View style={styles.centered}>
               <Text style={styles.errorText}>Error: {error}</Text>
           </View>
       );
   }

   return (
    <View style={styles.container}>
       <FlatList
           style={{ flex: 1, width: '100%' }}
           data={data}
           keyExtractor={(item) => item.id.toString()}
           contentContainerStyle={styles.listContainer}
           showsVerticalScrollIndicator={true}
           renderItem={({ item }) => <PlayerCard item={item} />}
       />
       </View>
   );
};

export default doubles;

const styles = StyleSheet.create({
   centered: {
       flex: 1,
       justifyContent: 'center',
       alignItems: 'center',
   },
   loadingText: {
       marginTop: 10,
       fontSize: 16,
       color: '#fff',
   },
   errorText: {
       color: 'red',
       fontSize: 16,
   },
   listContainer: {
       padding: 10,
   },
   container:{
    flex:1,
    backgroundColor: '#0A0B44',
   },
   // Estilos extra para el bloqueo
   lockText: {
       color: 'white',
       fontSize: 20,
       fontWeight: 'bold',
       marginBottom: 20
   },
   retryButton: {
       backgroundColor: '#007AFF',
       padding: 15,
       borderRadius: 10
   }
});