import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import PlayerCard from '../componentes/PlayerCard';

import { players } from '../type/tipos';


const singles = () => {
   const [data, setData] = useState<players[]>([]);
   const [loading, setLoading] = useState<boolean>(true);
   const [error, setError] = useState<string | null>(null);


   // Función para obtener datos de la API
   const fetchData = async (): Promise<void> => {
       try {
           const response = await fetch('http://www.ies-azarquiel.es/paco/apiatp/singles');
           if (!response.ok) throw new Error('Error en la respuesta del servidor');
           const json = await response.json();
           setData(json.singles as players[]);
       } catch (err: any) {
           setError(err?.message ?? 'Error desconocido');
       } finally {
           setLoading(false);
       }
   };


   // Llamada a la función fetchData al montar el componente
   useEffect(() => {
       fetchData();
   }, []);
   // Renderizado condicional basado en el estado loading
   if (loading) {
       return (
           <View style={styles.centered}>
               <ActivityIndicator size="large" color="#007AFF" />
               <Text style={styles.loadingText}>Cargando usuarios...</Text>
           </View>
       );
   }
   // Renderizado condicional basado en el estado error
   if (error) {
       return (
           <View style={styles.centered}>
               <Text style={styles.errorText}>Error: {error}</Text>
           </View>
       );
   }
   // Renderizado de la lista de usuarios
   return (
    <View style={styles.container}>
       <FlatList
       
           style={{ flex: 1, width: '100%' }}
           data={data}
           keyExtractor={(item) => item.id.toString()}
           contentContainerStyle={styles.listContainer}
           showsVerticalScrollIndicator={true}
           scrollEnabled={true}
           bounces={true}
           renderItem={({ item }) =>

            
               <PlayerCard item={item} />
           }
       />
       </View>
   );
};
export default singles;


const styles = StyleSheet.create({
   centered: {
       flex: 1,
       justifyContent: 'center',
       alignItems: 'center',
   },
   loadingText: {
       marginTop: 10,
       fontSize: 16,
       color: '#555',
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
    backgroundColor:  '#0A0B44',
   }
});
