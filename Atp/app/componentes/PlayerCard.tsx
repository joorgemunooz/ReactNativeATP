import Ionicons from '@expo/vector-icons/Ionicons';
import * as Speech from 'expo-speech';
import React from 'react';
import { Image, Linking, StyleSheet, Text, TouchableOpacity, View, } from 'react-native';
import { players } from '../type/tipos';
// Definimos el tipo User para tipar las props del componente

// Definimos el tipo Props para el componente UserCard
type Props = {
    item: players;
};
// Recibe un props con item dentro
const PlayerCard = ({ item }: Props) => {

    const hablar = () => {
        // Configuramos lo que va a decir
        const texto = `Número ${item.rank}. ${item.player}. Tiene ${item.points} puntos.`;
        // Ejecutamos
        Speech.speak(texto, {
            language: 'es-ES',
            pitch: 0.1, //Tono
            rate: 1.0  //Velocidad        
        });
    };

    const abrirEnlace = () => {
        Linking.openURL(item.link);
    }
    return (


        <View style={styles.card}>
            <View style={styles.rankContendor}>
                <Text style={styles.rank}>{item.rank}</Text>
            </View>
            {item.avatar ? (
                <Image source={{ uri: item.avatar }} style={styles.avatar} />
            ) : (
                <View style={styles.avatar} />
            )}
            <View style={styles.cardContent}>
                <View style={styles.columna}>

                    <Text style={styles.player}>{item.player}</Text>

                    {item.flag ? (
                        <Image source={{ uri: item.flag }} style={styles.flag} />
                    ) : (
                        <View style={styles.flag} />

                    )}

                    <TouchableOpacity onPress={hablar} style={styles.speakerIcon}>
                        <Ionicons name="volume-medium" size={20} color="#666" />
                    </TouchableOpacity>

                </View>
                <View style={styles.columna}>


                    <Text style={styles.edad}>Edad: {item.age} </Text>
                    <Text style={styles.torneos}> • Torneos: {item.tourn_played}</Text>
                </View>
                <View style={styles.columnaabajo}>

                    <Text style={styles.puntos}>{item.points} pts</Text>
                    <TouchableOpacity onPress={abrirEnlace}>
                        <Text style={styles.info} >mas info...</Text>
                    </TouchableOpacity>
                </View>

            </View>
        </View>

    );
};
export default PlayerCard;
const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 10,
        marginBottom: 15,
        elevation: 4, // Android shadow
        shadowColor: '#000', // iOS shadow
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        alignItems: 'center',
    },
    info: {
        color: '#1116b7ff',
        fontSize: 12,

    },
    avatar: {
        width: 60,
        height: 60,
        borderRadius: 30,
        marginRight: 15,
        backgroundColor: '#eee',
    },
    cardContent: {
        flex: 1,
    },
    player: {
        fontSize: 18,
        fontWeight: '600',
        color: '#222',
    },
    email: {
        fontSize: 14,
        color: '#666',
        marginTop: 4,
    },
    torneos: {
        color: '#7F5056',
    }
    , edad: {
        color: '#7F5056',
    },
    puntos: {
        fontWeight: 'bold',
        color: 'red',

    },
    flag: {
        width: 20,
        height: 20,
        marginLeft: 10,
    },
    rank: {
        fontWeight: 'bold',
        color: '#48060F',

    },
    columna: {
        flexDirection: 'row',



    },

    rankContendor: {
        width: 30,
        height: 30,
        borderRadius: 12,
        borderColor: '#48060F',
        borderWidth: 2,
        backgroundColor: '#FCEEED',

        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
    },
    columnaabajo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    speakerIcon: {
        marginLeft: 10,
        padding: 2,
    },



});
